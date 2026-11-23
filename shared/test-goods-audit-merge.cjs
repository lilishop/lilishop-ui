/**
 * 商品审核入口合并回归：覆盖授权菜单、旧链接和缓存列表的状态同步。
 * @author Bulbasaur
 * @since 2026-11-23
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createRequire } = require('node:module');
const root = path.resolve(__dirname, '..');
const projectRequire = createRequire(path.join(root, 'manager/package.json'));
const vue = projectRequire('vue');
const { parse } = projectRequire('@vue/compiler-sfc');
const { createRouter, createMemoryHistory } = projectRequire('vue-router');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const menuSource = read('manager/src/libs/goods-audit-menu.js').replace('export function', 'function');
const mergeMenus = new Function(menuSource + '\nreturn mergeGoodsAuditMenus;')();
const audit = { id: 'audit-id', name: 'applyGoods', path: 'applyGoods', frontRoute: 'goods/goods-info/goodsApply', title: '商品审核' };
const list = { id: 'list-id', name: 'managerGoods', path: 'managerGoods', frontRoute: 'goods/goods-info/goods', title: '平台商品' };

test('已授权商品列表时移除跨分组重复审核入口，不修改原菜单', () => {
  const menus = [{ children: [list] }, { children: [audit] }];
  const before = JSON.stringify(menus);
  const merged = mergeMenus(menus);
  assert.deepEqual(merged[0].children, [list]);
  assert.deepEqual(merged[1].children, []);
  assert.equal(JSON.stringify(menus), before);
  assert.deepEqual(mergeMenus(merged), merged);
});

test('只有审核权限的账号沿用原菜单ID展示统一商品列表入口', () => {
  const [menu] = mergeMenus([audit]);
  assert.equal(menu.id, audit.id);
  assert.equal(menu.name, 'managerGoods');
  assert.equal(menu.frontRoute, list.frontRoute);
  assert.deepEqual(mergeMenus([]), []);
});

test('旧地址和旧路由名均跳转待审核，并保留其他查询参数', async () => {
  const source = read('manager/src/router/router.js').replace(/^import .*;\r?\n/gm, '').replace(/export const /g, 'const ');
  const routes = new Function('Main', 'config', source + '\nreturn routers;')({}, { title: '' });
  const router = createRouter({ history: createMemoryHistory(), routes });
  // 替换懒加载，验证真实路由匹配和redirect而不加载浏览器组件。
  for (const route of router.getRoutes()) route.components = { default: {} };
  for (const target of ['/applyGoods?goodsName=test', '/apply-goods?goodsName=test', { name: 'apply-goods', query: { goodsName: 'test' } }, { name: 'applyGoods', query: { goodsName: 'test' } }]) {
    await router.push(target);
    assert.equal(router.currentRoute.value.name, 'manager-goods');
    assert.equal(router.currentRoute.value.query.goodsStatus, 'TOBEAUDITED');
    assert.equal(router.currentRoute.value.query.goodsName, 'test');
  }
});

/** 挂载原列表脚本，保留真实Vue响应式，仅替换网络和视图依赖。 */
function mountList({ scheduledOnly = false, query = {} } = {}) {
  const source = parse(read('manager/src/views/goods/goods-info/goods.vue')).descriptor.scriptSetup.content.replace(/^import[\s\S]*?from\s+['"][^'"]+['"];?\r?\n/gm, '');
  const route = vue.reactive({ name: 'manager-goods', query });
  const requests = [], navigations = [], mounted = [], scope = vue.effectScope();
  const props = { scheduledOnly, scheduledStatus: 'SCHEDULED_UPPER', readOnly: false };
  const deps = { ...vue, defineOptions: () => {}, defineEmits: () => () => {}, defineProps: () => props,
    useRoute: () => route, useRouter: () => ({ replace: value => { navigations.push(value); route.query = value.query; } }),
    onMounted: fn => mounted.push(fn), getGoodsListData: () => {}, getGoodsNumerData: async () => ({ success: false }),
    getGoodsGroupByPage: async () => ({ success: false }),
    useTable: (fetcher, options) => ({ loading: vue.ref(false), data: vue.ref([]), total: vue.ref(0), searchForm: vue.reactive({ pageNumber: 1, ...options.form }),
      getDataList: () => requests.push(options.beforeRequest({})), handleSearch: () => {}, resetSearch: () => {} }) };
  const state = scope.run(() => new Function(...Object.keys(deps), source + '\nreturn {currentStatus, goodsStatusClick, searchForm, selectedRows};')(...Object.values(deps)));
  mounted.forEach(fn => fn());
  return { state, route, requests, navigations, stop: () => scope.stop() };
}

test('待办深链首次查询即筛选待审核，已打开列表响应路由并清空选择与页码', async () => {
  const app = mountList({ query: { goodsStatus: 'TOBEAUDITED' } });
  try {
    assert.equal(app.requests[0].goodsStatus, 'TOBEAUDITED');
    app.state.searchForm.pageNumber = 5;
    app.state.selectedRows.value = [{ id: 'old' }];
    app.route.query = { goodsStatus: 'REFUSE' };
    await vue.nextTick();
    assert.equal(app.state.currentStatus.value, 'REFUSE');
    assert.equal(app.requests.at(-1).goodsStatus, 'REFUSE');
    assert.equal(app.state.searchForm.pageNumber, 1);
    assert.deepEqual(app.state.selectedRows.value, []);
    app.route.query = {};
    await vue.nextTick();
    assert.equal(app.state.currentStatus.value, 'ALL');
    assert.equal(app.requests.at(-1).goodsStatus, undefined);
    app.state.goodsStatusClick('TOBEAUDITED');
    await vue.nextTick();
    assert.equal(app.route.query.goodsStatus, 'TOBEAUDITED');
    assert.equal(app.requests.length, 4);
    app.route.name = 'home_index';
    app.route.query = {};
    await vue.nextTick();
    assert.equal(app.requests.length, 4);
  } finally { app.stop(); }
});

test('非法页签回退全部，定时列表不受审核路由参数影响', async () => {
  const invalid = mountList({ query: { goodsStatus: 'INVALID' } });
  const scheduled = mountList({ scheduledOnly: true, query: { goodsStatus: 'TOBEAUDITED' } });
  try {
    assert.equal(invalid.requests[0].goodsStatus, undefined);
    assert.equal(scheduled.requests[0].goodsStatus, 'SCHEDULED_UPPER');
    scheduled.route.query = { goodsStatus: 'REFUSE' };
    await vue.nextTick();
    assert.equal(scheduled.requests.length, 1);
    assert.equal(scheduled.state.currentStatus.value, 'SCHEDULED_UPPER');
  } finally { invalid.stop(); scheduled.stop(); }
});
