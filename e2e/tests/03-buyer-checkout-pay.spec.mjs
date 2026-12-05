/**
 * 生命线 3：买家端购物车结算 → 订单确认页(/pay) → 创建交易单 → 收银台(/payMent)。
 *
 * @author Bulbasaur
 * @since 2026-12-06
 */

import { expect, test } from '@playwright/test';
import {
  TINY_PNG,
  URLS,
  attachPageErrorGuard,
  cookieJson,
  fulfillJson,
  makeTestJwt,
  ok,
} from '../helpers/fixtures.mjs';

const MOCK_SKU_ITEM = {
  goodsSku: {
    id: 'sku-e2e-1001',
    goodsId: 'goods-e2e-1001',
    goodsName: 'Lilishop 旗舰智能手机 256G',
    thumbnail: TINY_PNG,
    price: 2999.0,
    quantity: 20,
    simpleSpecs: '颜色:曜石黑',
    goodsType: 'PHYSICAL_GOODS',
  },
  num: 1,
  purchasePrice: 2999.0,
  subTotal: 2999.0,
  checked: true,
  invalid: 0,
};

const CART_PAYLOAD = {
  cartTypeEnum: 'CART',
  cartList: [
    {
      storeId: 'store-e2e-1',
      storeName: 'Lilishop 官方旗舰店',
      checked: true,
      couponList: [],
      skuList: [MOCK_SKU_ITEM],
      checkedSkuList: [MOCK_SKU_ITEM],
      priceDetailDTO: {
        goodsPrice: 2999.0,
        freightPrice: 0,
        discountPrice: 0,
        flowPrice: 2999.0,
      },
      remark: '',
    },
  ],
  skuList: [MOCK_SKU_ITEM],
  checkedSkuList: [MOCK_SKU_ITEM],
  priceDetailDTO: {
    goodsPrice: 2999.0,
    freightPrice: 0,
    discountPrice: 0,
    flowPrice: 2999.0,
    billPrice: 2999.0,
  },
  memberAddress: {
    id: 'addr-e2e-1',
    name: '测试收件人',
    mobile: '13800138000',
    consigneeAddressPath: '北京市,北京市,朝阳区',
    detail: '建国门外大街 1 号',
    isDefault: true,
  },
  canUseCoupons: [],
  cantUseCoupons: [],
  platformCoupon: null,
  storeCoupons: {},
  notSupportFreight: null,
};

test.describe('生命线 3：购物车 → 订单确认 → 创建交易单 → 收银台', () => {
  test('从购物车核对金额进入确认页并成功创建交易单跳转收银台', async ({ context, page }) => {
    const guard = attachPageErrorGuard(page);
    let createTradeCalled = false;

    await context.addCookies([
      { name: 'accessToken', value: makeTestJwt(3600, 'buyer-checkout'), url: URLS.buyer },
      { name: 'refreshToken', value: makeTestJwt(86400, 'buyer-checkout-r'), url: URLS.buyer },
      {
        name: 'userInfo',
        value: cookieJson({ id: 'm-e2e', nickName: 'E2E买家', face: TINY_PNG }),
        url: URLS.buyer,
      },
    ]);

    await page.route('**/buyer/**', async (route) => {
      if (route.request().method() === 'OPTIONS') {
        await fulfillJson(route, {});
        return;
      }
      const url = route.request().url();
      const method = route.request().method();

      if (url.includes('/buyer/trade/carts/all')) {
        await fulfillJson(route, ok(CART_PAYLOAD));
        return;
      }
      if (url.includes('/buyer/trade/carts/checked')) {
        await fulfillJson(route, ok(CART_PAYLOAD));
        return;
      }
      if (url.includes('/buyer/trade/carts/create/trade') && method === 'POST') {
        createTradeCalled = true;
        await fulfillJson(
          route,
          ok({
            sn: 'T202612060099',
            orderType: 'TRADE',
            priceDetailDTO: { flowPrice: 2999.0 },
          }),
        );
        return;
      }
      if (url.includes('/buyer/member/address')) {
        await fulfillJson(route, ok({ records: [CART_PAYLOAD.memberAddress], total: 1 }));
        return;
      }
      if (url.includes('/buyer/trade/carts/shippingMethodList')) {
        await fulfillJson(route, ok(['LOGISTICS']));
        return;
      }
      if (url.includes('/buyer/payment/cashier/tradeDetail')) {
        await fulfillJson(
          route,
          ok({
            sn: 'T202612060099',
            price: 2999.0,
            title: 'Lilishop 旗舰智能手机 256G',
            support: ['ALIPAY', 'WECHAT', 'WALLET'],
            walletValue: 5000.0,
            autoCancel: Date.now() + 1_800_000,
          }),
        );
        return;
      }
      if (url.includes('/buyer/payment/cashier/result')) {
        await fulfillJson(route, ok(false));
        return;
      }
      if (url.includes('/buyer/trade/carts/count')) {
        await fulfillJson(route, ok(1));
        return;
      }
      if (url.includes('/buyer/other/setting/get/')) {
        await fulfillJson(route, ok({ siteName: 'Lilishop', domainLogo: TINY_PNG }));
        return;
      }
      await fulfillJson(route, ok({ records: [], total: 0 }));
    });

    // 1. 购物车页展示商品与金额，点击“去结算”进入订单确认页
    await page.goto(`${URLS.buyer}/cart`);
    await expect(page.getByText('Lilishop 旗舰智能手机 256G').first()).toBeVisible();
    await expect(page.getByText(/2,?999/).first()).toBeVisible();
    await page.getByRole('button', { name: '去结算' }).click();

    // 2. 订单确认页核对收件人地址与商品清单
    await expect(page).toHaveURL(/\/pay\?way=CART/);
    await expect(page.getByText('测试收件人').first()).toBeVisible();
    await expect(page.getByText('Lilishop 旗舰智能手机 256G').first()).toBeVisible();

    // 3. 点击提交订单并验证跳转到收银台
    const submitBtn = page.getByRole('button', { name: /提交订单/ }).first();
    await expect(submitBtn).toBeVisible();
    await submitBtn.click();

    await expect.poll(() => createTradeCalled, { timeout: 8000 }).toBe(true);
    await expect(page).toHaveURL(/\/payMent/i);
    await expect(page.getByText(/2,?999/).first()).toBeVisible();
    expect(guard.errors).toEqual([]);
  });
});
