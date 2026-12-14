<!--
  Outbound Webhook 单条投递记录详情抽屉组件。
  @author Bulbasaur
  @since 2026-12-08
-->
<template>
  <el-drawer
    :model-value="visible"
    title="Webhook 投递详情"
    size="min(620px, 92vw)"
    append-to-body
    destroy-on-close
    @update:model-value="emit('update:visible', $event)"
  >
    <template v-if="delivery">
      <el-descriptions :column="2" border size="small">
        <el-descriptions-item label="投递 ID" :span="2">
          <code class="mono-text" translate="no">{{ delivery.id }}</code>
        </el-descriptions-item>
        <el-descriptions-item label="投递状态">
          <el-tag :type="statusMeta.type" size="small">{{ statusMeta.label }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="HTTP 状态码">
          <span class="mgmt-tabular">{{ delivery.lastHttpStatus ?? "-" }}</span>
        </el-descriptions-item>
        <el-descriptions-item label="事件编码">
          <code class="mono-text" translate="no">{{ delivery.eventType }}</code>
        </el-descriptions-item>
        <el-descriptions-item label="业务单号">
          <code class="mono-text" translate="no">{{ delivery.businessKey || "-" }}</code>
        </el-descriptions-item>
        <el-descriptions-item label="尝试 / 重试上限">
          <span class="mgmt-tabular">
            第 {{ delivery.attemptCount ?? 0 }} 次（最多重试 {{ delivery.maxRetries ?? 0 }} 次）
          </span>
        </el-descriptions-item>
        <el-descriptions-item label="下次重试时间">
          <span class="mgmt-tabular">{{ delivery.nextRetryTime || "-" }}</span>
        </el-descriptions-item>
        <el-descriptions-item label="创建时间">
          <span class="mgmt-tabular">{{ delivery.createTime || "-" }}</span>
        </el-descriptions-item>
        <el-descriptions-item label="成功送达时间">
          <span class="mgmt-tabular">{{ delivery.deliveredTime || "-" }}</span>
        </el-descriptions-item>
        <el-descriptions-item label="目标回调 URL" :span="2">
          <code class="mono-text" translate="no">{{ delivery.endpointUrl || "-" }}</code>
        </el-descriptions-item>
      </el-descriptions>

      <el-alert
        v-if="delivery.lastError"
        :title="delivery.lastError"
        type="error"
        :closable="false"
        show-icon
        style="margin-top: 16px"
      />

      <div class="code-section">
        <div class="section-header">
          <span class="section-title">事件载荷快照（Payload）</span>
          <el-button
            link
            type="primary"
            size="small"
            :disabled="!prettyPayload"
            @click="copyText(prettyPayload, 'Payload 已复制')"
          >
            复制 JSON
          </el-button>
        </div>
        <pre class="code-block" translate="no">{{ prettyPayload || "（空）" }}</pre>
      </div>

      <div v-if="delivery.lastResponseBody" class="code-section">
        <div class="section-header">
          <span class="section-title">目标服务响应摘要（最多保留 500 字符）</span>
          <el-button
            link
            type="primary"
            size="small"
            :disabled="!prettyResponse"
            @click="copyText(prettyResponse, '响应摘要已复制')"
          >
            复制响应
          </el-button>
        </div>
        <pre class="code-block" translate="no">{{ prettyResponse }}</pre>
      </div>
    </template>

    <template #footer>
      <div class="drawer-footer">
        <el-button @click="emit('update:visible', false)">关闭</el-button>
        <el-button
          v-if="delivery && canReplay"
          type="primary"
          :loading="replaying"
          @click="emit('replay', delivery)"
        >
          重新投递
        </el-button>
      </div>
    </template>
  </el-drawer>
</template>

<script setup>
import { computed } from "vue";
import { ElMessage } from "element-plus";
import { formatJsonPretty, getDeliveryStatusMeta } from "../helpers/webhookHelper.mjs";

const props = defineProps({
  visible: { type: Boolean, default: false },
  delivery: { type: Object, default: null },
  replaying: { type: Boolean, default: false },
});

const emit = defineEmits(["update:visible", "replay"]);

const statusMeta = computed(() => getDeliveryStatusMeta(props.delivery?.status));
const canReplay = computed(() => props.delivery && props.delivery.status !== "SUCCESS");
const prettyPayload = computed(() => formatJsonPretty(props.delivery?.payload));
const prettyResponse = computed(() => formatJsonPretty(props.delivery?.lastResponseBody));

/** 复制指定文本到剪贴板 */
async function copyText(text, successMsg) {
  if (!text) {
    return;
  }
  try {
    await navigator.clipboard.writeText(text);
    ElMessage.success(successMsg);
  } catch {
    ElMessage.warning("浏览器不支持自动复制，请手动选择复制");
  }
}
</script>

<style lang="scss" scoped>
.mono-text {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  word-break: break-all;
}

.code-section {
  margin-top: 16px;
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 6px;
}

.section-title {
  font-size: 13px;
  font-weight: 600;
  color: var(--el-text-color-primary);
}

.code-block {
  margin: 0;
  padding: 12px;
  max-height: 280px;
  overflow: auto;
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 6px;
  background: var(--el-fill-color-light);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  line-height: 1.55;
  white-space: pre-wrap;
  word-break: break-all;
}

.drawer-footer {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}
</style>
