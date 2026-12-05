/**
 * 生命线 5：平台管理端未登录拦截 → 商品审核旧深链跳转(/applyGoods -> /manager-goods?goodsStatus=TOBEAUDITED)
 * → 待审核列表与订单管理列表渲染，以及本地 manager-api:8887 /manager 只读安全契约校验。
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
  isBackendReady,
  ok,
} from '../helpers/fixtures.mjs';

test.describe('生命线 5：平台管理端登录守卫、商品审核深链与订单台账', () => {
  test('匿名访问管理端受保护页自动跳转登录页并展示品牌与登录表单', async ({ page }) => {
    const guard = attachPageErrorGuard(page);

    await page.route('**/manager/**', (route) => fulfillJson(route, ok({})));

    await page.goto(`${URLS.manager}/manager-goods`);
    await expect(page).toHaveURL(/\/login/);
    await expect(page.getByRole('heading', { name: /企业级电商运营管理平台/ })).toBeVisible();
    await expect(page.getByPlaceholder('请输入用户名')).toBeVisible();
    await expect(page.getByPlaceholder('请输入密码')).toBeVisible();

    expect(guard.errors).toEqual([]);
  });

  test('已登录管理员访问旧审核深链自动切到待审核并渲染审核列表与订单列表', async ({
    context,
    page,
  }) => {
    const guard = attachPageErrorGuard(page);
    const goodsQueries = [];

    const managerProfile = {
      id: 'admin-e2e',
      username: 'admin',
      nickName: 'E2E管理员',
      avatar: TINY_PNG,
    };

    await context.addCookies([
      { name: 'userInfoManager', value: cookieJson(managerProfile), url: URLS.manager },
      { name: 'accessToken', value: 'e2e-manager-token', url: URLS.manager },
      { name: 'refreshToken', value: 'e2e-manager-refresh', url: URLS.manager },
    ]);

    await page.addInitScript((profile) => {
      localStorage.setItem('accessToken', 'e2e-manager-token');
      localStorage.setItem('refreshToken', 'e2e-manager-refresh');
      localStorage.setItem('userInfoManager', JSON.stringify(profile));
    }, managerProfile);

    await page.route('**/manager/**', async (route) => {
      if (route.request().method() === 'OPTIONS') {
        await fulfillJson(route, {});
        return;
      }
      const url = route.request().url();
      if (url.includes('/manager/goods/goods/list')) {
        goodsQueries.push(url);
        await fulfillJson(
          route,
          ok({
            records: [
              {
                id: 'goods-audit-9001',
                goodsName: 'E2E 待审核旗舰商品',
                storeName: 'Lilishop 官方旗舰店',
                price: 599.0,
                quantity: 100,
                goodsType: 'PHYSICAL_GOODS',
                marketEnable: 'UPPER',
                authFlag: 'TOBEAUDITED',
                thumbnail: TINY_PNG,
                createTime: '2026-12-06 00:00:00',
              },
            ],
            total: 1,
          }),
        );
        return;
      }
      if (url.includes('/manager/goods/goods/goodsNumber')) {
        await fulfillJson(
          route,
          ok({ all: 10, upper: 6, down: 2, toBeAudited: 1, refuse: 1 }),
        );
        return;
      }
      if (url.includes('/manager/order/order')) {
        await fulfillJson(
          route,
          ok({
            records: [
              {
                sn: 'MO202612060008',
                storeName: 'Lilishop 官方旗舰店',
                memberName: 'E2E买家',
                flowPrice: 599.0,
                orderStatus: 'UNDELIVERED',
                clientType: 'PC',
                createTime: '2026-12-06 00:00:00',
              },
            ],
            total: 1,
          }),
        );
        return;
      }
      if (url.includes('/manager/permission/menu/memberMenu')) {
        await fulfillJson(route, ok([]));
        return;
      }
      await fulfillJson(route, ok({ records: [], total: 0 }));
    });

    // 1. 访问旧商品审核深链，校验自动重定向到待审核页签并携带 goodsStatus=TOBEAUDITED 查询
    await page.goto(`${URLS.manager}/applyGoods?goodsName=%E6%97%97%E8%88%B0`);
    await expect(page).toHaveURL(/\/manager-goods\?.*goodsStatus=TOBEAUDITED/);
    await expect
      .poll(() => goodsQueries.some((u) => u.includes('goodsStatus=TOBEAUDITED')), {
        timeout: 10_000,
      })
      .toBe(true);
    await expect(page.getByText('E2E 待审核旗舰商品')).toBeVisible();

    // 2. 访问管理端订单列表页，验证订单台账渲染正常
    await page.goto(`${URLS.manager}/order-list`);
    await expect(page.getByText('MO202612060008')).toBeVisible();
    expect(guard.errors).toEqual([]);
  });

  test('本地 manager-api:8887 /manager 匿名受保护接口返回真实 HTTP 401 与 TraceId', async ({
    request,
  }) => {
    const ready = await isBackendReady(request, URLS.adminApi);
    test.skip(!ready, '本地 manager-api (8887) 未启动，跳过实机只读后端契约校验');

    const res = await request.get(`${URLS.adminApi}/manager/goods/goods/list`);
    expect(res.status()).toBe(401);
    expect(res.headers()['x-trace-id']).toBeTruthy();
  });
});
