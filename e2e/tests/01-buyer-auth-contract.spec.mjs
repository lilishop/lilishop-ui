/**
 * 生命线 1：买家端登录页交互校验、真实浏览器 HTTP 401 自动续签与 HTTP 403 权限隔离，
 * 以及本地 buyer-api:8888 在线时的真实只读安全契约验证。
 *
 * @author Bulbasaur
 * @since 2026-12-06
 */

import { expect, test } from '@playwright/test';
import {
  URLS,
  attachPageErrorGuard,
  cookieJson,
  fail,
  fulfillJson,
  isBackendReady,
  makeTestJwt,
  ok,
} from '../helpers/fixtures.mjs';

test.describe('生命线 1：买家端鉴权、登录表单校验与 401/403 闭环', () => {
  test('登录页 Tab 切换、空提交表单校验与注册/找回密码入口正常', async ({ page }) => {
    const guard = attachPageErrorGuard(page);

    await page.route('**/buyer/other/setting/get/**', (route) =>
      fulfillJson(route, ok({ siteName: 'Lilishop', domainLogo: '' })),
    );

    await page.goto(`${URLS.buyer}/login`);
    await expect(page.getByRole('heading', { name: '欢迎登录' })).toBeVisible();

    // 1. 账号登录空提交触发前端表单校验（不依赖滑块验证码）
    const accountTab = page.getByRole('tab', { name: '账号登录' });
    const smsTab = page.getByRole('tab', { name: '验证码登录' });
    await expect(accountTab).toHaveAttribute('aria-selected', 'true');
    await page.locator('.login-btn:visible').click();
    await expect(page.locator('.el-form-item__error:visible').first()).toBeVisible();

    // 2. 切换至验证码登录 Tab，验证手机号/验证码输入框可见
    await smsTab.click();
    await expect(smsTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByPlaceholder('手机号')).toBeVisible();
    await expect(page.getByPlaceholder('手机验证码')).toBeVisible();

    // 3. 验证注册与忘记密码链接目标正确
    await expect(page.locator('a[href="/signUp"]')).toBeVisible();
    await expect(page.locator('a[href="/forgetPassword"]')).toBeVisible();

    expect(guard.errors).toEqual([]);
  });

  test('真实浏览器中 HTTP 401 自动 refreshToken 重放，HTTP 403 不踢出登录态', async ({
    context,
    page,
  }) => {
    const guard = attachPageErrorGuard(page);
    const oldToken = makeTestJwt(3600, 'old-session');
    const freshToken = makeTestJwt(7200, 'fresh-session');
    const freshRefresh = makeTestJwt(86400, 'fresh-refresh');
    let refreshCalls = 0;
    let orderQueryCalls = 0;

    await context.addCookies([
      { name: 'accessToken', value: oldToken, url: URLS.buyer },
      { name: 'refreshToken', value: 'valid-refresh-token', url: URLS.buyer },
      {
        name: 'userInfo',
        value: cookieJson({ id: 'm-1', nickName: 'E2E买家', face: '' }),
        url: URLS.buyer,
      },
    ]);

    await page.route('**/buyer/**', async (route) => {
      if (route.request().method() === 'OPTIONS') {
        await fulfillJson(route, {});
        return;
      }
      const url = route.request().url();
      if (url.includes('/buyer/passport/member/refresh/')) {
        refreshCalls += 1;
        await fulfillJson(
          route,
          ok({ accessToken: freshToken, refreshToken: freshRefresh }),
        );
        return;
      }
      if (url.includes('/buyer/order/order')) {
        orderQueryCalls += 1;
        const token = route.request().headers().accesstoken;
        if (token !== freshToken) {
          await fulfillJson(route, fail(20004, '登录已失效'), 401);
          return;
        }
        await fulfillJson(
          route,
          ok({
            records: [
              {
                sn: 'O202612060001',
                orderStatus: 'UNPAID',
                flowPrice: 199.0,
                storeName: '官方自营旗舰店',
                createTime: '2026-12-06 00:00:00',
                orderItems: [
                  {
                    goodsId: 'g-1',
                    skuId: 'sku-1',
                    name: 'E2E 验证商品',
                    image: '',
                    num: 1,
                    goodsPrice: 199.0,
                    specs: '{}',
                  },
                ],
                allowOperationVO: { pay: true, cancel: true },
              },
            ],
            total: 1,
          }),
        );
        return;
      }
      if (url.includes('/buyer/trade/carts/count')) {
        await fulfillJson(route, fail(403, '当前角色无权访问该资源'), 403);
        return;
      }
      await fulfillJson(route, ok({ records: [], total: 0 }));
    });

    await page.goto(`${URLS.buyer}/home/MyOrder`);

    // 401 后自动刷新一次并无感重放订单列表请求
    await expect(page.getByText('O202612060001')).toBeVisible();
    expect(refreshCalls).toBe(1);
    expect(orderQueryCalls).toBeGreaterThanOrEqual(2);

    // 同期触发的 403 不应跳回登录页，也不应清空 refresh 后的新令牌
    expect(page.url()).not.toContain('/login');
    const cookies = await context.cookies(URLS.buyer);
    expect(cookies.find((c) => c.name === 'accessToken')?.value).toBe(freshToken);
    expect(guard.errors).toEqual([]);
  });

  test('本地 buyer-api:8888 只读健康与匿名受保护接口 HTTP 401 契约', async ({ request }) => {
    const ready = await isBackendReady(request, URLS.buyerApi);
    test.skip(!ready, '本地 buyer-api (8888) 未启动，跳过实机只读后端契约校验');

    const res = await request.get(`${URLS.buyerApi}/buyer/passport/member`);
    expect(res.status()).toBe(401);
    expect(res.headers()['x-trace-id']).toBeTruthy();

    const searchRes = await request.get(
      `${URLS.buyerApi}/buyer/goods/goods/search?pageNumber=1&pageSize=2`,
    );
    expect(searchRes.status()).toBe(200);
    const json = await searchRes.json();
    expect(json.success).toBe(true);
  });
});
