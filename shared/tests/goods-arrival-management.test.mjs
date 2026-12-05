/**
 * 缺货登记共用后台组件回归（Vitest + @vue/test-utils）：
 * 真实挂载 shared/GoodsArrivalList.vue 与 manager/src/components/affix-time.vue，
 * 并验证运营端/商家端 arrivalManage.vue 页面 SFC 可正常编译导入。
 *
 * @author Bulbasaur
 * @since 2026-12-05
 */

import { beforeEach, describe, expect, it, vi } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';

const { mockGetShopListData, mockMessage } = vi.hoisted(() => ({
  mockGetShopListData: vi.fn(async () => ({ success: true, result: { records: [], total: 0 } })),
  mockMessage: { success: vi.fn(), warning: vi.fn(), error: vi.fn(), info: vi.fn() },
}));

vi.mock('../../manager/src/utils/message.js', () => ({
  Message: mockMessage,
}));

vi.mock('../../manager/src/api/shops.js', () => ({
  getShopListData: (...args) => mockGetShopListData(...args),
}));

vi.mock('../../manager/src/api/arrival-notice.js', () => ({
  arrivalApi: {
    summary: vi.fn(),
    records: vi.fn(),
    restock: vi.fn(),
  },
}));

vi.mock('../../seller/src/api/arrival-notice.js', () => ({
  arrivalApi: {
    summary: vi.fn(),
    records: vi.fn(),
    restock: vi.fn(),
  },
}));

import GoodsArrivalList from '../GoodsArrivalList.vue';
import AffixTime from '../../manager/src/components/affix-time.vue';
import ManagerArrivalManage from '../../manager/src/views/goods/arrival/arrivalManage.vue';
import SellerArrivalManage from '../../seller/src/views/goods/arrival/arrivalManage.vue';

const ELEMENT_STUBS = {
  'el-card': { template: '<div><slot /></div>' },
  'el-form': { template: '<form><slot /></form>' },
  'el-form-item': { template: '<div><slot /></div>' },
  'el-input': true,
  'el-input-number': true,
  'el-button': true,
  'el-alert': true,
  'el-table': { template: '<div><slot /></div>' },
  'el-table-column': true,
  'el-image': true,
  'el-pagination': true,
  'el-drawer': { template: '<div><slot /><slot name="footer" /></div>' },
  'el-select': { template: '<div><slot /></div>' },
  'el-option': true,
  'el-date-picker': true,
};

/**
 * 挂载真实 GoodsArrivalList 组件并等待首屏请求完成
 * @param {Record<string, Function>} [apiOverrides] 接口覆写
 */
async function mountArrivalList(apiOverrides = {}) {
  let account = 'account-one';
  const calls = [];
  const api = {
    summary: async () => ({ success: true, result: { records: [], total: 0 } }),
    records: async () => ({ success: true, result: { records: [], total: 0 } }),
    restock: async (...args) => {
      calls.push(args);
      return { success: true };
    },
    ...apiOverrides,
  };
  const wrapper = mount(GoodsArrivalList, {
    props: {
      platform: false,
      storeId: '',
      getSessionKey: () => account,
      viewGoods: () => {},
      api,
    },
    global: {
      directives: { loading: () => {} },
      stubs: ELEMENT_STUBS,
    },
  });
  await flushPromises();
  return {
    wrapper,
    vm: wrapper.vm,
    calls,
    setAccount: (value) => {
      account = value;
    },
  };
}

describe('缺货登记共用组件与统计店铺筛选回归', () => {
  beforeEach(() => {
    mockGetShopListData.mockClear();
    mockMessage.success.mockClear();
    mockMessage.warning.mockClear();
    mockMessage.error.mockClear();
  });

  it('运营端与商家端缺货登记容器页面可正常编译加载', () => {
    expect(ManagerArrivalManage).toBeTruthy();
    expect(SellerArrivalManage).toBeTruthy();
  });

  it('旧筛选响应迟到时不能覆盖新筛选', async () => {
    const pending = [];
    const app = await mountArrivalList({
      summary: () => new Promise((resolve) => pending.push(resolve)),
    });
    app.vm.query.goodsName = 'new';
    app.vm.search();
    pending[1]({ success: true, result: { records: [{ skuId: 'new' }], total: 1 } });
    await flushPromises();
    pending[0]({ success: true, result: { records: [{ skuId: 'old' }], total: 1 } });
    await flushPromises();
    expect(app.vm.rows[0].skuId).toBe('new');
    app.wrapper.unmount();
  });

  it('记录抽屉切换SKU后忽略旧SKU的迟到响应', async () => {
    const pending = [];
    const app = await mountArrivalList({
      records: () => new Promise((resolve) => pending.push(resolve)),
    });
    app.vm.openRecords({ skuId: 'a' });
    app.vm.openRecords({ skuId: 'b' });
    pending[1]({ success: true, result: { records: [{ id: 'b' }], total: 1 } });
    await flushPromises();
    pending[0]({ success: true, result: { records: [{ id: 'a' }], total: 1 } });
    await flushPromises();
    expect(app.vm.records[0].id).toBe('b');
    app.wrapper.unmount();
  });

  it('补货失败重试保留同一请求ID，成功才关闭抽屉', async () => {
    const requests = [];
    const app = await mountArrivalList({
      restock: async (...args) => {
        requests.push(args);
        if (requests.length === 1) throw new Error('network');
        return { success: true };
      },
    });
    app.vm.openRestock({ skuId: 'sku' });
    app.vm.quantity = 5;
    await app.vm.submitRestock();
    expect(app.vm.restockVisible).toBe(true);

    await app.vm.submitRestock();
    expect(app.vm.restockVisible).toBe(false);
    expect(requests).toHaveLength(2);
    expect(requests[0][2]).toBe(requests[1][2]);
    expect(requests[0][1]).toBe(5);
    app.wrapper.unmount();
  });

  it('换号后的旧请求不能展示上一个账号的缺货登记', async () => {
    let resolveSummary;
    const app = await mountArrivalList({
      summary: () =>
        new Promise((resolve) => {
          resolveSummary = resolve;
        }),
    });
    app.setAccount('account-two');
    resolveSummary({ success: true, result: { records: [{ skuId: 'old-account' }], total: 1 } });
    await flushPromises();
    expect(app.vm.rows).toEqual([]);
    app.wrapper.unmount();
  });

  it('查询失败清空旧结果，重新查询后可以恢复', async () => {
    let count = 0;
    const app = await mountArrivalList({
      summary: async () => {
        if (++count === 2) throw new Error('network');
        return { success: true, result: { records: [{ skuId: 'sku' }], total: 1 } };
      },
    });
    expect(app.vm.rows).toHaveLength(1);
    await app.vm.load();
    expect(app.vm.error).toBe(true);
    expect(app.vm.rows).toHaveLength(0);
    await app.vm.load();
    expect(app.vm.error).toBe(false);
    expect(app.vm.rows).toHaveLength(1);
    app.wrapper.unmount();
  });

  it('等待补货、外部不确定与已发送分别展示正确含义', async () => {
    const app = await mountArrivalList();
    expect(app.vm.channelText('PENDING', { status: 'WAITING' })).toBe('等待补货');
    expect(app.vm.channelText('UNKNOWN', { status: 'NOTIFIED' })).toBe('结果不确定');
    expect(app.vm.channelText('SUCCESS', { status: 'CANCELLED' })).toBe('已发送');
    app.wrapper.unmount();
  });

  it('纯店铺模式回显、选择和外部重置同步，日期选项不初始化', async () => {
    const wrapper = mount(AffixTime, {
      props: { storeOnly: true, modelValue: 'shop-1' },
      global: { stubs: ELEMENT_STUBS },
    });
    await flushPromises();
    expect(wrapper.vm.storeId).toBe('shop-1');
    expect(wrapper.vm.dates).toHaveLength(0);

    wrapper.vm.storeId = 'shop-2';
    wrapper.vm.changeshop();
    expect(wrapper.emitted('update:modelValue')[0]).toEqual(['shop-2']);

    await wrapper.setProps({ modelValue: '' });
    await flushPromises();
    expect(wrapper.vm.storeId).toBe('');
    wrapper.unmount();
  });

  it('统计页默认保留日期选项和原selected事件', async () => {
    const wrapper = mount(AffixTime, {
      global: { stubs: ELEMENT_STUBS },
    });
    await flushPromises();
    expect(wrapper.vm.dateList).toHaveLength(4);
    expect(wrapper.vm.dates.length).toBeGreaterThan(0);

    wrapper.vm.storeId = 'shop';
    wrapper.vm.changeshop();
    const emitted = wrapper.emitted('selected');
    expect(emitted).toHaveLength(1);
    expect(emitted[0][0].searchType).toBe('LAST_SEVEN');
    expect(emitted[0][0].storeId).toBe('shop');
    wrapper.unmount();
  });
});
