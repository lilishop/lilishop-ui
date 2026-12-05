/**
 * Playwright E2E 公共夹具：标准后端响应封装、CORS 预检处理、Cookie 编码与只读后端健康探测。
 *
 * @author Bulbasaur
 * @since 2026-12-06
 */

export const URLS = {
  buyer: process.env.E2E_BUYER_URL || 'http://127.0.0.1:14100',
  seller: process.env.E2E_SELLER_URL || 'http://127.0.0.1:14102',
  manager: process.env.E2E_MANAGER_URL || 'http://127.0.0.1:14103',
  buyerApi: process.env.E2E_BUYER_API_URL || 'http://127.0.0.1:8888',
  adminApi: process.env.E2E_ADMIN_API_URL || 'http://127.0.0.1:8887',
};

/** 1x1 透明 PNG Data URI，避免测试依赖外网图片 CDN */
export const TINY_PNG =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+X2dIAAAAASUVORK5CYII=';

/**
 * 将对象按 js-cookie 规范编码为合法 Cookie 值（避免非 ASCII 或引号被 CDP 拒绝）
 * @param {object} obj 会话对象
 * @returns {string} URL 编码后的 JSON 字符串
 */
export function cookieJson(obj) {
  return encodeURIComponent(JSON.stringify(obj));
}

/**
 * 生成仅用于前端请求拦截器 JWT exp 校验的测试令牌（不涉及任何真实签名密钥）
 * @param {number} [ttlSeconds=3600] 相对当前时间的有效秒数
 * @param {string} [sub='e2e-user'] 主题标识
 * @returns {string} 三段式 Base64URL JWT 字符串
 */
export function makeTestJwt(ttlSeconds = 3600, sub = 'e2e-user') {
  const encode = (obj) =>
    Buffer.from(JSON.stringify(obj), 'utf8')
      .toString('base64')
      .replace(/\+/g, '-')
      .replace(/\//g, '_');
  return `${encode({ alg: 'HS256', typ: 'JWT' })}.${encode({
    sub,
    exp: Math.floor(Date.now() / 1000) + ttlSeconds,
  })}.e2e-sig`;
}

/**
 * 构造符合后端 ResultMessage 结构的成功响应
 * @param {unknown} result 业务载荷
 */
export function ok(result = null) {
  return {
    success: true,
    code: 200,
    message: 'success',
    timestamp: Date.now(),
    traceId: 'e2e-trace-0001',
    result,
  };
}

/**
 * 构造符合后端 ResultMessage 结构的失败响应
 * @param {number} code 业务状态码
 * @param {string} message 错误信息
 */
export function fail(code, message) {
  return {
    success: false,
    code,
    message,
    timestamp: Date.now(),
    traceId: 'e2e-trace-err',
    result: null,
  };
}

/**
 * 构造符合 Chromium 严格 CORS 预检要求的 JSON 响应（带 credentials 时必须回显请求头，不能写 *）
 * @param {import('@playwright/test').Route} route Playwright 路由拦截对象
 * @param {object} body JSON 响应体
 * @param {number} [status=200] HTTP 状态码
 */
export async function fulfillJson(route, body, status = 200) {
  const reqHeaders = route.request().headers();
  const origin = reqHeaders.origin || '*';
  if (route.request().method() === 'OPTIONS') {
    const requestedHeaders =
      reqHeaders['access-control-request-headers'] ||
      'accessToken,content-type,uuid,clientType,x-requested-with';
    await route.fulfill({
      status: 204,
      headers: {
        'access-control-allow-origin': origin,
        'access-control-allow-credentials': 'true',
        'access-control-allow-methods': 'GET,POST,PUT,DELETE,PATCH,OPTIONS',
        'access-control-allow-headers': requestedHeaders,
      },
    });
    return;
  }
  await route.fulfill({
    status,
    contentType: 'application/json; charset=utf-8',
    headers: {
      'access-control-allow-origin': origin,
      'access-control-allow-credentials': 'true',
      'x-trace-id': 'e2e-trace-0001',
    },
    body: JSON.stringify(body),
  });
}

/**
 * 监听页面未捕获异常，确保核心生命线执行期间无致命 JS 崩溃
 * @param {import('@playwright/test').Page} page Playwright 页面实例
 * @returns {{ errors: string[] }} 收集到的页面错误列表
 */
export function attachPageErrorGuard(page) {
  const errors = [];
  page.on('pageerror', (err) => {
    errors.push(String(err?.message || err));
  });
  return { errors };
}

/**
 * 只读探测本地后端服务是否在线（绝不写入任何业务数据）
 * @param {import('@playwright/test').APIRequestContext} request Playwright 请求上下文
 * @param {string} baseUrl 后端基地址
 * @returns {Promise<boolean>} 是否就绪
 */
export async function isBackendReady(request, baseUrl) {
  try {
    const res = await request.get(`${baseUrl}/actuator/health/readiness`, { timeout: 2500 });
    return res.status() === 200;
  } catch {
    return false;
  }
}
