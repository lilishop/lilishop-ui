/** 客户分类、统一名单与运营任务接口。@author Bulbasaur @since 2026-11-27 */
import { getRequest, postRequestWithNoForm, deleteRequest } from "@/libs/axios";
const base = "/member/classification";
/** 校验接口业务结果，统一向页面提供可恢复的失败信息。 */
export async function unwrap(promise) {
  try {
    const response = await promise;
    if (!response?.success) throw new Error(response?.message || "操作失败，请重试");
    return response.result;
  } catch (e) {
    const serverMessage = e?.response?.data?.message;
    if (serverMessage) throw new Error(serverMessage);
    throw e instanceof Error ? e : new Error(String(e || "操作失败，请重试"));
  }
}
export const options = () => unwrap(getRequest(`${base}/read/options`));
export const taxonomyPage = (kind, params) => unwrap(getRequest(`${base}/read/taxonomy/${kind}`, params));
export const saveTaxonomy = (kind, data) => unwrap(postRequestWithNoForm(`${base}/maintain/taxonomy/${kind}`, data));
export const deleteTaxonomy = (kind, id) => unwrap(deleteRequest(`${base}/maintain/taxonomy/${kind}/${id}`));
export const segments = (params) => unwrap(getRequest(`${base}/read/segments`, params));
export const segmentRuns = (id) => unwrap(getRequest(`${base}/read/segments/${id}/runs`));
export const saveSegment = (data) => unwrap(postRequestWithNoForm(`${base}/maintain/segments`, data));
export const deleteSegment = (id) => unwrap(deleteRequest(`${base}/maintain/segments/${id}`));
export const preview = (source, params = {}) => {
  const qs = new URLSearchParams({ page: 1, size: 20, ...params }).toString();
  return unwrap(postRequestWithNoForm(`${base}/read/preview?${qs}`, source));
};
export const createSnapshot = (source) => unwrap(postRequestWithNoForm(`${base}/compute/snapshots`, source));
export const snapshot = (id) => unwrap(getRequest(`${base}/read/snapshots/${id}`));
export const refreshSegment = (id) => unwrap(postRequestWithNoForm(`${base}/compute/segments/${id}`, {}));
export const retrySnapshot = (id) => unwrap(postRequestWithNoForm(`${base}/compute/snapshots/${id}/retry`, {}));
export const refreshMetrics = () => unwrap(postRequestWithNoForm(`${base}/compute/metrics`, {}));
export const metrics = () => unwrap(getRequest(`${base}/read/metrics`));
export const tasks = (params) => unwrap(getRequest(`${base}/read/tasks`, params));
export const taskDetails = (id, params) => unwrap(getRequest(`${base}/read/tasks/${id}/details`, params));
export const createTask = (data) => unwrap(postRequestWithNoForm(`${base}/${data.action === "COUPON" ? "grant" : "maintain"}/tasks`, data));
export const retryTask = (task) => unwrap(postRequestWithNoForm(`${base}/${task.action === "COUPON" ? "grant" : "maintain"}/tasks/${task.id}/retry`, {}));
export const memberClassification = (id) => unwrap(getRequest(`${base}/read/members/${id}/classification`));

/** 一期白名单条件元数据，提交时仍由后端独立校验。 */
export const OPEN_UPPER_BOUND = "999999999999";
export const fields = [
  { value: "GROUP", label: "客户分组", group: "客户分类", type: "groups", ops: ["IN", "ALL", "NOT_IN"] },
  { value: "TAG", label: "客户标签", group: "客户分类", type: "tags", ops: ["IN", "ALL", "NOT_IN"] },
  { value: "GRADE", label: "客户等级", group: "基础属性", type: "grades", ops: ["IN", "NOT_IN"] },
  { value: "REGISTER", label: "注册时间", group: "基础属性", type: "date", unit: "天", ops: ["RECENT", "BETWEEN"] },
  { value: "LOGIN", label: "登录时间", group: "基础属性", type: "date", unit: "天", ops: ["RECENT", "BEFORE", "NEVER", "BETWEEN"] },
  { value: "BIRTHDAY", label: "生日月份", group: "基础属性", type: "month", unit: "月", ops: ["CURRENT", "MONTH"] },
  { value: "POINT", label: "可用积分", group: "客户资产", type: "number", unit: "分", ops: ["BETWEEN"] },
  { value: "COUNT", label: "有效购买次数", group: "交易行为", type: "number", unit: "次", ops: ["BETWEEN"], period: true },
  { value: "AMOUNT", label: "净成交金额", group: "交易行为", type: "number", unit: "元", ops: ["BETWEEN"], period: true },
  { value: "PURCHASE", label: "最近有效购买", group: "交易行为", type: "date", unit: "天", ops: ["RECENT", "BEFORE", "NEVER", "BETWEEN"] },
];
export const fieldGroups = ["客户分类", "基础属性", "客户资产", "交易行为"].map(label => ({
  label,
  options: fields.filter(item => item.group === label),
}));
export const operatorLabels = { IN: "包含任一", ALL: "包含全部", NOT_IN: "不包含", BETWEEN: "介于", RECENT: "最近N天", BEFORE: "超过N天", NEVER: "从未发生", CURRENT: "本月", MONTH: "指定月份" };
export const stateLabels = { PENDING: "等待处理", RUNNING: "处理中", SUCCESS: "已完成", FAILED: "失败", PARTIAL: "部分失败", SKIPPED: "已跳过" };
export const actionLabels = { GROUP_ADD: "加入分组", GROUP_REMOVE: "移出分组", TAG_ADD: "添加标签", TAG_REMOVE: "移除标签", COUPON: "发放优惠券" };

/** 格式化后台返回的日期时间，兼容 ISO-8601（带 T 及毫秒）与标准空格格式。 */
export function formatDateTime(value, fallback = "—") {
  if (value === null || value === undefined || value === "") return fallback;
  const text = String(value).trim();
  const match = text.match(/^(\d{4}-\d{2}-\d{2})[T ](\d{2}:\d{2})(?::(\d{2}))?/);
  if (!match) return text;
  return `${match[1]} ${match[2]}:${match[3] || "00"}`;
}

/** 将单条条件格式化为自然语言短句。 */
export function describeCondition(condition, choices = {}) {
  const field = fields.find(item => item.value === condition.field);
  const values = (condition.values || []).map(value => {
    const candidates = choices[field?.type] || [];
    return candidates.find(item => String(item.id) === String(value))?.name || String(value);
  });
  const period = field?.period ? (condition.period ? `近${condition.period}天` : "累计") : "";
  const unit = field?.unit || "";
  let detail;
  if (condition.operator === "BETWEEN" && field?.type === "number") {
    const lo = values[0] ?? "0";
    const hi = values[1] ?? "";
    if (hi && Number(hi) >= Number(OPEN_UPPER_BOUND)) detail = `≥ ${lo}${unit}`;
    else if (lo === hi) detail = `= ${lo}${unit}`;
    else detail = `${lo} ~ ${hi}${unit}`;
  } else if (condition.operator === "BETWEEN") detail = `${values[0]} 至 ${values[1]}`;
  else if (["RECENT", "BEFORE"].includes(condition.operator)) detail = `${condition.operator === "RECENT" ? "最近" : "超过"} ${values[0]} 天`;
  else if (condition.operator === "CURRENT") detail = "本月";
  else if (condition.operator === "MONTH") detail = `${values[0]} 月`;
  else if (condition.operator === "NEVER") detail = "从未发生";
  else detail = `${operatorLabels[condition.operator] || condition.operator} ${values.join("、")}`;
  return `${period}${field?.label || condition.field} ${detail}`;
}

/** 返回结构化的逻辑关系与逐条规则短句，用于列表胶囊展示。 */
export function describeRuleItems(rule, choices = {}) {
  const match = rule?.match === "OR" ? "OR" : "AND";
  return {
    match,
    matchShort: match === "OR" ? "或" : "且",
    matchLabel: match === "OR" ? "任一满足" : "全部满足",
    items: (rule?.conditions || []).map(condition => describeCondition(condition, choices)),
  };
}

/** 列表、溢出提示共用完整规则摘要，包含周期、门槛及可读分类名称。 */
export function describeRule(rule, choices = {}) {
  const { matchLabel, items } = describeRuleItems(rule, choices);
  return `${matchLabel}：${items.join("；")}`;
}
