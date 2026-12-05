import Cookie from "js-cookie";

const env = (typeof import.meta !== "undefined" && import.meta.env) || {};

export const title = Cookie.get("siteName") || "lilishop"; //配置显示在浏览器标签的title、底部信息、部分信息展示的值
export const icpCard = env.VITE_ICP_CARD || ""; // icp证
export const company = {
  href: env.VITE_COMPANY_URL || "",
  name: env.VITE_COMPANY_NAME || "",
}; //公司信息（运行时优先使用后端 BASE_SETTING）
export const icpMessage = env.VITE_ICP_MESSAGE || ""; //icp备案（运行时优先使用后端 BASE_SETTING）
/**
 * 高德地图申请链接
 * https://lbs.amap.com/api/javascript-api/guide/abc/prepare
 * 添加成功后，可获取到key值和安全密钥jscode（自2021年12月02日升级，升级之后所申请的 key 必须配备安全密钥 jscode 一起使用)
 * 请在本地 .env.local 中配置 VITE_AMAP_KEY / VITE_AMAP_SECURITY_JS_CODE，切勿在仓库提交真实密钥
 */
export const aMapSecurityJsCode = env.VITE_AMAP_SECURITY_JS_CODE || ""; // 高德web端js申请的安全密钥
export const aMapKey = env.VITE_AMAP_KEY || ""; //高德web端js申请的api key
export const aMapSwitch = false; //是否开启高德定位
export const enableCDN = true; //生产环境 是否启用cdn加载 vue等js
export const port = 10000; //端口
export const inputMaxLength = "140"; //全局输入框默认最大输入长度字
export const PC_DOMAIN = "https://pc-b2b2c.pickmall.cn"; // PC端域名
export const WAP_DOMAIN = "https://m-b2b2c.pickmall.cn"; // WAP端域名

export default {
  title,
  icpCard,
  company,
  icpMessage,
  aMapSecurityJsCode,
  aMapKey,
  aMapSwitch,
  enableCDN,
  port,
  inputMaxLength,
  PC_DOMAIN,
  WAP_DOMAIN,
};
