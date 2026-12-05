const env = (typeof import.meta !== "undefined" && import.meta.env) || {};

export const title = "lilishop"; //配置显示在浏览器标签的title
/**
 * 高德地图申请链接
 * https://lbs.amap.com/api/javascript-api/guide/abc/prepare
 * 添加成功后，可获取到key值和安全密钥jscode（自2021年12月02日升级，升级之后所申请的 key 必须配备安全密钥 jscode 一起使用)
 * 请在本地 .env.local 中配置 VITE_AMAP_KEY / VITE_AMAP_SECURITY_JS_CODE，切勿在仓库提交真实密钥
 */
export const aMapSecurityJsCode = env.VITE_AMAP_SECURITY_JS_CODE || ""; // 高德web端js申请的安全密钥
export const aMapKey = env.VITE_AMAP_KEY || ""; //高德web端js申请的api key
export const aMapSwitch = false; //是否开启高德定位
export const website = env.VITE_WEBSITE || ""; //官网地址
export const enableCDN = true; //生产环境 是否启用cdn加载 vue等js
export const port = 10003; //端口
export const inputMaxLength = "140"; //全局输入框默认最大输入长度字
export const mainColor = "#ff5c58"; //主题色
export const setting = {
  isUseTabsRouter: true, //多标签Tab页模式
};

export default {
  title,
  aMapSecurityJsCode,
  aMapKey,
  aMapSwitch,
  website,
  enableCDN,
  port,
  inputMaxLength,
  mainColor,
  setting,
};
