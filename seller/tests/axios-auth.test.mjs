/**
 * 商家端 Axios 401/403 鉴权与并发无感刷新回归单测。
 *
 * @author Bulbasaur
 * @since 2026-12-05
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import axios from 'axios';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** 装载真实 seller/src/libs/axios.js 拦截器链，仅替换浏览器存储与路由依赖。 */
function createHarness(adapter) {
  const store = new Map([
    ['accessToken', 'expired-store-token'],
    ['refreshToken', 'valid-store-refresh']
  ]);
  const cookies = new Map([['userInfoSeller', '{"id":"s1"}']]);
  const messages = [];
  const pushedRoutes = [];
  const sent = [];

  const axiosProxy = {
    ...axios,
    create(options) {
      return axios.create({
        ...options,
        adapter: async config => {
          sent.push(config);
          return adapter(config, sent.length);
        }
      });
    }
  };

  const source = fs
    .readFileSync(path.join(__dirname, '../src/libs/axios.js'), 'utf8')
    .replace(/^import .*;\r?\n/gm, '')
    .replace(/export const /g, 'const ')
    .replace(/export default /g, 'const _defaultExport = ');

  const getRequest = new Function(
    'axios', 'getStore', 'setStore', 'router', 'Message', 'Cookies', 'uuidv4', 'process', 'BASE',
    source + '; return getRequest;'
  )(
    axiosProxy,
    k => store.get(k),
    (k, v) => store.set(k, v),
    {
      currentRoute: { value: { name: 'home', fullPath: '/order/list' } },
      push: p => pushedRoutes.push(p)
    },
    { error: m => messages.push(m) },
    { set: (k, v) => cookies.set(k, v) },
    () => 'test-uuid',
    { env: { NODE_ENV: 'development' } },
    { API_DEV: { seller: 'http://127.0.0.1:8887' }, PREFIX: '/store' }
  );

  return { getRequest, store, cookies, messages, pushedRoutes, sent };
}

test('商家端并发 HTTP 401 共享一次 refreshToken 并无感重放原请求', async () => {
  let refreshCount = 0;
  const h = createHarness(async config => {
    if (config.url.includes('/passport/login/refresh/')) {
      refreshCount++;
      await new Promise(resolve => setImmediate(resolve));
      return {
        status: 200,
        data: { success: true, result: { accessToken: 'new-store-access', refreshToken: 'new-store-refresh' } },
        headers: {},
        config
      };
    }
    if (config.headers.accessToken !== 'new-store-access') {
      throw new axios.AxiosError('unauthorized', 'ERR_BAD_REQUEST', config, null, {
        status: 401,
        data: { success: false, code: 401, message: '登录已失效，请重新登录' },
        config
      });
    }
    return { status: 200, data: { success: true, result: config.url }, headers: {}, config };
  });

  const [r1, r2] = await Promise.all([
    h.getRequest('/order/orders'),
    h.getRequest('/goods/goods/list')
  ]);

  assert.equal(refreshCount, 1);
  assert.equal(r1.success, true);
  assert.equal(r2.success, true);
  assert.equal(h.store.get('accessToken'), 'new-store-access');
  assert.equal(h.store.get('refreshToken'), 'new-store-refresh');
  assert.equal(h.pushedRoutes.length, 0);
});

test('商家端 HTTP 403 权限不足仅提示错误，不清除登录态也不跳登录页', async () => {
  let refreshCount = 0;
  const h = createHarness(async config => {
    if (config.url.includes('/passport/login/refresh/')) {
      refreshCount++;
    }
    throw new axios.AxiosError('forbidden', 'ERR_BAD_REQUEST', config, null, {
      status: 403,
      data: { success: false, code: 403, message: '权限不足' },
      config
    });
  });

  await assert.rejects(h.getRequest('/order/orders'));
  assert.equal(refreshCount, 0);
  assert.equal(h.pushedRoutes.length, 0);
  assert.equal(h.store.get('accessToken'), 'expired-store-token');
  assert.equal(h.cookies.get('userInfoSeller'), '{"id":"s1"}');
  assert.deepEqual(h.messages, ['权限不足']);
});
