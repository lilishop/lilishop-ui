/**
 * 消息队列运维与死信重放纯函数辅助模块。
 * 负责业务主题友好名称映射、毫秒时间戳格式化、批量重放 ID 提取与结果摘要拼接。
 *
 * @author Bulbasaur
 * @since 2026-12-08
 */

/** 内置业务 Topic 中文显示映射 */
export const MQ_TOPIC_LABELS = {
  lili_order_topic: "订单事件",
  lili_goods_topic: "商品事件",
  lili_promotion_topic: "促销活动事件",
  lili_member_topic: "会员事件",
  lili_store_topic: "店铺事件",
  lili_notice_topic: "站内通知事件",
  lili_after_sale_topic: "售后事件",
  lili_stock_flow_topic: "库存流水事件",
};

/**
 * 获取业务主题对应的中文名称，未知主题返回原标识。
 *
 * @param {string} topic Redis Stream 业务主题名
 * @returns {string} 可读主题标签
 */
export function getTopicLabel(topic) {
  const key = String(topic || "").trim();
  if (!key) {
    return "未知主题";
  }
  return MQ_TOPIC_LABELS[key] || key;
}

/**
 * 将 Unix 毫秒时间戳格式化为 YYYY-MM-DD HH:mm:ss（本地时区）。
 *
 * @param {number|string|null|undefined} timestampMs 毫秒时间戳
 * @returns {string} 格式化后的日期时间，非法值返回 "-"
 */
export function formatTimestampMs(timestampMs) {
  const num = Number(timestampMs);
  if (!Number.isFinite(num) || num <= 0) {
    return "-";
  }
  const date = new Date(num);
  if (Number.isNaN(date.getTime())) {
    return "-";
  }
  const pad = (n) => String(n).padStart(2, "0");
  return (
    `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ` +
    `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`
  );
}

/**
 * 从选中的死信行中提取合法可重放的 messageId 列表（自动去重并限制最多 100 条）。
 *
 * @param {Array<object>} rows 表格勾选行
 * @param {number} [maxCount=100] 单次最大条数
 * @returns {string[]} 合法的 messageId 列表
 */
export function extractReplayableIds(rows = [], maxCount = 100) {
  const limit = Math.min(100, Math.max(1, Number(maxCount) || 100));
  const ids = [];
  const seen = new Set();
  for (const row of rows || []) {
    if (!row || row.rawValid === false) {
      continue;
    }
    const id = String(row.messageId || "").trim();
    if (!id || seen.has(id)) {
      continue;
    }
    seen.add(id);
    ids.push(id);
    if (ids.length >= limit) {
      break;
    }
  }
  return ids;
}

/**
 * 生成批量重放结果的中文汇总提示文案。
 *
 * @param {object|null|undefined} result DeadLetterReplayResultVO 返回体
 * @returns {string} 汇总文案
 */
export function formatBatchReplaySummary(result) {
  if (!result) {
    return "批量重放已执行";
  }
  const requested = Number(result.requested) || 0;
  const replayed = Number(result.replayed) || 0;
  const notFound = Number(result.notFound) || 0;
  const invalid = Number(result.invalid) || 0;
  const parts = [`请求 ${requested} 条`, `成功重放 ${replayed} 条`];
  if (notFound > 0) {
    parts.push(`未命中 ${notFound} 条`);
  }
  if (invalid > 0) {
    parts.push(`格式异常跳过 ${invalid} 条`);
  }
  return parts.join("，");
}

/**
 * 安全美化死信业务负载预览文本。
 *
 * @param {unknown} raw 原始字符串
 * @returns {string} 格式化后的可读文本
 */
export function formatPayloadPreview(raw) {
  if (raw == null || raw === "") {
    return "";
  }
  const text = String(raw).trim();
  if (!text) {
    return "";
  }
  try {
    return JSON.stringify(JSON.parse(text), null, 2);
  } catch {
    return text;
  }
}
