/**
 * 有货展示设置与买家端装修商品列表回归（Vitest + @vue/test-utils）。
 * 真实挂载 GoodsList.vue（含真实 decorateCart.js）与 GOODS_SETTING.vue，替代手写正则脚本。
 *
 * @author Bulbasaur
 * @since 2026-12-05
 */

import { beforeEach, describe, expect, it, vi } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import { reactive } from 'vue';

const { mockGoodsList, mockSetSetting, mockRouterPush } = vi.hoisted(() => ({
  mockGoodsList: vi.fn(),
  mockSetSetting: vi.fn(),
  mockRouterPush: vi.fn(),
}));

vi.mock('vue-router', async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    useRouter: () => ({ push: mockRouterPush }),
  };
});

vi.mock('../../buyer/src/api/goods.js', () => ({
  goodsList: (...args) => mockGoodsList(...args),
}));

vi.mock('../../buyer/src/api/cart.js', () => ({
  addCartGoods: vi.fn(async () => ({ success: true })),
  cartCount: vi.fn(async () => ({ success: true, result: 0 })),
}));

vi.mock('../../buyer/src/stores/app.js', () => ({
  useAppStore: () => ({ setCartNum: vi.fn() }),
}));

vi.mock('../../buyer/src/utils/message.js', () => ({
  Message: { success: vi.fn(), warning: vi.fn(), error: vi.fn() },
}));

vi.mock('../../manager/src/api/index.js', () => ({
  setSetting: (...args) => mockSetSetting(...args),
}));

vi.mock('element-plus', () => ({
  ElMessage: { success: vi.fn(), error: vi.fn(), warning: vi.fn() },
}));

import GoodsList from '../../buyer/src/components/indexDecorate/components/GoodsList.vue';
import GoodsSetting from '../../manager/src/views/sys/setting-manage/setting/GOODS_SETTING.vue';

/**
 * 挂载真实 GoodsList 组件并等待首屏请求稳定（可选跳过首次请求实现自定义控制）
 * @param {Record<string, unknown>} options 装修商品列表 options
 */
function mountGoodsList(options) {
  return mount(GoodsList, {
    props: {
      options,
      component: {},
      componentStyle: {},
    },
    global: {
      directives: { loading: () => {} },
    },
  });
}

describe('有货展示设置与装修商品列表异步隔离', () => {
  beforeEach(() => {
    mockGoodsList.mockReset();
    mockSetSetting.mockReset();
    mockRouterPush.mockReset();
  });

  it('分类空结果不能回退装修快照或占位商品', async () => {
    mockGoodsList.mockResolvedValue({ success: true, result: { records: [] } });
    const wrapper = mountGoodsList({ dataSource: 'category', goods: [{ id: 'old' }] });
    await flushPromises();
    expect(wrapper.vm.sampleGoods).toEqual([]);
  });

  it('手选商品按装修顺序展示实时字段，排除搜索接口未返回的SKU', async () => {
    mockGoodsList.mockResolvedValue({
      success: true,
      result: {
        records: [
          { id: 'a', price: 10 },
          { id: 'b', price: 20, goodsName: '新名称' },
        ],
      },
    });
    const wrapper = mountGoodsList({
      goods: [
        { id: 'b', price: 999, goodsName: '旧名称', url: '/custom' },
        { id: 'empty' },
        { skuId: 'a' },
      ],
    });
    await flushPromises();
    expect(wrapper.vm.sampleGoods.map((item) => item.id)).toEqual(['b', 'a']);
    expect(wrapper.vm.sampleGoods[0].price).toBe(20);
    expect(wrapper.vm.sampleGoods[0].goodsName).toBe('新名称');
    expect(wrapper.vm.sampleGoods[0].url).toBe('/custom');
  });

  it('手选商品始终查询现有搜索接口，不需要额外读取库存开关', async () => {
    mockGoodsList.mockResolvedValue({
      success: true,
      result: { records: [{ id: 'sku', quantity: 0 }] },
    });
    const wrapper = mountGoodsList({ goods: [{ id: 'sku' }] });
    await flushPromises();
    expect(mockGoodsList).toHaveBeenCalledTimes(1);
    expect(mockGoodsList).toHaveBeenCalledWith({ ids: 'sku', pageNumber: 1, pageSize: 1 });
    expect(wrapper.vm.sampleGoods[0].quantity).toBe(0);
  });

  it('重新加载失败时清空旧结果，不显示装修快照', async () => {
    let fail = false;
    mockGoodsList.mockImplementation(async () => {
      if (fail) throw new Error('network');
      return { success: true, result: { records: [{ id: 'sku' }] } };
    });
    const wrapper = mountGoodsList({ goods: [{ id: 'sku' }] });
    await flushPromises();
    expect(wrapper.vm.sampleGoods).toHaveLength(1);

    fail = true;
    await wrapper.vm.fetchGoods();
    await flushPromises();
    expect(wrapper.vm.sampleGoods).toEqual([]);
    expect(wrapper.vm.isFetching).toBe(false);
  });

  it('迟到的分类响应不能覆盖新查询', async () => {
    const pending = [];
    mockGoodsList.mockImplementation(
      () => new Promise((resolve) => pending.push(resolve)),
    );
    const wrapper = mountGoodsList({ dataSource: 'category' });
    const second = wrapper.vm.fetchGoods();
    expect(pending).toHaveLength(2);

    pending[1]({ success: true, result: { records: [{ id: 'new' }] } });
    await second;
    pending[0]({ success: true, result: { records: [{ id: 'old' }] } });
    await flushPromises();
    expect(wrapper.vm.sampleGoods[0].id).toBe('new');
  });

  it('切换手选SKU后迟到的旧批次不能覆盖新配置', async () => {
    const pending = [];
    mockGoodsList.mockImplementation(
      () => new Promise((resolve) => pending.push(resolve)),
    );
    const options = reactive({ goods: [{ id: 'old' }] });
    const wrapper = mountGoodsList(options);
    options.goods = [{ id: 'new' }];
    await flushPromises();
    expect(pending).toHaveLength(2);

    pending[1]({ success: true, result: { records: [{ id: 'new' }] } });
    await flushPromises();
    pending[0]({ success: true, result: { records: [{ id: 'old' }] } });
    await flushPromises();
    expect(wrapper.vm.sampleGoods[0].id).toBe('new');
  });

  it('超过搜索分页上限的手选SKU分批查询，合并后仍保留原顺序', async () => {
    const goods = Array.from({ length: 101 }, (_, i) => ({ id: String(i + 1) }));
    mockGoodsList.mockImplementation(async (params) => ({
      success: true,
      result: {
        records: params.ids
          .split(',')
          .reverse()
          .map((id) => ({ id })),
      },
    }));
    const wrapper = mountGoodsList({ goods });
    await flushPromises();
    expect(mockGoodsList.mock.calls.map(([params]) => params.pageSize)).toEqual([100, 1]);
    expect(wrapper.vm.sampleGoods.map((item) => item.id)).toEqual(goods.map((item) => item.id));
  });

  it('未配置手选商品时不发送空ids查询，也不显示模拟商品', async () => {
    mockGoodsList.mockImplementation(() => {
      throw new Error('不应查询全商城');
    });
    const wrapper = mountGoodsList({});
    await flushPromises();
    expect(mockGoodsList).not.toHaveBeenCalled();
    expect(wrapper.vm.sampleGoods).toEqual([]);
  });

  it('卸载后的迟到请求不会再写入商品列表', async () => {
    let resolveRequest;
    mockGoodsList.mockImplementation(
      () =>
        new Promise((resolve) => {
          resolveRequest = resolve;
        }),
    );
    const wrapper = mountGoodsList({ dataSource: 'category' });
    wrapper.unmount();
    resolveRequest({ success: true, result: { records: [{ id: 'old' }] } });
    await flushPromises();
    expect(wrapper.vm.sampleGoods).toEqual([]);
  });

  it('旧配置默认关闭，新配置布尔回显并以布尔值保存', async () => {
    for (const [raw, expected] of [
      [{}, false],
      [{ onlyInStock: true }, true],
      [{ onlyInStock: 'true' }, true],
    ]) {
      let saved = null;
      mockSetSetting.mockImplementation(async (type, value) => {
        saved = { type, value: { ...value } };
        return { success: true };
      });
      const wrapper = mount(GoodsSetting, {
        props: { res: JSON.stringify(raw), type: 'GOODS_SETTING' },
        global: {
          stubs: {
            'el-form': true,
            'el-form-item': true,
            'el-radio-group': true,
            'el-radio': true,
            'el-radio-button': true,
            'el-switch': true,
            'el-button': true,
          },
        },
      });
      expect(wrapper.vm.formValidate.onlyInStock).toBe(expected);
      wrapper.vm.formValidate.onlyInStock = !expected;
      wrapper.vm.setupSetting();
      await flushPromises();
      expect(saved.type).toBe('GOODS_SETTING');
      expect(saved.value.onlyInStock).toBe(!expected);
    }
  });
});
