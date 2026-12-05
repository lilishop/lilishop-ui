/**
 * 生命线 4：商家端未登录拦截、登录页交互校验、商家工作台与缺货登记/结算台账加载，
 * 以及本地 manager-api:8887 在线时的 /store 匿名 HTTP 401 只读契约验证。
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
  fail,
  fulfillJson,
  isBackendReady,
  ok,
} from '../helpers/fixtures.mjs';

test.describe('生命线 4：商家端登录守卫、核心管理列表与 403 权限隔离', () => {
  test('匿名访问商家受保护路由自动跳转登录页，登录页 Tab 与校验正常', async ({ page }) => {
    const guard = attachPageErrorGuard(page);

    await page.route('**/store/**', (route) => fulfillJson(route, ok({})));

    await page.goto(`${URLS.seller}/goods-arrival`);
    await expect(page).toHaveURL(/\/login/);
    await expect(page.getByRole('tab', { name: '账号登录' })).toBeVisible();
    await expect(page.getByRole('tab', { name: '手机登录' })).toBeVisible();

    await page.getByRole('tab', { name: '手机登录' }).click();
    await expect(page.getByPlaceholder(/请输入手机号/)).toBeVisible();

    expect(guard.errors).toEqual([]);
  });

  test('已登录商家加载缺货登记列表与结算单列表，遭遇 HTTP 403 不踢出登录态', async ({
    context,
    page,
  }) => {
    const guard = attachPageErrorGuard(page);
    let arrivalApiHit = false;

    const sellerProfile = {
      id: 'store-e2e-1',
      storeId: 'store-e2e-1',
      storeName: 'Lilishop 官方旗舰店',
      storeLogo: TINY_PNG,
      nickName: '旗舰店长',
    };

    await context.addCookies([
      { name: 'userInfoSeller', value: cookieJson(sellerProfile), url: URLS.seller },
      { name: 'accessToken', value: 'e2e-seller-token', url: URLS.seller },
      { name: 'refreshToken', value: 'e2e-seller-refresh', url: URLS.seller },
    ]);

    await page.addInitScript((profile) => {
      localStorage.setItem('accessToken', 'e2e-seller-token');
      localStorage.setItem('refreshToken', 'e2e-seller-refresh');
      localStorage.setItem('userInfoSeller', JSON.stringify(profile));
    }, sellerProfile);

    await page.route('**/store/**', async (route) => {
      if (route.request().method() === 'OPTIONS') {
        await fulfillJson(route, {});
        return;
      }
      const url = route.request().url();
      if (url.includes('/store/goods/arrival-notice')) {
        arrivalApiHit = true;
        await fulfillJson(
          route,
          ok({
            records: [
              {
                skuId: 'sku-arrival-88',
                goodsId: 'goods-arrival-88',
                goodsName: 'E2E 缺货补货测试商品',
                specs: '蓝色 / XL',
                thumbnail: TINY_PNG,
                quantity: 0,
                registrationCount: 12,
                pendingCount: 9,
                noticeSuccessCount: 3,
                lastRegistrationTime: '2026-12-06T00:00:00+08:00',
                restockAllowed: true,
              },
            ],
            total: 1,
          }),
        );
        return;
      }
      if (url.includes('/store/order/bill/getByPage')) {
        // 模拟无权限查看结算单：应仅提示错误而不踢出登录
        await fulfillJson(route, fail(403, '无结算单查看权限'), 403);
        return;
      }
      if (url.includes('/store/menu/memberMenu')) {
        await fulfillJson(route, ok([]));
        return;
      }
      await fulfillJson(route, ok({ records: [], total: 0 }));
    });

    await page.goto(`${URLS.seller}/goods-arrival`);
    await expect.poll(() => arrivalApiHit, { timeout: 10_000 }).toBe(true);
    await expect(page.getByText('E2E 缺货补货测试商品')).toBeVisible();
    await expect(page.getByText('sku-arrival-88')).toBeVisible();

    // 跳转到结算单触发 403，确认仍停留在后台页面而非被踢回 /login
    await page.goto(`${URLS.seller}/bill/storeBill`);
    await page.waitForTimeout(800);
    expect(page.url()).not.toContain('/login');
    expect(guard.errors).toEqual([]);
  });

  test('本地 manager-api:8887 /store 匿名受保护接口返回真实 HTTP 401 与 TraceId', async ({
    request,
  }) => {
    const ready = await isBackendReady(request, URLS.adminApi);
    test.skip(!ready, '本地 manager-api (8887) 未启动，跳过实机只读后端契约校验');

    const res = await request.get(`${URLS.adminApi}/store/order/order`);
    expect(res.status()).toBe(401);
    expect(res.headers()['x-trace-id']).toBeTruthy();
  });
});
