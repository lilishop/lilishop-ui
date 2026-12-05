/**
 * @lilishop/shared 公共设计底座与通用工具回归测试（Vitest + @vue/test-utils）：
 * 验证格式化口径、ListActionBar 插槽渲染、useTable 请求序号防竞态及重置分页行为。
 *
 * @author Bulbasaur
 * @since 2026-12-06
 */

import { describe, expect, it, vi } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import { defineComponent } from 'vue';
import { formatMoney, formatInteger, formatPaymentMethod } from '../utils/formatters.js';
import { useTable } from '../utils/useTable.js';
import ListActionBar from '../components/ListActionBar.vue';

describe('@lilishop/shared 通用格式化工具', () => {
  it('formatMoney 保留两位小数并带千分位，非法或空值回退 0.00', () => {
    expect(formatMoney(12345.6)).toBe('12,345.60');
    expect(formatMoney('0')).toBe('0.00');
    expect(formatMoney(null)).toBe('0.00');
    expect(formatMoney(undefined)).toBe('0.00');
    expect(formatMoney('not-a-number')).toBe('0.00');
  });

  it('formatInteger 格式化整数千分位，空值返回 -，非数字原样返回', () => {
    expect(formatInteger(10240)).toBe('10,240');
    expect(formatInteger(0)).toBe('0');
    expect(formatInteger(null)).toBe('-');
    expect(formatInteger('')).toBe('-');
    expect(formatInteger('abc')).toBe('abc');
  });

  it('formatPaymentMethod 映射已知渠道并原样保留未知编码', () => {
    expect(formatPaymentMethod('WECHAT')).toBe('微信支付');
    expect(formatPaymentMethod('ALIPAY')).toBe('支付宝');
    expect(formatPaymentMethod('WALLET')).toBe('余额支付');
    expect(formatPaymentMethod('BANK_TRANSFER')).toBe('线下转账');
    expect(formatPaymentMethod('UNIONPAY')).toBe('UNIONPAY');
    expect(formatPaymentMethod('')).toBe('-');
    expect(formatPaymentMethod(null)).toBe('-');
  });
});

describe('@lilishop/shared ListActionBar 组件', () => {
  it('渲染主操作区并按需渲染右侧辅助区', () => {
    const withoutRight = mount(ListActionBar, {
      slots: { default: '<button class="add-btn">新增</button>' },
    });
    expect(withoutRight.find('.add-btn').text()).toBe('新增');
    expect(withoutRight.find('.list-action-bar__secondary').exists()).toBe(false);

    const withRight = mount(ListActionBar, {
      slots: {
        default: '<button class="add-btn">新增</button>',
        right: '<span class="total-badge">共 12 条</span>',
      },
    });
    expect(withRight.find('.list-action-bar__secondary').exists()).toBe(true);
    expect(withRight.find('.total-badge').text()).toBe('共 12 条');
  });
});

describe('@lilishop/shared useTable Composable', () => {
  it('迟到的旧请求不会覆盖新查询，且 resetSearch 恢复默认筛选并回到第 1 页', async () => {
    const pending = [];
    const fetcher = vi.fn(() => new Promise((resolve) => pending.push(resolve)));

    let exposed;
    const Host = defineComponent({
      setup() {
        exposed = useTable(fetcher, {
          form: { keyword: '' },
          pageSize: 20,
          immediate: false,
        });
        return {};
      },
      template: '<div />',
    });

    const wrapper = mount(Host);
    exposed.searchForm.keyword = 'old';
    const req1 = exposed.handleSearch();
    exposed.searchForm.keyword = 'new';
    exposed.searchForm.pageNumber = 3;
    const req2 = exposed.getDataList();

    expect(pending).toHaveLength(2);
    pending[1]({ success: true, result: { records: [{ id: 'new' }], total: 1 } });
    await req2;
    pending[0]({ success: true, result: { records: [{ id: 'old' }], total: 99 } });
    await req1;
    await flushPromises();

    expect(exposed.data.value).toEqual([{ id: 'new' }]);
    expect(exposed.total.value).toBe(1);
    expect(exposed.loading.value).toBe(false);

    const req3 = exposed.resetSearch();
    expect(exposed.searchForm.keyword).toBe('');
    expect(exposed.searchForm.pageNumber).toBe(1);
    expect(exposed.searchForm.pageSize).toBe(20);
    pending[2]({ success: true, result: { records: [], total: 0 } });
    await req3;
    wrapper.unmount();
  });
});
