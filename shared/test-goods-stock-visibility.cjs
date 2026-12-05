/**
 * 验证有货展示设置及装修列表的空结果、手选商品、异步响应隔离。
 * @author Bulbasaur
 * @since 2026-11-23
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { createRequire } = require('node:module');
const projectRequire = createRequire(__dirname + '/../buyer/package.json');
const { parse, compileScript, compileTemplate } = projectRequire('@vue/compiler-sfc');
const { transformSync } = projectRequire('esbuild');
const { ref, computed, reactive } = projectRequire('vue');
/** 编译真实模板，并提取待执行脚本（兼容单行与多行 import 声明）。 */
function script(file) {
  const { descriptor, errors } = parse(fs.readFileSync(__dirname + '/../' + file, 'utf8'));
  assert.deepEqual(errors, []);
  const compiled = compileScript(descriptor, { id: file });
  assert.deepEqual(compileTemplate({ source: descriptor.template.content, filename: file, id: file, compilerOptions: { bindingMetadata: compiled.bindings } }).errors, []);
  return descriptor.scriptSetup.content.replace(/^import[\s\S]*?from\s+['"][^'"]+['"];?\r?\n/gm, '');
}
/** 加载真实 decorateCart 模块，仅替换网络与消息提示依赖。 */
function loadDecorateCart(load) {
  const source = fs.readFileSync(__dirname + '/../buyer/src/components/indexDecorate/decorateCart.js', 'utf8');
  const code = transformSync(source, { loader: 'js', format: 'cjs' }).code;
  const module = { exports: {} };
  const localRequire = name => {
    if (name === '@/api/goods') return { goodsList: load };
    if (name === '@/api/cart') return { addCartGoods: async () => ({ success: true }), cartCount: async () => ({ success: true, result: 0 }) };
    if (name === '@/utils/message') return { Message: { success() {}, warning() {} } };
    return projectRequire(name);
  };
  new Function('require', 'module', 'exports', code)(localRequire, module, module.exports);
  return module.exports;
}
const goodsScript = script('buyer/src/components/indexDecorate/components/GoodsList.vue');
const settingScript = script('manager/src/views/sys/setting-manage/setting/GOODS_SETTING.vue');
/** 使用真实响应式与真实 decorateCart 工具执行组件，仅替换网络与生命周期。 */
function mount(options, load) {
  let unmount;
  const cartHelpers = loadDecorateCart(load);
  const deps = {
    ref,
    computed,
    nextTick: () => Promise.resolve(),
    defineProps: () => ({ options, component: {}, componentStyle: {} }),
    useRouter: () => ({ push() {} }),
    useAppStore: () => ({ setCartNum() {} }),
    navigateDecorateLink() {},
    navigateGoods() {},
    ElMessage: { success() {} },
    onMounted() {},
    onBeforeUnmount: fn => { unmount = fn; },
    watch() {},
    goodsList: load,
    ...cartHelpers
  };
  const state = new Function(...Object.keys(deps), goodsScript + '\nreturn { fetchGoods, sampleGoods, isFetching };')(...Object.values(deps));
  return { ...state, unmount: () => unmount() };
}
test('分类空结果不能回退装修快照或占位商品', async () => {
  const app = mount({ dataSource: 'category', goods: [{ id: 'old' }] }, async () => ({ success: true, result: { records: [] } }));
  await app.fetchGoods();
  assert.deepEqual(app.sampleGoods.value, []);
});
test('手选商品按装修顺序展示实时字段，排除搜索接口未返回的SKU', async () => {
  const app = mount({ goods: [{ id: 'b', price: 999, goodsName: '旧名称', url: '/custom' }, { id: 'empty' }, { skuId: 'a' }] }, async () => ({ success: true, result: { records: [{ id: 'a', price: 10 }, { id: 'b', price: 20, goodsName: '新名称' }] } }));
  await app.fetchGoods();
  assert.deepEqual(app.sampleGoods.value.map(item => item.id), ['b', 'a']);
  assert.equal(app.sampleGoods.value[0].price, 20);
  assert.equal(app.sampleGoods.value[0].goodsName, '新名称');
  assert.equal(app.sampleGoods.value[0].url, '/custom');
});
test('手选商品始终查询现有搜索接口，不需要额外读取库存开关', async () => {
  const calls=[];
  const app = mount({ goods: [{ id: 'sku' }] }, async params => { calls.push(params);return { success: true, result: { records: [{ id: 'sku', quantity: 0 }] } }; });
  await app.fetchGoods();
  assert.deepEqual(calls, [{ ids: 'sku', pageNumber: 1, pageSize: 1 }]);
  assert.equal(app.sampleGoods.value[0].quantity, 0);
});
test('重新加载失败时清空旧结果，不显示装修快照', async () => {
  let fail=false;
  const app = mount({ goods: [{ id: 'sku' }] }, async () => { if(fail)throw new Error('network');return {success:true,result:{records:[{id:'sku'}]}}; });
  await app.fetchGoods();assert.equal(app.sampleGoods.value.length,1);
  fail=true;await app.fetchGoods();assert.deepEqual(app.sampleGoods.value,[]);
  assert.equal(app.isFetching.value,false);
});
test('迟到的分类响应不能覆盖新查询', async () => {
  const pending = [];
  const app = mount({ dataSource: 'category' }, () => new Promise(resolve => pending.push(resolve)));
  const first = app.fetchGoods(), second = app.fetchGoods();
  pending[1]({ success: true, result: { records: [{ id: 'new' }] } });await second;
  pending[0]({ success: true, result: { records: [{ id: 'old' }] } });await first;
  assert.equal(app.sampleGoods.value[0].id, 'new');
});
test('切换手选SKU后迟到的旧批次不能覆盖新配置', async () => {
  const pending=[],options={goods:[{id:'old'}]};
  const app=mount(options,()=>new Promise(resolve=>pending.push(resolve)));
  const first=app.fetchGoods();options.goods=[{id:'new'}];const second=app.fetchGoods();
  pending[1]({success:true,result:{records:[{id:'new'}]}});await second;
  pending[0]({success:true,result:{records:[{id:'old'}]}});await first;
  assert.equal(app.sampleGoods.value[0].id,'new');
});
test('超过搜索分页上限的手选SKU分批查询，合并后仍保留原顺序', async () => {
  const calls=[],goods=Array.from({length:101},(_,i)=>({id:String(i+1)}));
  const app=mount({goods},async params=>{calls.push(params);return {success:true,result:{records:params.ids.split(',').reverse().map(id=>({id}))}};});
  await app.fetchGoods();assert.deepEqual(calls.map(item=>item.pageSize),[100,1]);
  assert.deepEqual(app.sampleGoods.value.map(item=>item.id),goods.map(item=>item.id));
});
test('未配置手选商品时不发送空ids查询，也不显示模拟商品', async () => {
  const app=mount({},()=>{throw new Error('不应查询全商城');});
  await app.fetchGoods();assert.deepEqual(app.sampleGoods.value,[]);
});
test('卸载后的迟到请求不会再写入商品列表', async () => {
  let resolve;const app=mount({dataSource:'category'},()=>new Promise(done=>{resolve=done;}));
  const request=app.fetchGoods();app.unmount();resolve({success:true,result:{records:[{id:'old'}]}});await request;
  assert.deepEqual(app.sampleGoods.value,[]);
});
test('旧配置默认关闭，新配置布尔回显并以布尔值保存', async () => {
  for (const [raw, expected] of [[{}, false], [{ onlyInStock: true }, true], [{ onlyInStock: 'true' }, true]]) {
    let saved;
    const deps = { ref, reactive, defineProps: () => ({ res: JSON.stringify(raw), type: 'GOODS_SETTING' }), ElMessage: { success() {}, error() {} }, setSetting: async (type, value) => { saved = { type, value }; return { success: true }; } };
    const app = new Function(...Object.keys(deps), settingScript + '\nreturn { formValidate, setupSetting };')(...Object.values(deps));
    assert.equal(app.formValidate.value.onlyInStock, expected);
    app.formValidate.value.onlyInStock = !expected;
    app.setupSetting();
    await Promise.resolve();
    assert.equal(saved.type, 'GOODS_SETTING');
    assert.equal(saved.value.onlyInStock, !expected);
  }
});
