export const title = "lilishop"; //配置显示在浏览器标签的title
/**
 * 高德地图申请链接
 * https://lbs.amap.com/api/javascript-api/guide/abc/prepare
 * 添加成功后，可获取到key值和安全密钥jscode（自2021年12月02日升级，升级之后所申请的 key 必须配备安全密钥 jscode 一起使用)
 */
//FIXME 请检查当前高德key创建的日期，如果2021年12月02日之前申请的 无需填写安全密钥
export const aMapSecurityJsCode = "2bd0fbf621881f4c77be74f0e76495f3"; // 高德web端js申请的安全密钥
export const aMapKey = "7f11113750315d8543daaf5c3ba353ca"; //高德web端js申请的api key
export const aMapSwitch = false; //是否开启高德定位
export const website = "https://www.pickmall.cn"; //官网地址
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
