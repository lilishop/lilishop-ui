/**
 * 商品审核入口合并回归（Vitest + @vue/test-utils）：
 * 直接导入真实菜单合并函数、路由表与 manager goods.vue 组件验证授权菜单、旧链接和缓存列表的状态同步。
 *
 * @author Bulbasaur
 * @since 2026-12-05
 */

import { beforeEach, describe, expect, it, vi } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import { reactive, ref } from 'vue';
import { createRouter, createMemoryHistory } from 'vue-router';

const { recordedRequests } = vi.hoisted(() => ({
  recordedRequests: [],
}));

vi.mock('../../manager/src/views/Main.vue', () => ({
  default: { name: 'MainStub', template: '<div><router-view /></div>' },
}));

vi.mock('../../manager/src/config/index.js', () => ({
  default: { title: 'Lilishop Test' },
}));

vi.mock('../../manager/src/api/goods.js', () => ({
  getGoodsListData: vi.fn(async () => ({ success: true, result: { records: [], total: 0 } })),
  getGoodsNumerData: vi.fn(async () => ({ success: false })),
  upGoods: vi.fn(),
  lowGoods: vi.fn(),
  authGoods: vi.fn(),
  getGoodsGroupByPage: vi.fn(async () => ({ success: false })),
  addGoodsGroupItems: vi.fn(),
}));

vi.mock('../../manager/src/utils/useTable.js', () => ({
  useTable: (_fetcher, options) => ({
    loading: ref(false),
    data: ref([]),
    total: ref(0),
    searchForm: reactive({ pageNumber: 1, ...(options.form || {}) }),
    getDataList: () => recordedRequests.push(options.beforeRequest({})),
    handleSearch: () => {},
    resetSearch: () => {},
  }),
}));

vi.mock('../../manager/src/components/list-action-bar.vue', () => ({
  default: { name: 'ListActionBarStub', template: '<div />' },
}));

vi.mock('../../manager/src/utils/filters.js', () => ({
  customRouterPush: vi.fn(),
}));

vi.mock('../../manager/src/utils/formatters.js', () => ({
  formatInteger: (v) => String(v ?? 0),
  formatMoney: (v) => String(v ?? 0),
}));

vi.mock('element-plus', () => ({
  ElMessage: { success: vi.fn(), error: vi.fn(), warning: vi.fn() },
  ElMessageBox: { confirm: vi.fn() },
}));

import { mergeGoodsAuditMenus } from '../../manager/src/libs/goods-audit-menu.js';
import { routers } from '../../manager/src/router/router.js';
import GoodsPage from '../../manager/src/views/goods/goods-info/goods.vue';

const audit = {
  id: 'audit-id',
  name: 'applyGoods',
  path: 'applyGoods',
  frontRoute: 'goods/goods-info/goodsApply',
  title: '商品审核',
};
const list = {
  id: 'list-id',
  name: 'managerGoods',
  path: 'managerGoods',
  frontRoute: 'goods/goods-info/goods',
  title: '平台商品',
};

const GOODS_STUBS = {
  'el-card': { template: '<div><slot /></div>' },
  'el-row': { template: '<div><slot /></div>' },
  'el-col': { template: '<div><slot /></div>' },
  'el-form': { template: '<form><slot /></form>' },
  'el-form-item': { template: '<div><slot /></div>' },
  'el-input': true,
  'el-select': true,
  'el-option': true,
  'el-button': true,
  'el-tabs': true,
  'el-tab-pane': true,
  'el-table': true,
  'el-table-column': true,
  'el-pagination': true,
  'el-dialog': true,
  'el-radio-group': true,
  'el-radio': true,
  'el-tag': true,
  'el-dropdown': true,
  'el-dropdown-menu': true,
  'el-dropdown-item': true,
  'el-icon': true,
  'el-tooltip': true,
  'el-popconfirm': true,
  'el-image': true,
  'el-divider': true,
  'el-space': true,
};

/**
 * 在真实内存路由中挂载 manager goods.vue 页面
 * @param {{ scheduledOnly?: boolean; query?: Record<string, string> }} [opts] 挂载选项
 */
async function mountGoodsPage({ scheduledOnly = false, query = {} } = {}) {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/manager-goods', name: 'manager-goods', component: { template: '<div />' } },
      { path: '/home', name: 'home_index', component: { template: '<div />' } },
    ],
  });
  await router.push({ name: 'manager-goods', query });
  await router.isReady();

  const wrapper = mount(GoodsPage, {
    props: {
      scheduledOnly,
      scheduledStatus: 'SCHEDULED_UPPER',
      readOnly: false,
    },
    global: {
      plugins: [router],
      directives: { loading: () => {} },
      stubs: GOODS_STUBS,
    },
  });
  await flushPromises();
  return { wrapper, vm: wrapper.vm, router };
}

describe('商品审核入口合并与路由联动', () => {
  beforeEach(() => {
    recordedRequests.length = 0;
  });

  it('已授权商品列表时移除跨分组重复审核入口，不修改原菜单', () => {
    const menus = [{ children: [list] }, { children: [audit] }];
    const before = JSON.stringify(menus);
    const merged = mergeGoodsAuditMenus(menus);
    expect(merged[0].children).toEqual([list]);
    expect(merged[1].children).toEqual([]);
    expect(JSON.stringify(menus)).toBe(before);
    expect(mergeGoodsAuditMenus(merged)).toEqual(merged);
  });

  it('只有审核权限的账号沿用原菜单ID展示统一商品列表入口', () => {
    const [menu] = mergeGoodsAuditMenus([audit]);
    expect(menu.id).toBe(audit.id);
    expect(menu.name).toBe('managerGoods');
    expect(menu.frontRoute).toBe(list.frontRoute);
    expect(mergeGoodsAuditMenus([])).toEqual([]);
  });

  it('旧地址和旧路由名均跳转待审核，并保留其他查询参数', async () => {
    const router = createRouter({ history: createMemoryHistory(), routes: routers });
    // 替换懒加载组件定义，仅验证真实路由表匹配与 redirect
    for (const route of router.getRoutes()) {
      route.components = { default: { template: '<div />' } };
    }
    for (const target of [
      '/applyGoods?goodsName=test',
      '/apply-goods?goodsName=test',
      { name: 'apply-goods', query: { goodsName: 'test' } },
      { name: 'applyGoods', query: { goodsName: 'test' } },
    ]) {
      await router.push(target);
      expect(router.currentRoute.value.name).toBe('manager-goods');
      expect(router.currentRoute.value.query.goodsStatus).toBe('TOBEAUDITED');
      expect(router.currentRoute.value.query.goodsName).toBe('test');
    }
  });

  it('待办深链首次查询即筛选待审核，已打开列表响应路由并清空选择与页码', async () => {
    const app = await mountGoodsPage({ query: { goodsStatus: 'TOBEAUDITED' } });
    expect(recordedRequests[0].goodsStatus).toBe('TOBEAUDITED');

    app.vm.searchForm.pageNumber = 5;
    app.vm.selectedRows = [{ id: 'old' }];
    await app.router.push({ name: 'manager-goods', query: { goodsStatus: 'REFUSE' } });
    await flushPromises();
    expect(app.vm.currentStatus).toBe('REFUSE');
    expect(recordedRequests.at(-1).goodsStatus).toBe('REFUSE');
    expect(app.vm.searchForm.pageNumber).toBe(1);
    expect(app.vm.selectedRows).toEqual([]);

    await app.router.push({ name: 'manager-goods', query: {} });
    await flushPromises();
    expect(app.vm.currentStatus).toBe('ALL');
    expect(recordedRequests.at(-1).goodsStatus).toBeUndefined();

    app.vm.goodsStatusClick('TOBEAUDITED');
    await flushPromises();
    expect(app.router.currentRoute.value.query.goodsStatus).toBe('TOBEAUDITED');
    expect(recordedRequests).toHaveLength(4);

    await app.router.push({ name: 'home_index', query: {} });
    await flushPromises();
    expect(recordedRequests).toHaveLength(4);
    app.wrapper.unmount();
  });

  it('非法页签回退全部，定时列表不受审核路由参数影响', async () => {
    const invalid = await mountGoodsPage({ query: { goodsStatus: 'INVALID' } });
    expect(recordedRequests[0].goodsStatus).toBeUndefined();
    invalid.wrapper.unmount();

    recordedRequests.length = 0;
    const scheduled = await mountGoodsPage({
      scheduledOnly: true,
      query: { goodsStatus: 'TOBEAUDITED' },
    });
    expect(recordedRequests[0].goodsStatus).toBe('SCHEDULED_UPPER');

    await scheduled.router.push({ name: 'manager-goods', query: { goodsStatus: 'REFUSE' } });
    await flushPromises();
    expect(recordedRequests).toHaveLength(1);
    expect(scheduled.vm.currentStatus).toBe('SCHEDULED_UPPER');
    scheduled.wrapper.unmount();
  });
});
