<!--
  死信队列单条消息详情抽屉组件。
  @author Bulbasaur
  @since 2026-12-08
-->
<template>
  <el-drawer
    :model-value="visible"
    title="死信消息详情"
    size="min(620px, 92vw)"
    append-to-body
    destroy-on-close
    @update:model-value="emit('update:visible', $event)"
  >
    <template v-if="record">
      <el-descriptions :column="2" border size="small">
        <el-descriptions-item label="消息 ID" :span="2">
          <code class="mono-text" translate="no">{{ record.messageId || "（空 / 损坏记录）" }}</code>
        </el-descriptions-item>
        <el-descriptions-item label="业务主题">
          <span>{{ getTopicLabel(record.topic) }}</span>
          <code v-if="record.topic" class="mono-sub" translate="no">（{{ record.topic }}）</code>
        </el-descriptions-item>
        <el-descriptions-item label="事件标签">
          <code class="mono-text" translate="no">{{ record.tag || "-" }}</code>
        </el-descriptions-item>
        <el-descriptions-item label="自动重试次数">
          <span class="mgmt-tabular">{{ record.retryCount ?? 0 }}</span>
        </el-descriptions-item>
        <el-descriptions-item label="人工重放次数">
          <span class="mgmt-tabular">{{ record.replayCount ?? 0 }}</span>
        </el-descriptions-item>
        <el-descriptions-item label="进入死信时间">
          <span class="mgmt-tabular">{{ formatTimestampMs(record.failedAt) }}</span>
        </el-descriptions-item>
        <el-descriptions-item label="记录格式">
          <el-tag :type="record.rawValid ? 'success' : 'danger'" size="small">
            {{ record.rawValid ? "合法 JSON" : "格式损坏" }}
          </el-tag>
        </el-descriptions-item>
      </el-descriptions>

      <el-alert
        v-if="record.lastError"
        :title="record.lastError"
        type="error"
        :closable="false"
        show-icon
        style="margin-top: 16px"
      />

      <div class="code-section">
        <div class="section-header">
          <span class="section-title">业务负载预览（最多截取前 2000 字符）</span>
          <el-button
            link
            type="primary"
            size="small"
            :disabled="!prettyBody"
            @click="copyPayload"
          >
            复制内容
          </el-button>
        </div>
        <pre class="code-block" translate="no">{{ prettyBody || "（空）" }}</pre>
      </div>
    </template>

    <template #footer>
      <div class="drawer-footer">
        <el-button @click="emit('update:visible', false)">关闭</el-button>
        <el-button
          v-if="record && record.messageId"
          type="danger"
          plain
          :loading="deleting"
          @click="emit('delete', record)"
        >
          删除死信
        </el-button>
        <el-button
          v-if="record && record.messageId && record.rawValid"
          type="primary"
          :loading="replaying"
          @click="emit('replay', record)"
        >
          重放回业务队列
        </el-button>
      </div>
    </template>
  </el-drawer>
</template>

<script setup>
import { computed } from "vue";
import { ElMessage } from "element-plus";
import {
  formatPayloadPreview,
  formatTimestampMs,
  getTopicLabel,
} from "../helpers/mqHelper.mjs";

const props = defineProps({
  visible: { type: Boolean, default: false },
  record: { type: Object, default: null },
  replaying: { type: Boolean, default: false },
  deleting: { type: Boolean, default: false },
});

const emit = defineEmits(["update:visible", "replay", "delete"]);

const prettyBody = computed(() => formatPayloadPreview(props.record?.bodyPreview));

/** 复制业务负载预览文本 */
async function copyPayload() {
  if (!prettyBody.value) {
    return;
  }
  try {
    await navigator.clipboard.writeText(prettyBody.value);
    ElMessage.success("业务负载已复制");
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

.mono-sub {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
  color: var(--el-text-color-secondary);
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
  max-height: 320px;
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
