/**
 * 管理端 Redis Stream 异步消息队列运行概览与死信重放运维 API 封装。
 *
 * @author Bulbasaur
 * @since 2026-12-08
 */
import {
  getRequest,
  postRequest,
  postRequestWithNoForm,
  deleteRequest,
} from "@/libs/axios";

/** 相对 axios.baseURL（已含 /manager）的消息队列运维接口根路径 */
const MQ_BASE = "/setting/mq";

/**
 * 获取异步消息队列运行概览（各业务 Stream 长度、Pending 数、延时队列数、死信总数及本地待补偿数）。
 *
 * @returns {Promise<any>} 队列概览响应
 */
export const getMessageQueueOverview = () => {
  return getRequest(`${MQ_BASE}/overview`);
};

/**
 * 分页查询死信队列消息，支持按业务主题精确过滤。
 *
 * @param {object} params 查询参数（pageNumber/pageSize/topic）
 * @returns {Promise<any>} 死信分页响应
 */
export const getDeadLetters = (params) => {
  return getRequest(`${MQ_BASE}/dead-letters`, params);
};

/**
 * 按 messageId 原子重放单条死信消息回原业务 Stream。
 *
 * @param {string} messageId 死信消息唯一标识
 * @returns {Promise<any>} 重放结果响应
 */
export const replayDeadLetterById = (messageId) => {
  return postRequest(`${MQ_BASE}/dead-letters/${encodeURIComponent(messageId)}/replay`);
};

/**
 * 批量重放死信消息（支持按 messageIds 或按 topic，单次上限 100 条）。
 *
 * @param {object} dto DeadLetterBatchReplayDTO 参数
 * @returns {Promise<any>} 批量重放统计结果响应
 */
export const replayDeadLettersBatch = (dto) => {
  return postRequestWithNoForm(`${MQ_BASE}/dead-letters/replay-batch`, dto);
};

/**
 * 按 messageId 原子删除单条已人工处理的死信消息。
 *
 * @param {string} messageId 死信消息唯一标识
 * @returns {Promise<any>} 删除结果响应
 */
export const deleteDeadLetterById = (messageId) => {
  return deleteRequest(`${MQ_BASE}/dead-letters/${encodeURIComponent(messageId)}`);
};

/**
 * 清空全部死信队列消息。
 *
 * @returns {Promise<any>} 清空前的死信条数响应
 */
export const clearAllDeadLetters = () => {
  return deleteRequest(`${MQ_BASE}/dead-letters`);
};

/**
 * 手动触发当前实例发送端待补偿消息的立即补发。
 *
 * @returns {Promise<any>} 本次成功补发条数响应
 */
export const flushPendingCompensations = () => {
  return postRequest(`${MQ_BASE}/compensation/flush`);
};
