import axios from "axios";
import config from "@/config/config";
import { getToken, removeAll } from "@/utils/auth";

import { ElNotification } from "element-plus";
import qs from "qs";

// 创建 axios 实例
const request = axios.create({
  // API 请求的默认前缀
  baseURL: config.BASE_API_URL,

  // 请求超时时间
  timeout: 20000,
});

/**
 * 异常拦截处理器
 *
 * @param {*} error
 */
const errorHandler = (error) => {
  console.log(error);
  // 判断是否是响应错误信息
  if (error.response) {
    if (error.response.status === 401) {
      if (error.config?.skipAuthDialog) {
        return Promise.reject(error);
      }
      removeAll();
      location.reload();
    } else if (error.response.status === 403) {
      ElNotification({
        message: error.response.data?.message || "抱歉，您没有访问权限",
        position: "top-right",
        type: "error",
      });
    } else if (error.response.status === 400 || error.response.status === 429 || error.response.status >= 500) {
      ElNotification({
        message: error.response.data?.message || "系统异常，请稍后重试",
        position: "top-right",
        type: "error",
      });
    }
  }

  return Promise.reject(error);
};

// 请求拦截器
request.interceptors.request.use((config) => {
  const token = getToken();

  if (token) {
    config.headers["accessToken"] = `${token}`;
  }
  return config;
}, errorHandler);

// 响应拦截器
request.interceptors.response.use((response) => {
  return response.data;
}, errorHandler);

/**
 * GET 请求
 *
 * @param {String} url
 * @param {Object} data
 * @param {Object} options
 * @returns {Promise<any>}
 */
export const get = (url, data = {}, options = {}) => {
  return request({
    url,
    params: data,
    method: "get",
    ...options,
  });
};

/**
 * POST 请求
 *
 * @param {String} url
 * @param {Object} data
 * @param {Object} options
 * @returns {Promise<any>}
 */
export const post = (url, data = {}, options = {}) => {
  return request({
    url,
    method: "post",
    data: qs.stringify(data),
    ...options,
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
  });
};

/**
 * del 请求
 *
 * @param {String} url
 * @param {Object} data
 * @param {Object} options
 * @returns {Promise<any>}
 */
export const del = (url, data = {}, options = {}) => {
  return request({
    url,
    method: "delete",
    data: data,
    ...options,
  });
};

/**
 * 上传文件 POST 请求
 *
 * @param {String} url
 * @param {Object} data
 * @param {Object} options
 * @returns {Promise<any>}
 */
export const upload = (url, data = {}, options = {}) => {
  // 默认沿用买家上传地址；客服图片显式选择 IM 服务，不将文件发往通用上传入口。
  const { apiBase = config.BASE_BUYER, ...requestOptions } = options;
  return request({
    url: apiBase + url,
    method: "post",
    data: data,
    ...requestOptions,
  });
};
