const env = (typeof import.meta !== "undefined" && import.meta.env) || {};

export const title = "lilishop"; //配置显示在浏览器标签的title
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
/**
 * 腾讯位置服务 JavaScript API GL，用于上门服务电子围栏
 * https://lbs.qq.com/webApi/javascriptGL/glGuide/glOverview
 * 与后端 lili.lbs.key 同一把 Key，控制台需开通 JavaScript API GL；请在本地 .env.local 中配置 VITE_TMAP_KEY
 */
export const tMapKey = env.VITE_TMAP_KEY || "";
export const website = env.VITE_WEBSITE || ""; //官网地址
export const aMapSwitch = false; //是否开启高德定位
export const enableCDN = true; //生产环境 是否启用cdn加载 vue等js
export const port = 10002; //端口
export const inputMaxLength = "140"; //全局输入框默认最大输入长度字
/**
 * 如需更换主题请修改此处以及 theme.scss
 */
export const mainColor = "#ff5c58"; //主题色
export const setting = {
  isUseTabsRouter: false, // 商家后台固定关闭多标签页内嵌模式，详情使用新页面展示。
};

export default {
  title,
  icpCard,
  company,
  icpMessage,
  aMapSecurityJsCode,
  aMapKey,
  tMapKey,
  website,
  aMapSwitch,
  enableCDN,
  port,
  inputMaxLength,
  mainColor,
  setting,
};
