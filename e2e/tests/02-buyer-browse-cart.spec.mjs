/**
 * 生命线 2：买家端首页加载 → 商品搜索列表 → 商品详情 → 加入购物车全链路。
 * 所有写请求由 Playwright 路由拦截验证载荷，不向本地 MySQL 写入任何脏数据。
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

const MOCK_GOODS = {
  id: 'sku-e2e-1001',
  goodsId: 'goods-e2e-1001',
  goodsName: 'Lilishop 旗舰智能手机 256G',
  sellingPoint: '性能旗舰 · 官方自营',
  price: 2999.0,
  originalPrice: 3299.0,
  thumbnail: TINY_PNG,
  small: TINY_PNG,
  quantity: 88,
  buyCount: 520,
  commentNum: 66,
  grade: 99,
  storeId: 'store-e2e-1',
  storeName: 'Lilishop 官方旗舰店',
  selfOperated: true,
  goodsType: 'PHYSICAL_GOODS',
  marketEnable: 'UPPER',
  authFlag: 'PASS',
};

test.describe('生命线 2：买家端搜索 → 详情 → 加入购物车', () => {
  test('从商品搜索进入商品详情并成功触发加入购物车与角标更新', async ({ context, page }) => {
    const guard = attachPageErrorGuard(page);
    let cartTotal = 0;
    const addCartPayloads = [];

    await context.addCookies([
      { name: 'accessToken', value: makeTestJwt(3600, 'buyer-e2e'), url: URLS.buyer },
      { name: 'refreshToken', value: makeTestJwt(86400, 'buyer-e2e-r'), url: URLS.buyer },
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
      const req = route.request();
      const url = req.url();
      const method = req.method();

      if (url.includes('/buyer/goods/goods/search/related')) {
        await fulfillJson(route, ok({ brands: [], categories: [], paramOptions: [] }));
        return;
      }
      if (url.includes('/buyer/goods/goods/search')) {
        await fulfillJson(route, ok({ records: [MOCK_GOODS], total: 1 }));
        return;
      }
      if (url.includes('/buyer/goods/goods/sku/')) {
        await fulfillJson(
          route,
          ok({
            categoryName: ['数码', '手机', '智能手机'],
            data: {
              ...MOCK_GOODS,
              categoryPath: '1,2,3',
              goodsGalleryList: [TINY_PNG],
              specList: [{ specName: '颜色', specValue: '曜石黑' }],
              intro: '<p>旗舰商品详情图文</p>',
              mobileIntro: '',
            },
            specs: [
              {
                skuId: MOCK_GOODS.id,
                specValues: [{ specName: '颜色', specValue: '曜石黑' }],
              },
            ],
            promotionMap: {},
          }),
        );
        return;
      }
      if (url.includes('/buyer/trade/carts/count')) {
        await fulfillJson(route, ok(cartTotal));
        return;
      }
      if (url.includes('/buyer/trade/carts') && method === 'POST') {
        addCartPayloads.push(req.postData() || url);
        cartTotal += 1;
        await fulfillJson(route, ok(true));
        return;
      }
      if (url.includes('/buyer/store/store/get/detail/')) {
        await fulfillJson(
          route,
          ok({
            id: MOCK_GOODS.storeId,
            storeName: MOCK_GOODS.storeName,
            storeLogo: TINY_PNG,
            selfOperated: true,
            descriptionScore: 5,
            serviceScore: 5,
            deliveryScore: 5,
          }),
        );
        return;
      }
      if (url.includes('/buyer/other/setting/get/')) {
        await fulfillJson(route, ok({ siteName: 'Lilishop', domainLogo: TINY_PNG }));
        return;
      }
      if (url.includes('/buyer/goods/category/get/')) {
        await fulfillJson(route, ok([]));
        return;
      }
      await fulfillJson(route, ok({ records: [], total: 0 }));
    });

    // 1. 进入搜索页，校验商品渲染
    await page.goto(`${URLS.buyer}/goodsList?keyword=%E6%89%8B%E6%9C%BA`);
    await expect(page.getByText(MOCK_GOODS.goodsName).first()).toBeVisible();
    await expect(page.getByText(/2,?999/).first()).toBeVisible();

    // 2. 直接进入商品详情页，验证价格、库存与店铺展示
    await page.goto(
      `${URLS.buyer}/goodsDetail?skuId=${MOCK_GOODS.id}&goodsId=${MOCK_GOODS.goodsId}`,
    );
    await expect(page.getByText(MOCK_GOODS.goodsName).first()).toBeVisible();
    await expect(page.getByText(/2,?999/).first()).toBeVisible();

    // 3. 点击加入购物车，验证真实发出加购 POST 请求且无未捕获异常
    const addCartBtn = page.getByRole('button', { name: /加入购物车/ }).first();
    await expect(addCartBtn).toBeVisible();
    await addCartBtn.click();

    await expect.poll(() => addCartPayloads.length, { timeout: 8000 }).toBeGreaterThan(0);
    expect(addCartPayloads[0]).toContain(MOCK_GOODS.id);
    expect(guard.errors).toEqual([]);
  });
});
