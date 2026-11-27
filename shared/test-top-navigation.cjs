/**
 * 顶部导航回归：真实组件渲染、站内外链接、高亮隔离及旧配置兼容。
 * @author Bulbasaur
 * @since 2026-11-27
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createRequire } = require('node:module');
const projectRequire = createRequire(path.resolve(__dirname, '../buyer/package.json'));
const { parse, compileScript } = projectRequire('@vue/compiler-sfc');
const { transformSync } = projectRequire('@babel/core');
const { createSSRApp, h } = projectRequire('vue');
const { createRouter, createMemoryHistory } = projectRequire('vue-router');
const { renderToString } = projectRequire('@vue/server-renderer');
const cache = new Map();

/** 编译真实 SFC，与应用使用同一 Vue 和路由实例，不替换导航行为。 */
function load(file) {
  file = path.resolve(file);
  if (cache.has(file)) return cache.get(file);
  let source = fs.readFileSync(file, 'utf8');
  if (file.endsWith('.vue')) {
    const { descriptor, errors } = parse(source, { filename: file });
    assert.deepEqual(errors, []);
    source = compileScript(descriptor, { id: file, inlineTemplate: true }).content;
  }
  const code = transformSync(source, { configFile: false, babelrc: false, plugins: [projectRequire('@babel/plugin-transform-modules-commonjs')] }).code;
  const module = { exports: {} };
  const localRequire = name => {
    if (name.startsWith('@/')) return load(path.join(__dirname, '../manager/src', `${name.slice(2)}.js`));
    return name.startsWith('.') ? load(path.resolve(path.dirname(file), name.endsWith('.vue') || name.endsWith('.js') ? name : `${name}.js`)) : projectRequire(name);
  };
  new Function('require', 'module', 'exports', code)(localRequire, module, module.exports);
  cache.set(file, module.exports);
  return module.exports;
}
const helpers = load(path.join(__dirname, 'top-navigation.js'));

/** 在真实内存路由下渲染买家组件或管理端预览。 */
async function render(file, options, url = '/') {
  const router = createRouter({ history: createMemoryHistory(), routes: [{ path: '/:pathMatch(.*)*', component: { render: () => null } }] });
  await router.push(url);
  const app = createSSRApp({ render: () => h(load(path.join(__dirname, '..', file)).default, { options }) });
  app.use(router);
  return renderToString(app);
}

test('非法协议、协议相对地址与空链接不生成入口，合法 HTTPS 和站内路径可用', () => {
  for (const value of ['', null, 'javascript:alert(1)', 'data:text/html,test', '//example.com', '/\\example.com', 'https://user:secret@example.com', 'https://']) {
    assert.equal(helpers.navigationTarget(value), null);
  }
  assert.deepEqual(helpers.navigationTarget(' /goodsList?categoryId=1 '), { url: '/goodsList?categoryId=1', external: false });
  assert.deepEqual(helpers.navigationTarget('https://example.com/a'), { url: 'https://example.com/a', external: true });
});

test('买家端过滤隐藏项，空地址不回首页，外链新窗口安全打开，分类查询独立高亮', async () => {
  const html = await render('buyer/src/components/indexDecorate/components/TopNav.vue', { navItems: [
    { title: '分类一', url: '/goodsList?categoryId=1' },
    { title: '分类二', url: '/goodsList?categoryId=2' },
    { title: '首页', url: '/' },
    { title: '隐藏导航', url: '/', visible: false },
    { title: '未配置' },
    { title: '外部入口', url: 'https://example.com', newWindow: true },
    { title: '站内新窗口', url: '/coupon', newWindow: true }
  ] }, '/goodsList?categoryId=2&page=3');
  assert.doesNotMatch(html, /隐藏导航/);
  assert.match(html, /<span[^>]*>未配置<\/span>/);
  assert.match(html, /is-current[^>]*aria-current="page"[^>]*>分类二/);
  assert.doesNotMatch(html, /aria-current="page"[^>]*>分类一/);
  assert.doesNotMatch(html, /aria-current="page"[^>]*>首页/);
  assert.match(html, /href="https:\/\/example.com"[^>]*target="_blank"[^>]*rel="noopener noreferrer"/);
  assert.match(html, /target="_blank"[^>]*rel="noopener noreferrer"[^>]*>站内新窗口/);
});

test('通用入口、具体分类和重复链接同时存在时，只高亮条件最具体的第一项', async () => {
  const html = await render('buyer/src/components/indexDecorate/components/TopNav.vue', { navItems: [
    { title: '全部商品', url: '/goodsList' },
    { title: '分类二', url: '/goodsList?categoryId=2' },
    { title: '重复分类二', url: '/goodsList?categoryId=2' },
    { title: '分类二的热销商品', url: '/goodsList?categoryId=2&sort=hot' }
  ] }, '/goodsList/?categoryId=2&sort=hot&page=3');
  assert.equal((html.match(/aria-current="page"/g) || []).length, 1);
  assert.match(html, /aria-current="page"[^>]*>分类二的热销商品/);
  assert.equal(helpers.activeNavigationIndex([
    { path: '/topic', query: { id: '1' } },
    { path: '/topic', query: { id: '1' }, hash: '#details' },
    { path: '/topic', query: { id: '1' }, hash: '#details' }
  ], { path: '/topic', query: { id: '1' }, hash: '#details' }), 1);
});

test('异常布局数据采用默认值或范围边界，全隐藏时买家端不输出导航占位', async () => {
  const file = 'buyer/src/components/indexDecorate/components/TopNav.vue';
  const html = await render(file, { fontSize: 'invalid', gap: -100, height: 9999, navItems: [{ title: '首页', url: '/' }] });
  assert.match(html, /font-size:16px/);
  assert.match(html, /--nav-gap:8px/);
  assert.match(html, /height:96px/);
  assert.equal(helpers.navigationSize(null, 48, 40, 96), 48);
  assert.equal(helpers.navigationSize(Infinity, 48, 40, 96), 48);
  assert.doesNotMatch(await render(file, { navItems: [{ title: '隐藏', visible: false }] }), /<nav/);
});

test('装修预览使用相同文案与样式，但不渲染可跳转链接；全隐藏时有编辑提示', async () => {
  const file = 'manager/src/views/page-decoration/pc/template/TplTopNav.vue';
  const html = await render(file, { height: 60, fontSize: 18, gap: 40, navItems: [{ title: '领券中心', url: '/coupon' }] });
  assert.match(html, /领券中心/);
  assert.match(html, /height:60px/);
  assert.doesNotMatch(html, /<a[\s>]/);
  assert.match(await render(file, { navItems: [{ title: '隐藏', visible: false }] }), /请在业务配置中添加/);
});

test('公共配置面板保留旧类目增删排序，新增顶部导航为空链接，选择取消不修改数据', () => {
  const file = path.join(__dirname, '../manager/src/views/page-decoration/pc/config-panel/PanelCategoryNav.vue');
  const { descriptor } = parse(fs.readFileSync(file, 'utf8'));
  const script = descriptor.scriptSetup.content.replace(/^import .*?;\r?\n/gm, '');
  let callback;
  /** 执行真实面板方法，仅替换选择器注入以模拟确认与取消。 */
  function panel(topNavigation) {
    const options = { navItems: [] };
    const instance = new Function('defineProps', 'inject', 'formatLinkType', 'navigationTarget', script + '\nreturn { handleAddItem, moveItem, handleSetLink, navigationIssue };')(
      () => ({ options, topNavigation }), name => name === 'openLinkPicker' ? fn => { callback = fn; } : null,
      load(path.join(__dirname, '../manager/src/utils/filters.js')).formatLinkType, helpers.navigationTarget
    );
    return { options, ...instance };
  }
  const old = panel(false);
  old.handleAddItem();
  assert.equal(old.options.navItems[0].url, '/goodsList?categoryId=1');
  const current = panel(true);
  current.handleAddItem(); current.handleAddItem();
  const item = current.options.navItems[0];
  assert.equal(item.url, '');
  assert.match(current.navigationIssue(item), /未配置链接/);
  assert.match(current.navigationIssue({ title: '', url: '/' }), /空名称不会展示/);
  assert.match(current.navigationIssue({ title: '危险地址', url: 'javascript:alert(1)' }), /链接无效/);
  assert.match(current.navigationIssue({ title: '隐藏入口', visible: false }), /已隐藏/);
  current.moveItem(0, -1);
  assert.equal(current.options.navItems[0], item);
  current.moveItem(0, 1);
  assert.equal(current.options.navItems[1], item);
  const before = JSON.stringify(item);
  current.handleSetLink(item);
  assert.equal(JSON.stringify(item), before);
  callback({ url: '/coupon', title: '领券中心' });
  assert.equal(item.url, '/coupon');
  assert.equal(item.title, '新导航1');
  for (const [raw, expected] of [
    [{ ___type: 'goods', id: 'sku1', goodsId: 'g1' }, '/goodsDetail?skuId=sku1&goodsId=g1'],
    [{ ___type: 'category', id: '3', allId: '1,2,3' }, '/goodsList?categoryId=1,2,3'],
    [{ ___type: 'shops', id: 'store1' }, '/merchant?id=store1'],
    [{ ___type: 'pages', id: 'article1' }, '/article?id=article1'],
    [{ ___type: 'special', id: 'topic1' }, '/topic?id=topic1'],
    [{ ___type: 'other', originalType: 'point' }, '/PointMall']
  ]) {
    current.handleSetLink(item);
    callback({ url: '/incorrect-legacy-path', raw });
    assert.equal(item.url, expected);
  }
});

test('配置独立保存并回显，新增实例不共享数组，原类目定义仍可使用', () => {
  const config = load(path.join(__dirname, '../manager/src/views/page-decoration/pc/config.js'));
  const def = config.COMPONENT_DEFINITIONS.find(item => item.type === 'topNav');
  const first = config.createComponent(def);
  const second = config.createComponent(def);
  first.options.navItems[0].visible = false;
  assert.equal(second.options.navItems[0].visible, true);
  const row = config.createRow(first);
  assert.equal(row.rowStyle.height, '');
  assert.deepEqual(JSON.parse(JSON.stringify(row)).components[0], first);
  const old = config.COMPONENT_DEFINITIONS.find(item => item.type === 'categoryNav');
  assert.equal(old.defaultOptions.navItems[0].title, '应急救援');
  assert.equal(config.createComponent(old).type, 'categoryNav');
});
