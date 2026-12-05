/**
 * ==============================================================================
 * 全局业务配置文件
 * ==============================================================================
 *
 * 说明：
 * 1. 支持两级配置来源：优先读取运行期 `window.__LILI_IM_CONFIG__`（由 `/config.js` 在容器启动时注入），
 *    未设置或留空时回退到编译期 `import.meta.env.VUE_APP_*`（来自 `.env` / `.env.development`）。
 * 2. 修改 `.env` 或 `.env.development` 后需重新启动开发服务或重新构建；容器部署则直接通过环境变量注入即可。
 */

/**
 * 选取第一个非空白字符串值，避免空字符串覆盖编译期或默认配置。
 *
 * @param {Array<unknown>} candidates 按优先级排列的候选值
 * @returns {string} 首个非空白字符串；均无效时返回空串
 */
function pickNonEmpty(candidates) {
  for (const item of candidates) {
    if (typeof item === "string" && item.trim()) {
      return item.trim();
    }
  }
  return "";
}

/**
 * 结合运行时覆写对象与编译期环境变量解析 IM 全局配置。
 *
 * @param {{ runtimeConfig?: Record<string, unknown>, env?: Record<string, unknown> }} [options] 配置输入源
 * @returns {{ WEBSITE_NAME: string, BASE_API_URL: string, BASE_WS_URL: string, BASE_BUYER: string, BASE_SELLER: string, PC_URL: string, PC_STORE: string }}
 */
export function resolveImConfig({
  runtimeConfig = typeof window !== "undefined" && window.__LILI_IM_CONFIG__ ? window.__LILI_IM_CONFIG__ : {},
  env = typeof import.meta !== "undefined" && import.meta.env ? import.meta.env : {},
} = {}) {
  return {
    WEBSITE_NAME: pickNonEmpty([runtimeConfig.WEBSITE_NAME, env.VUE_APP_WEBSITE_NAME, "LiLi IM"]),
    BASE_API_URL: pickNonEmpty([runtimeConfig.BASE_API_URL, env.VUE_APP_API_BASE_URL]),
    BASE_WS_URL: pickNonEmpty([runtimeConfig.BASE_WS_URL, env.VUE_APP_WEB_SOCKET_URL]),
    BASE_BUYER: pickNonEmpty([runtimeConfig.BASE_BUYER, env.VUE_APP_BUYER]),
    BASE_SELLER: pickNonEmpty([runtimeConfig.BASE_SELLER, env.VUE_APP_SELLER]),
    PC_URL: pickNonEmpty([runtimeConfig.PC_URL, env.VUE_APP_PC_URL, "https://pc-b2b2c.pickmall.cn"]),
    PC_STORE: pickNonEmpty([runtimeConfig.PC_STORE, env.VUE_APP_PC_STORE, "https://store-b2b2c.pickmall.cn"]),
  };
}

const runtimeGlobal = typeof window !== "undefined" && window.__LILI_IM_CONFIG__ ? window.__LILI_IM_CONFIG__ : {};
const buildEnv = {
  VUE_APP_WEBSITE_NAME: import.meta.env.VUE_APP_WEBSITE_NAME,
  VUE_APP_API_BASE_URL: import.meta.env.VUE_APP_API_BASE_URL,
  VUE_APP_WEB_SOCKET_URL: import.meta.env.VUE_APP_WEB_SOCKET_URL,
  VUE_APP_BUYER: import.meta.env.VUE_APP_BUYER,
  VUE_APP_SELLER: import.meta.env.VUE_APP_SELLER,
  VUE_APP_PC_URL: import.meta.env.VUE_APP_PC_URL,
  VUE_APP_PC_STORE: import.meta.env.VUE_APP_PC_STORE,
};

export default resolveImConfig({ runtimeConfig: runtimeGlobal, env: buildEnv });
