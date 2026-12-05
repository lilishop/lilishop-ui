/**
 * 管理端 Axios 401/403 鉴权与并发无感刷新回归单测。
 *
 * @author Bulbasaur
 * @since 2026-12-05
 */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const axios = require('axios');

/** 装载真实 manager/src/libs/axios.js 拦截器链，仅替换浏览器存储与路由依赖。 */
function createHarness(adapter) {
  const store = new Map([
    ['accessToken', 'expired-token'],
    ['refreshToken', 'valid-refresh']
  ]);
  const cookies = new Map([['userInfoManager', '{"id":"1"}']]);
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
    'axios', 'getStore', 'setStore', 'getRouter', 'Message', 'Cookies', 'uuidv4', 'process', 'BASE',
    source + '; return getRequest;'
  )(
    axiosProxy,
    k => store.get(k),
    (k, v) => store.set(k, v),
    () => ({
      currentRoute: { value: { name: 'home' } },
      push: p => pushedRoutes.push(p)
    }),
    { error: m => messages.push(m) },
    { set: (k, v) => cookies.set(k, v) },
    () => 'test-uuid',
    { env: { NODE_ENV: 'development' } },
    { API_DEV: { manager: 'http://127.0.0.1:8887' }, PREFIX: '/manager' }
  );

  return { getRequest, store, cookies, messages, pushedRoutes, sent };
}

test('管理端并发 HTTP 401 共享一次 refreshToken 并无感重放原请求', async () => {
  let refreshCount = 0;
  const h = createHarness(async config => {
    if (config.url.includes('/passport/user/refresh/')) {
      refreshCount++;
      await new Promise(resolve => setImmediate(resolve));
      return {
        status: 200,
        data: { success: true, result: { accessToken: 'new-access', refreshToken: 'new-refresh' } },
        headers: {},
        config
      };
    }
    if (config.headers.accessToken !== 'new-access') {
      throw new axios.AxiosError('unauthorized', 'ERR_BAD_REQUEST', config, null, {
        status: 401,
        data: { success: false, code: 401, message: '登录已失效，请重新登录' },
        config
      });
    }
    return { status: 200, data: { success: true, result: config.url }, headers: {}, config };
  });

  const [r1, r2] = await Promise.all([
    h.getRequest('/goods/list'),
    h.getRequest('/order/list')
  ]);

  assert.equal(refreshCount, 1);
  assert.equal(r1.success, true);
  assert.equal(r2.success, true);
  assert.equal(h.store.get('accessToken'), 'new-access');
  assert.equal(h.store.get('refreshToken'), 'new-refresh');
  assert.equal(h.pushedRoutes.length, 0);
});

test('管理端 HTTP 403 权限不足仅提示错误，不触发刷新也不退出登录', async () => {
  let refreshCount = 0;
  const h = createHarness(async config => {
    if (config.url.includes('/passport/user/refresh/')) {
      refreshCount++;
    }
    throw new axios.AxiosError('forbidden', 'ERR_BAD_REQUEST', config, null, {
      status: 403,
      data: { success: false, code: 403, message: '权限不足' },
      config
    });
  });

  await assert.rejects(h.getRequest('/system/secret'));
  assert.equal(refreshCount, 0);
  assert.equal(h.pushedRoutes.length, 0);
  assert.equal(h.store.get('accessToken'), 'expired-token');
  assert.equal(h.store.get('refreshToken'), 'valid-refresh');
  assert.deepEqual(h.messages, ['权限不足']);
});

test('管理端 refreshToken 失败后清理双令牌并跳转登录页', async () => {
  const h = createHarness(async config => {
    if (config.url.includes('/passport/user/refresh/')) {
      throw new axios.AxiosError('unauthorized', 'ERR_BAD_REQUEST', config, null, {
        status: 401,
        data: { success: false, code: 401, message: '刷新令牌失效' },
        config
      });
    }
    throw new axios.AxiosError('unauthorized', 'ERR_BAD_REQUEST', config, null, {
      status: 401,
      data: { success: false, code: 401, message: '登录已失效' },
      config
    });
  });

  await assert.rejects(h.getRequest('/goods/list'));
  assert.equal(h.store.get('accessToken'), '');
  assert.equal(h.store.get('refreshToken'), '');
  assert.ok(h.pushedRoutes.includes('/login'));
});
