export const title = "lilishop"; //配置显示在浏览器标签的title
export const icpCard = ""; // icp证
export const company = {
  href: "https://pickmall.cn",
  name: "北京宏业汇成科技有限公司",
}; //公司信息
export const icpMessage = "京ICP备20009696号-1"; //icp备案
/**
 * 高德地图申请链接
 * https://lbs.amap.com/api/javascript-api/guide/abc/prepare
 * 添加成功后，可获取到key值和安全密钥jscode（自2021年12月02日升级，升级之后所申请的 key 必须配备安全密钥 jscode 一起使用)
 */
//FIXME 请检查当前高德key创建的日期，如果2021年12月02日之前申请的 无需填写安全密钥
export const aMapSecurityJsCode = "2bd0fbf621881f4c77be74f0e76495f3"; // 高德web端js申请的安全密钥
export const aMapKey = "7f11113750315d8543daaf5c3ba353ca"; //高德web端js申请的api key
/**
 * 腾讯位置服务 JavaScript API GL，用于上门服务电子围栏
 * https://lbs.qq.com/webApi/javascriptGL/glGuide/glOverview
 * 与后端 lili.lbs.key 同一把 Key，控制台需开通 JavaScript API GL
 */
export const tMapKey = "ACCBZ-MINKJ-CZ2FN-DJFLN-GKORV-B3BIL";
export const website = "https://www.pickmall.cn"; //官网地址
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
