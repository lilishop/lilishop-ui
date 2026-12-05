/**
 * 运营后台与商家端列表/详情通用展示格式化工具
 * 仅用于界面层格式化展示，不改变后端结算与数值计算口径。
 *
 * @author Bulbasaur
 * @since 2026-11-26
 */

/** @type {Record<string, string>} */
const PAYMENT_METHOD_MAP = {
  WECHAT: "微信支付",
  ALIPAY: "支付宝",
  WALLET: "余额支付",
  BANK_TRANSFER: "线下转账",
};

/**
 * 以元展示金额，保留两位小数并添加千分位分隔符。
 *
 * @param {number|string|null|undefined} val 金额数值（元）
 * @returns {string} 格式化后的金额字符串（不含货币符号）
 */
export function formatMoney(val) {
  const num = Number(val || 0);
  if (Number.isNaN(num)) return "0.00";
  return num.toLocaleString("zh-CN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

/**
 * 格式化整数值并添加千分位分隔符（用于经验值、次数等）。
 *
 * @param {number|string|null|undefined} val 整数值
 * @returns {string} 格式化后的字符串；空值返回 "-"
 */
export function formatInteger(val) {
  if (val === null || val === undefined || val === "") return "-";
  const num = Number(val);
  if (Number.isNaN(num)) return String(val);
  return num.toLocaleString("zh-CN");
}

/**
 * 将常见支付方式编码映射为中文展示，未知编码原样保留。
 *
 * @param {string|null|undefined} method 支付方式编码
 * @returns {string} 中文名称或 "-"
 */
export function formatPaymentMethod(method) {
  if (!method) return "-";
  return PAYMENT_METHOD_MAP[method] || method;
}
