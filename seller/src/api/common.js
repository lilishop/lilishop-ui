import { sellerUrl, getRequest, getRequestWithNoToken, uploadFileRequest, uploadFile } from "@/libs/axios";

// 通过id获取子地区
export const getChildRegion = (id) => {
  return getRequest(`${sellerUrl}/store/common/region/item/${id}`);
};

// 点地图获取地址信息
export const getRegion = (params) => {
  return getRequest(`${sellerUrl}/store/common/region/region`, params);
};

// 获取IM接口前缀
export function getIMDetail() {
  return getRequest(`${sellerUrl}/store/common/IM`);
}

// 获取站点基础信息（登录页等场景无需携带 token，避免旧 token 失效触发误报）
export function getBaseSite() {
  return getRequestWithNoToken(`${sellerUrl}/store/common/site`);
}

// 上传文件
export const upLoadFileMethods = (bold) => {
  return uploadFileRequest(uploadFile, bold);
};

/**
 * 发送短信验证码（登录/找回密码等公开场景无需携带旧 token）
 */
export function sendSms (params) {
  return getRequestWithNoToken(`${sellerUrl}/store/common/sms/${params.verificationEnums}/${params.mobile}`,params);
}
