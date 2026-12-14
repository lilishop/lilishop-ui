/**
 * 管理端 Webhook 订阅与消息队列运维辅助函数单元测试。
 *
 * @author Bulbasaur
 * @since 2026-12-08
 */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");

const webhookHelperUrl = pathToFileURL(
  path.resolve(__dirname, "../src/views/sys/webhook/helpers/webhookHelper.mjs")
).href;
const mqHelperUrl = pathToFileURL(
  path.resolve(__dirname, "../src/views/sys/message-queue/helpers/mqHelper.mjs")
).href;

test("webhookHelper: 解析与序列化订阅事件支持通配符 * 与去重逗号列表", async () => {
  const { parseSubscribedEvents, serializeSubscribedEvents } = await import(webhookHelperUrl);

  const all = parseSubscribedEvents("*", ["order.paid", "order.shipped"]);
  assert.equal(all.subscribeAll, true);
  assert.deepEqual(all.eventCodes, ["order.paid", "order.shipped"]);
  assert.equal(serializeSubscribedEvents(true, ["order.paid"]), "*");

  const subset = parseSubscribedEvents("order.paid, order.shipped , order.paid");
  assert.equal(subset.subscribeAll, false);
  assert.deepEqual(subset.eventCodes, ["order.paid", "order.shipped"]);
  assert.equal(
    serializeSubscribedEvents(false, ["order.paid", " ", "order.shipped", "order.paid"]),
    "order.paid,order.shipped"
  );
});

test("webhookHelper: 规范化提交体时留空密钥不传 secret 字段，避免触发 @Size(min=16) 校验失败", async () => {
  const { normalizeEndpointPayload, generateWebhookSecret } = await import(webhookHelperUrl);

  const editNoSecret = normalizeEndpointPayload({
    name: "  ERP系统 ",
    url: " https://erp.example.com/hook ",
    secret: "   ",
    subscribeAll: true,
    eventCodes: [],
    enabled: true,
    timeoutMs: 8000,
    maxRetries: 4,
    remark: " 同步订单 ",
  });
  assert.equal(editNoSecret.name, "ERP系统");
  assert.equal(editNoSecret.url, "https://erp.example.com/hook");
  assert.equal(editNoSecret.subscribedEvents, "*");
  assert.equal(Object.prototype.hasOwnProperty.call(editNoSecret, "secret"), false);

  const generated = generateWebhookSecret(32);
  assert.equal(generated.length, 32);
  assert.match(generated, /^[A-Za-z0-9]{32}$/);

  const createWithSecret = normalizeEndpointPayload({
    name: "WMS",
    url: "https://wms.example.com/hook",
    secret: generated,
    subscribeAll: false,
    eventCodes: ["order.paid"],
    enabled: false,
    timeoutMs: 5000,
    maxRetries: 0,
    remark: "",
  });
  assert.equal(createWithSecret.secret, generated);
  assert.equal(createWithSecret.maxRetries, 0);
  assert.equal(createWithSecret.enabled, false);
});

test("mqHelper: 提取可重放死信 ID 自动过滤损坏记录、去重并限制最多 100 条", async () => {
  const { extractReplayableIds, formatBatchReplaySummary, formatTimestampMs, getTopicLabel } =
    await import(mqHelperUrl);

  const rows = [
    { messageId: "id-1", rawValid: true },
    { messageId: "id-1", rawValid: true },
    { messageId: "id-bad", rawValid: false },
    { messageId: "   ", rawValid: true },
    { messageId: "id-2", rawValid: true },
  ];
  assert.deepEqual(extractReplayableIds(rows), ["id-1", "id-2"]);

  const many = Array.from({ length: 120 }, (_, i) => ({
    messageId: `msg-${i}`,
    rawValid: true,
  }));
  assert.equal(extractReplayableIds(many).length, 100);

  assert.equal(
    formatBatchReplaySummary({ requested: 5, replayed: 3, notFound: 1, invalid: 1 }),
    "请求 5 条，成功重放 3 条，未命中 1 条，格式异常跳过 1 条"
  );
  assert.equal(getTopicLabel("lili_order_topic"), "订单事件");
  assert.equal(getTopicLabel("lili_stock_flow_topic"), "库存流水事件");
  assert.equal(getTopicLabel("custom_topic"), "custom_topic");
  assert.equal(formatTimestampMs(null), "-");
  assert.match(formatTimestampMs(1700000000000), /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/);
});

test("ops API 封装契约: 使用相对 /setting/* 路径避免反向代理双前缀，且 ping/replay 覆盖 30s 端点超时", () => {
  const webhookApi = fs.readFileSync(
    path.resolve(__dirname, "../src/api/webhook.js"),
    "utf8"
  );
  const mqApi = fs.readFileSync(
    path.resolve(__dirname, "../src/api/messageQueue.js"),
    "utf8"
  );

  assert.match(webhookApi, /WEBHOOK_BASE\s*=\s*["']\/setting\/webhook["']/);
  assert.doesNotMatch(webhookApi, /\/manager\/setting\/webhook/);
  assert.match(webhookApi, /WEBHOOK_DELIVERY_TIMEOUT_MS\s*=\s*35000/);

  assert.match(mqApi, /MQ_BASE\s*=\s*["']\/setting\/mq["']/);
  assert.doesNotMatch(mqApi, /\/manager\/setting\/mq/);
});
