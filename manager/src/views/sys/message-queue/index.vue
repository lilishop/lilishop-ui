<!--
  平台运营端 Redis Stream 异步消息队列监控与死信重放运维页面。
  @author Bulbasaur
  @since 2026-12-08
-->
<template>
  <div class="mq-ops-page">
    <!-- 上半区：队列运行概览 -->
    <el-card shadow="never" class="section-card">
      <div class="section-top-bar">
        <div class="section-heading">
          <span class="heading-title">异步消息队列运行概览</span>
          <span class="heading-sub">基于 Redis Stream + ZSet 延时队列，实时监控积压与发送端补偿状态</span>
        </div>
        <div class="section-actions">
          <el-button
            v-if="overview.pendingCompensationCount > 0"
            type="warning"
            plain
            :loading="flushing"
            @click="handleFlushCompensation"
          >
            立即补发待补偿消息（{{ overview.pendingCompensationCount }}）
          </el-button>
          <el-button :icon="Refresh" :loading="loadingOverview" @click="refreshAll">
            刷新状态
          </el-button>
        </div>
      </div>

      <div class="kpi-grid" aria-live="polite">
        <div class="kpi-card" :class="{ 'is-danger': overview.deadLetterCount > 0 }">
          <div class="kpi-label">死信积压（lili:mq:failed）</div>
          <div class="kpi-value mgmt-tabular">{{ overview.deadLetterCount }}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">延时待触发（lili:mq:delayed）</div>
          <div class="kpi-value mgmt-tabular">{{ overview.delayedCount }}</div>
        </div>
        <div class="kpi-card" :class="{ 'is-warning': overview.pendingCompensationCount > 0 }">
          <div class="kpi-label">本实例待补偿发送</div>
          <div class="kpi-value mgmt-tabular">{{ overview.pendingCompensationCount }}</div>
        </div>
        <div class="kpi-card" :class="{ 'is-danger': overview.droppedCompensationCount > 0 }">
          <div class="kpi-label">补偿队列超限丢弃累计</div>
          <div class="kpi-value mgmt-tabular">{{ overview.droppedCompensationCount }}</div>
        </div>
      </div>

      <el-table
        v-loading="loadingOverview"
        :data="overview.streams"
        border
        stripe
        size="small"
        empty-text="暂无业务队列数据"
        style="width: 100%; margin-top: 14px"
      >
        <el-table-column label="业务主题" min-width="200">
          <template #default="{ row }">
            <span class="topic-name">{{ getTopicLabel(row.topic) }}</span>
            <code class="mono-sub" translate="no"> {{ row.topic }}</code>
          </template>
        </el-table-column>

        <el-table-column label="Redis Stream Key" min-width="220" show-overflow-tooltip>
          <template #default="{ row }">
            <code class="mono-inline" translate="no">{{ row.streamKey }}</code>
          </template>
        </el-table-column>

        <el-table-column label="Stream 保留长度 (XLEN)" width="180" align="right">
          <template #default="{ row }">
            <span class="mgmt-tabular">{{ row.length }}</span>
          </template>
        </el-table-column>

        <el-table-column label="未确认 Pending 数" width="160" align="right">
          <template #default="{ row }">
            <el-tag v-if="row.pendingCount > 0" type="warning" size="small" class="mgmt-tabular">
              {{ row.pendingCount }}
            </el-tag>
            <span v-else class="mgmt-tabular text-muted">0</span>
          </template>
        </el-table-column>

        <el-table-column label="操作" width="120" align="center">
          <template #default="{ row }">
            <el-button link type="primary" size="small" @click="filterDeadLettersByTopic(row.topic)">
              筛选死信
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 下半区：死信队列排查与重放 -->
    <el-card shadow="never" class="section-card">
      <div class="section-top-bar">
        <div class="section-heading">
          <span class="heading-title">死信队列明细与原子重放</span>
          <span class="heading-sub">
            共 <b class="mgmt-tabular">{{ deadLetterTotal }}</b> 条死信记录（按最新进入死信倒序）
          </span>
        </div>
        <div class="section-actions">
          <el-select
            v-model="query.topic"
            placeholder="按业务主题筛选"
            clearable
            filterable
            allow-create
            default-first-option
            style="width: 240px"
            @change="handleTopicFilterChange"
          >
            <el-option
              v-for="item in topicFilterOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>

          <el-button
            type="primary"
            plain
            :disabled="selectedReplayableIds.length === 0"
            :loading="batchReplaying"
            @click="handleBatchReplaySelected"
          >
            批量重放已选（{{ selectedReplayableIds.length }}）
          </el-button>

          <el-button
            v-if="query.topic"
            type="warning"
            plain
            :disabled="deadLetterTotal === 0"
            :loading="batchReplaying"
            @click="handleBatchReplayByTopic"
          >
            按当前主题重放
          </el-button>

          <el-button
            type="danger"
            plain
            :disabled="overview.deadLetterCount === 0 && deadLetterTotal === 0"
            :loading="clearing"
            @click="handleClearAll"
          >
            清空全部死信
          </el-button>
        </div>
      </div>

      <el-table
        ref="deadLetterTableRef"
        v-loading="loadingDeadLetters"
        :data="deadLetters"
        border
        stripe
        empty-text="当前无死信消息"
        style="width: 100%; margin-top: 12px"
        @selection-change="handleSelectionChange"
      >
        <el-table-column
          type="selection"
          width="46"
          align="center"
          :selectable="isRowSelectable"
        />

        <el-table-column label="消息 ID" min-width="210" show-overflow-tooltip>
          <template #default="{ row }">
            <code class="mono-inline" translate="no">{{ row.messageId || "（格式损坏）" }}</code>
          </template>
        </el-table-column>

        <el-table-column label="业务主题 / Tag" min-width="190">
          <template #default="{ row }">
            <div class="topic-cell">
              <span>{{ getTopicLabel(row.topic) }}</span>
              <code class="mono-sub" translate="no">
                {{ row.topic || "-" }} / {{ row.tag || "-" }}
              </code>
            </div>
          </template>
        </el-table-column>

        <el-table-column label="重试 / 重放" width="116" align="center">
          <template #default="{ row }">
            <span class="mgmt-tabular">{{ row.retryCount ?? 0 }} / {{ row.replayCount ?? 0 }}</span>
          </template>
        </el-table-column>

        <el-table-column label="进入死信时间" width="168" align="center">
          <template #default="{ row }">
            <span class="mgmt-tabular">{{ formatTimestampMs(row.failedAt) }}</span>
          </template>
        </el-table-column>

        <el-table-column prop="lastError" label="最近失败原因" min-width="220" show-overflow-tooltip>
          <template #default="{ row }">
            <span :class="{ 'text-danger': Boolean(row.lastError) }">
              {{ row.lastError || "-" }}
            </span>
          </template>
        </el-table-column>

        <el-table-column label="操作" width="196" align="center" fixed="right">
          <template #default="{ row }">
            <div class="mgmt-row-actions">
              <el-button
                link
                type="primary"
                size="small"
                class="mgmt-action-link"
                @click="openDetail(row)"
              >
                详情
              </el-button>
              <template v-if="row.messageId && row.rawValid">
                <span class="mgmt-op-split" aria-hidden="true">|</span>
                <el-button
                  link
                  type="warning"
                  size="small"
                  class="mgmt-action-link"
                  :loading="replayingId === row.messageId"
                  @click="handleReplaySingle(row)"
                >
                  重放
                </el-button>
              </template>
              <template v-if="row.messageId">
                <span class="mgmt-op-split" aria-hidden="true">|</span>
                <el-button
                  link
                  type="danger"
                  size="small"
                  class="mgmt-action-link"
                  :loading="deletingId === row.messageId"
                  @click="handleDeleteSingle(row)"
                >
                  删除
                </el-button>
              </template>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination-bar">
        <el-pagination
          v-model:current-page="query.pageNumber"
          v-model:page-size="query.pageSize"
          :page-sizes="[10, 20, 50, 100]"
          :total="deadLetterTotal"
          layout="total, sizes, prev, pager, next"
          @size-change="fetchDeadLetters"
          @current-change="fetchDeadLetters"
        />
      </div>
    </el-card>

    <DeadLetterDetailDrawer
      v-model:visible="drawerVisible"
      :record="selectedRecord"
      :replaying="Boolean(selectedRecord && replayingId === selectedRecord.messageId)"
      :deleting="Boolean(selectedRecord && deletingId === selectedRecord.messageId)"
      @replay="handleReplaySingle"
      @delete="handleDeleteSingle"
    />
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from "vue";
import { ElMessage, ElMessageBox } from "element-plus";
import { Refresh } from "@element-plus/icons-vue";
import {
  clearAllDeadLetters,
  deleteDeadLetterById,
  flushPendingCompensations,
  getDeadLetters,
  getMessageQueueOverview,
  replayDeadLetterById,
  replayDeadLettersBatch,
} from "@/api/messageQueue";
import DeadLetterDetailDrawer from "./components/DeadLetterDetailDrawer.vue";
import {
  extractReplayableIds,
  formatBatchReplaySummary,
  formatTimestampMs,
  getTopicLabel,
} from "./helpers/mqHelper.mjs";

const loadingOverview = ref(false);
const loadingDeadLetters = ref(false);
const flushing = ref(false);
const batchReplaying = ref(false);
const clearing = ref(false);
const replayingId = ref("");
const deletingId = ref("");
let deadLetterRequestSeq = 0;

const deadLetterTableRef = ref(null);
const selectedRows = ref([]);
const drawerVisible = ref(false);
const selectedRecord = ref(null);

const overview = reactive({
  streams: [],
  delayedCount: 0,
  deadLetterCount: 0,
  pendingCompensationCount: 0,
  droppedCompensationCount: 0,
});

const deadLetters = ref([]);
const deadLetterTotal = ref(0);

const query = reactive({
  pageNumber: 1,
  pageSize: 20,
  topic: "",
});

const topicFilterOptions = computed(() =>
  (overview.streams || []).map((item) => ({
    value: item.topic,
    label: `${getTopicLabel(item.topic)} (${item.topic})`,
  }))
);

const selectedReplayableIds = computed(() => extractReplayableIds(selectedRows.value, 100));

/** 仅允许勾选含有效 messageId 且结构合法的死信行 */
function isRowSelectable(row) {
  return Boolean(row && row.messageId && row.rawValid !== false);
}

/** 表格勾选变化回调 */
function handleSelectionChange(rows) {
  selectedRows.value = rows || [];
}

/** 加载队列运行概览 */
async function fetchOverview() {
  loadingOverview.value = true;
  try {
    const res = await getMessageQueueOverview();
    if (res && res.success && res.result) {
      overview.streams = Array.isArray(res.result.streams) ? res.result.streams : [];
      overview.delayedCount = Number(res.result.delayedCount) || 0;
      overview.deadLetterCount = Number(res.result.deadLetterCount) || 0;
      overview.pendingCompensationCount = Number(res.result.pendingCompensationCount) || 0;
      overview.droppedCompensationCount = Number(res.result.droppedCompensationCount) || 0;
    }
  } catch {
    // 拦截器已统一提示异常
  } finally {
    loadingOverview.value = false;
  }
}

/** 分页加载死信消息列表（带竞态序号保护与尾页空数据自动回退） */
async function fetchDeadLetters() {
  const reqSeq = ++deadLetterRequestSeq;
  loadingDeadLetters.value = true;
  try {
    const params = {
      pageNumber: query.pageNumber,
      pageSize: query.pageSize,
    };
    if (query.topic && String(query.topic).trim()) {
      params.topic = String(query.topic).trim();
    }
    const res = await getDeadLetters(params);
    if (reqSeq !== deadLetterRequestSeq) {
      return;
    }
    if (res && res.success && res.result) {
      const records = Array.isArray(res.result.records) ? res.result.records : [];
      const total = Number(res.result.total) || 0;
      if (query.pageNumber > 1 && records.length === 0 && total > 0) {
        query.pageNumber = Math.max(1, Math.ceil(total / query.pageSize));
        await fetchDeadLetters();
        return;
      }
      deadLetters.value = records;
      deadLetterTotal.value = total;
      selectedRows.value = [];
    }
  } catch {
    // 拦截器已统一提示异常
  } finally {
    if (reqSeq === deadLetterRequestSeq) {
      loadingDeadLetters.value = false;
    }
  }
}

/** 同时刷新概览与死信分页 */
async function refreshAll() {
  await Promise.all([fetchOverview(), fetchDeadLetters()]);
}

/** 从上方 Stream 列表快捷筛选指定主题死信 */
function filterDeadLettersByTopic(topic) {
  query.topic = topic;
  query.pageNumber = 1;
  fetchDeadLetters();
}

/** 主题筛选变化 */
function handleTopicFilterChange() {
  query.topic = String(query.topic || "").trim();
  query.pageNumber = 1;
  fetchDeadLetters();
}

/** 打开单条死信详情抽屉 */
function openDetail(row) {
  selectedRecord.value = row;
  drawerVisible.value = true;
}

/** 手动触发当前实例发送端待补偿消息补发 */
async function handleFlushCompensation() {
  if (flushing.value) return;
  flushing.value = true;
  try {
    const res = await flushPendingCompensations();
    if (res && res.success) {
      ElMessage.success(`已触发本地补偿队列刷盘，本次成功补发 ${Number(res.result) || 0} 条`);
      await fetchOverview();
    }
  } catch {
    // 拦截器已统一提示异常
  } finally {
    flushing.value = false;
  }
}

/** 单条死信原子重放 */
async function handleReplaySingle(row) {
  if (!row || !row.messageId || replayingId.value) return;
  try {
    await ElMessageBox.confirm(
      `确认将死信消息 ${row.messageId} 原子重放回原业务队列（${row.topic}）？`,
      "重放确认",
      { type: "warning", confirmButtonText: "确认重放", cancelButtonText: "取消" }
    );
  } catch {
    return;
  }
  replayingId.value = row.messageId;
  try {
    const res = await replayDeadLetterById(row.messageId);
    if (res && res.success) {
      if (res.result) {
        ElMessage.success("死信已原子重放回原业务队列");
        if (selectedRecord.value && selectedRecord.value.messageId === row.messageId) {
          drawerVisible.value = false;
        }
      } else {
        ElMessage.warning("未命中该死信消息（可能已被消费、重放或删除）");
      }
      await refreshAll();
    }
  } catch {
    // 拦截器已统一提示异常
  } finally {
    replayingId.value = "";
  }
}

/** 批量重放已选死信消息 */
async function handleBatchReplaySelected() {
  const ids = selectedReplayableIds.value;
  if (ids.length === 0 || batchReplaying.value) return;
  try {
    await ElMessageBox.confirm(
      `确认批量重放已选中的 ${ids.length} 条死信消息回各自原业务队列？`,
      "批量重放确认",
      { type: "warning", confirmButtonText: "确认重放", cancelButtonText: "取消" }
    );
  } catch {
    return;
  }
  batchReplaying.value = true;
  try {
    const res = await replayDeadLettersBatch({ messageIds: ids });
    if (res && res.success) {
      ElMessage.success(formatBatchReplaySummary(res.result));
      deadLetterTableRef.value?.clearSelection();
      await refreshAll();
    }
  } catch {
    // 拦截器已统一提示异常
  } finally {
    batchReplaying.value = false;
  }
}

/** 按当前筛选主题批量重放（单次最多 50 条） */
async function handleBatchReplayByTopic() {
  const topic = String(query.topic || "").trim();
  if (!topic || deadLetterTotal.value === 0 || batchReplaying.value) return;
  try {
    await ElMessageBox.confirm(
      `确认按业务主题「${getTopicLabel(topic)}（${topic}）」批量重放最多 50 条死信消息？`,
      "按主题批量重放",
      { type: "warning", confirmButtonText: "确认重放", cancelButtonText: "取消" }
    );
  } catch {
    return;
  }
  batchReplaying.value = true;
  try {
    const res = await replayDeadLettersBatch({ topic, limit: 50 });
    if (res && res.success) {
      ElMessage.success(formatBatchReplaySummary(res.result));
      await refreshAll();
    }
  } catch {
    // 拦截器已统一提示异常
  } finally {
    batchReplaying.value = false;
  }
}

/** 单条死信原子删除 */
async function handleDeleteSingle(row) {
  if (!row || !row.messageId || deletingId.value) return;
  try {
    await ElMessageBox.confirm(
      `确认永久删除死信消息 ${row.messageId}？删除后无法恢复，请确保已人工确认无需处理。`,
      "删除死信确认",
      { type: "warning", confirmButtonText: "确认删除", cancelButtonText: "取消" }
    );
  } catch {
    return;
  }
  deletingId.value = row.messageId;
  try {
    const res = await deleteDeadLetterById(row.messageId);
    if (res && res.success) {
      if (res.result) {
        ElMessage.success("死信消息已删除");
        if (selectedRecord.value && selectedRecord.value.messageId === row.messageId) {
          drawerVisible.value = false;
        }
      } else {
        ElMessage.warning("未命中该死信消息（可能已被删除）");
      }
      await refreshAll();
    }
  } catch {
    // 拦截器已统一提示异常
  } finally {
    deletingId.value = "";
  }
}

/** 清空全部死信队列（高危二次确认） */
async function handleClearAll() {
  if (clearing.value) return;
  try {
    await ElMessageBox.confirm(
      "高危操作：确认清空全部死信队列（lili:mq:failed）？清空后所有积压死信将永久丢失且无法恢复。",
      "清空全部死信确认",
      {
        type: "error",
        confirmButtonText: "确认清空",
        cancelButtonText: "取消",
      }
    );
  } catch {
    return;
  }
  clearing.value = true;
  try {
    const res = await clearAllDeadLetters();
    if (res && res.success) {
      ElMessage.success(`已清空死信队列，共清理 ${Number(res.result) || 0} 条`);
      drawerVisible.value = false;
      query.pageNumber = 1;
      await refreshAll();
    }
  } catch {
    // 拦截器已统一提示异常
  } finally {
    clearing.value = false;
  }
}

onMounted(() => {
  refreshAll();
});
</script>

<style lang="scss" scoped>
.mq-ops-page {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.section-card {
  width: 100%;
}

.section-top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}

.section-heading {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 8px 12px;
}

.heading-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--el-text-color-primary);
}

.heading-sub {
  font-size: 12px;
  color: var(--el-text-color-secondary);
}

.section-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.kpi-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
  margin-top: 14px;
}

.kpi-card {
  padding: 12px 16px;
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 6px;
  background: var(--el-fill-color-blank);

  &.is-warning {
    border-color: var(--el-color-warning-light-5);
    background: var(--el-color-warning-light-9);

    .kpi-value {
      color: var(--el-color-warning-dark-2);
    }
  }

  &.is-danger {
    border-color: var(--el-color-danger-light-5);
    background: var(--el-color-danger-light-9);

    .kpi-value {
      color: var(--el-color-danger);
    }
  }
}

.kpi-label {
  font-size: 12px;
  color: var(--el-text-color-secondary);
}

.kpi-value {
  margin-top: 6px;
  font-size: 24px;
  font-weight: 600;
  line-height: 1.2;
  color: var(--el-text-color-primary);
}

.topic-name {
  font-weight: 500;
  color: var(--el-text-color-primary);
}

.topic-cell {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.mono-inline {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
}

.mono-sub {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
  color: var(--el-text-color-secondary);
}

.text-muted {
  color: var(--el-text-color-secondary);
}

.text-danger {
  color: var(--el-color-danger);
}

.pagination-bar {
  display: flex;
  justify-content: flex-end;
  margin-top: 16px;
}

@media (max-width: 960px) {
  .kpi-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
