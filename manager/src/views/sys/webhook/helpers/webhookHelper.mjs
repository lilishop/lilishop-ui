/**
 * Webhook 订阅管理与投递日志纯函数辅助模块。
 * 负责事件通配符解析/序列化、密钥生成、状态展示元数据、JSON 格式化及提交体清洗。
 *
 * @author Bulbasaur
 * @since 2026-12-08
 */

const SECRET_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

/** Webhook 投递状态展示映射 */
export const WEBHOOK_DELIVERY_STATUS_MAP = {
  PENDING: { label: "待投递", type: "info" },
  SUCCESS: { label: "成功", type: "success" },
  RETRYING: { label: "重试中", type: "warning" },
  DEAD: { label: "死信", type: "danger" },
};

/**
 * 将后端逗号分隔或通配符 `*` 的订阅事件字符串解析为表单状态。
 *
 * @param {string} raw 原始订阅事件字符串
 * @param {string[]} [availableCodes=[]] 系统可选事件编码列表
 * @returns {{ subscribeAll: boolean, eventCodes: string[] }} 解析后的全选标志与具体编码列表
 */
export function parseSubscribedEvents(raw, availableCodes = []) {
  const normalized = String(raw || "").trim();
  if (!normalized || normalized === "*") {
    return {
      subscribeAll: normalized === "*",
      eventCodes: normalized === "*" ? [...availableCodes] : [],
    };
  }
  const codes = normalized
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
  if (codes.includes("*")) {
    return { subscribeAll: true, eventCodes: [...availableCodes] };
  }
  return { subscribeAll: false, eventCodes: Array.from(new Set(codes)) };
}

/**
 * 将表单的订阅事件选项序列化为后端要求的逗号分隔字符串或 `*`。
 *
 * @param {boolean} subscribeAll 是否订阅全部事件
 * @param {string[]} eventCodes 已选具体事件编码列表
 * @returns {string} 序列化后的订阅事件字符串
 */
export function serializeSubscribedEvents(subscribeAll, eventCodes = []) {
  if (subscribeAll) {
    return "*";
  }
  return Array.from(
    new Set(
      (eventCodes || [])
        .map((item) => String(item || "").trim())
        .filter(Boolean)
    )
  ).join(",");
}

/**
 * 生成指定长度的高熵随机 Webhook HMAC-SHA256 签名密钥（长度区间 16-128）。
 *
 * @param {number} [length=32] 密钥长度
 * @returns {string} 随机字母数字密钥
 */
export function generateWebhookSecret(length = 32) {
  const targetLen = Math.min(128, Math.max(16, Number(length) || 32));
  const chars = [];
  if (typeof globalThis.crypto !== "undefined" && typeof globalThis.crypto.getRandomValues === "function") {
    const bytes = new Uint8Array(targetLen);
    globalThis.crypto.getRandomValues(bytes);
    for (let i = 0; i < targetLen; i += 1) {
      chars.push(SECRET_ALPHABET[bytes[i] % SECRET_ALPHABET.length]);
    }
    return chars.join("");
  }
  for (let i = 0; i < targetLen; i += 1) {
    chars.push(SECRET_ALPHABET[Math.floor(Math.random() * SECRET_ALPHABET.length)]);
  }
  return chars.join("");
}

/**
 * 获取投递状态的展示标签与 Element Plus Tag 类型。
 *
 * @param {string} status 后端状态码（PENDING/SUCCESS/RETRYING/DEAD）
 * @returns {{ label: string, type: string }} 展示元数据
 */
export function getDeliveryStatusMeta(status) {
  const key = String(status || "").toUpperCase();
  return WEBHOOK_DELIVERY_STATUS_MAP[key] || { label: status || "未知", type: "info" };
}

/**
 * 安全美化 JSON 文本；若非合法 JSON 则原样返回。
 *
 * @param {unknown} raw 原始字符串或对象
 * @returns {string} 格式化后的可读字符串
 */
export function formatJsonPretty(raw) {
  if (raw == null || raw === "") {
    return "";
  }
  if (typeof raw === "object") {
    try {
      return JSON.stringify(raw, null, 2);
    } catch {
      return String(raw);
    }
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

/**
 * 规范化 Webhook 端点新增/编辑提交载荷，留空密钥时省略 secret 字段（新增自动生成，编辑保留原密钥）。
 *
 * @param {object} form 表单数据
 * @returns {object} 符合 WebhookEndpointSaveDTO 约束的请求体
 */
export function normalizeEndpointPayload(form) {
  const payload = {
    name: String(form.name || "").trim(),
    url: String(form.url || "").trim(),
    subscribedEvents: serializeSubscribedEvents(Boolean(form.subscribeAll), form.eventCodes),
    enabled: Boolean(form.enabled),
    timeoutMs: Number(form.timeoutMs) || 5000,
    maxRetries: Number.isFinite(Number(form.maxRetries)) ? Number(form.maxRetries) : 3,
    remark: String(form.remark || "").trim(),
  };
  const secret = String(form.secret || "").trim();
  // 留空时不传 secret 字段（后端 @Size(min=16) 仅放行 null：新增留空自动生成，编辑留空保持原密钥）
  if (secret) {
    payload.secret = secret;
  }
  return payload;
}
