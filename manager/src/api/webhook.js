/**
 * 管理端 Outbound Webhook 开放事件订阅与投递日志 API 封装。
 *
 * @author Bulbasaur
 * @since 2026-12-08
 */
import {
  getRequest,
  postRequest,
  postRequestWithNoForm,
  putRequestWithNoForm,
  deleteRequest,
} from "@/libs/axios";

/** 相对 axios.baseURL（已含 /manager）的 Webhook 管理接口根路径 */
const WEBHOOK_BASE = "/setting/webhook";

/** 连通性测试与手动重放超时时间（覆盖端点最大 30s 超时配置） */
const WEBHOOK_DELIVERY_TIMEOUT_MS = 35000;

/**
 * 查询系统支持的全部标准 Webhook 事件类型字典。
 *
 * @returns {Promise<any>} 事件类型列表响应
 */
export const getWebhookEvents = () => {
  return getRequest(`${WEBHOOK_BASE}/events`);
};

/**
 * 查询全部 Webhook 订阅端点（签名密钥脱敏展示）。
 *
 * @returns {Promise<any>} 订阅端点列表响应
 */
export const getWebhookEndpoints = () => {
  return getRequest(`${WEBHOOK_BASE}/endpoints`);
};

/**
 * 新增 Webhook 订阅端点。
 *
 * @param {object} payload WebhookEndpointSaveDTO 参数
 * @returns {Promise<any>} 创建结果响应
 */
export const createWebhookEndpoint = (payload) => {
  return postRequestWithNoForm(`${WEBHOOK_BASE}/endpoints`, payload);
};

/**
 * 更新指定 Webhook 订阅端点。
 *
 * @param {string} id 端点 ID
 * @param {object} payload WebhookEndpointSaveDTO 参数
 * @returns {Promise<any>} 更新结果响应
 */
export const updateWebhookEndpoint = (id, payload) => {
  return putRequestWithNoForm(`${WEBHOOK_BASE}/endpoints/${encodeURIComponent(id)}`, payload);
};

/**
 * 删除指定 Webhook 订阅端点。
 *
 * @param {string} id 端点 ID
 * @returns {Promise<any>} 删除结果响应
 */
export const deleteWebhookEndpoint = (id) => {
  return deleteRequest(`${WEBHOOK_BASE}/endpoints/${encodeURIComponent(id)}`);
};

/**
 * 向指定订阅端点发送一次连通性测试（webhook.ping）。
 *
 * @param {string} id 端点 ID
 * @returns {Promise<any>} 测试投递结果响应
 */
export const pingWebhookEndpoint = (id) => {
  return postRequest(
    `${WEBHOOK_BASE}/endpoints/${encodeURIComponent(id)}/ping`,
    undefined,
    undefined,
    WEBHOOK_DELIVERY_TIMEOUT_MS
  );
};

/**
 * 分页查询 Webhook 投递记录与死信列表。
 *
 * @param {object} params 筛选与分页参数（endpointId/eventType/status/businessKey/pageNumber/pageSize）
 * @returns {Promise<any>} 投递记录分页响应
 */
export const getWebhookDeliveries = (params) => {
  return getRequest(`${WEBHOOK_BASE}/deliveries`, params);
};

/**
 * 手动重放指定历史失败或死信投递记录。
 *
 * @param {string} id 投递记录 ID
 * @returns {Promise<any>} 重放结果响应
 */
export const replayWebhookDelivery = (id) => {
  return postRequest(
    `${WEBHOOK_BASE}/deliveries/${encodeURIComponent(id)}/replay`,
    undefined,
    undefined,
    WEBHOOK_DELIVERY_TIMEOUT_MS
  );
};
