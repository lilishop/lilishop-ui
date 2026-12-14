<!--
  平台运营端 Outbound Webhook 订阅管理与投递日志运维页面。
  @author Bulbasaur
  @since 2026-12-08
-->
<template>
  <div class="webhook-page">
    <el-card shadow="never">
      <!-- 顶部统计与快捷操作 -->
      <div class="header-bar">
        <div class="stats-info" aria-live="polite">
          <span class="stat-item">订阅端点：<b class="mgmt-tabular">{{ endpoints.length }}</b></span>
          <el-divider direction="vertical" />
          <span class="stat-item text-success">已启用：<b class="mgmt-tabular">{{ enabledCount }}</b></span>
          <el-divider direction="vertical" />
          <span class="stat-item text-muted">已停用：<b class="mgmt-tabular">{{ disabledCount }}</b></span>
        </div>
        <div class="header-actions">
          <el-button :icon="Refresh" :loading="loadingEndpoints || loadingDeliveries" @click="handleRefresh">
            刷新
          </el-button>
          <el-button type="primary" :icon="Plus" @click="openCreateDialog">
            新增订阅端点
          </el-button>
        </div>
      </div>

      <el-tabs v-model="activeTab" class="webhook-tabs" @tab-change="handleTabChange">
        <!-- Tab 1：订阅端点 -->
        <el-tab-pane label="订阅端点" name="endpoints">
          <el-table
            v-loading="loadingEndpoints"
            :data="endpoints"
            border
            stripe
            empty-text="暂无 Webhook 订阅端点，点击右上角「新增订阅端点」配置"
            style="width: 100%"
          >
            <el-table-column prop="name" label="订阅端名称" min-width="150" show-overflow-tooltip />

            <el-table-column label="回调 URL" min-width="240" show-overflow-tooltip>
              <template #default="{ row }">
                <code class="mono-inline" translate="no">{{ row.url }}</code>
              </template>
            </el-table-column>

            <el-table-column label="订阅事件" min-width="200">
              <template #default="{ row }">
                <el-tag v-if="row.subscribedEvents === '*'" size="small" type="primary" effect="plain">
                  全部事件 (*)
                </el-tag>
                <div v-else class="event-tags">
                  <el-tag
                    v-for="code in splitEvents(row.subscribedEvents)"
                    :key="code"
                    size="small"
                    effect="plain"
                  >
                    {{ formatEventLabel(code) }}
                  </el-tag>
                </div>
              </template>
            </el-table-column>

            <el-table-column label="签名密钥" width="140">
              <template #default="{ row }">
                <code class="mono-inline" translate="no">{{ row.maskedSecret || "-" }}</code>
              </template>
            </el-table-column>

            <el-table-column label="超时 / 重试" width="130" align="center">
              <template #default="{ row }">
                <span class="mgmt-tabular">{{ row.timeoutMs }}ms / {{ row.maxRetries }}次</span>
              </template>
            </el-table-column>

            <el-table-column label="状态" width="90" align="center">
              <template #default="{ row }">
                <el-tag :type="row.enabled ? 'success' : 'info'" size="small">
                  {{ row.enabled ? "启用" : "停用" }}
                </el-tag>
              </template>
            </el-table-column>

            <el-table-column prop="createTime" label="创建时间" width="168" align="center">
              <template #default="{ row }">
                <span class="mgmt-tabular">{{ row.createTime || "-" }}</span>
              </template>
            </el-table-column>

            <el-table-column label="操作" width="248" align="center" fixed="right">
              <template #default="{ row }">
                <div class="mgmt-row-actions">
                  <el-button
                    link
                    type="primary"
                    size="small"
                    class="mgmt-action-link"
                    :loading="pingingId === row.id"
                    @click="handlePing(row)"
                  >
                    测试连通
                  </el-button>
                  <span class="mgmt-op-split" aria-hidden="true">|</span>
                  <el-button
                    link
                    type="primary"
                    size="small"
                    class="mgmt-action-link"
                    @click="viewEndpointDeliveries(row)"
                  >
                    日志
                  </el-button>
                  <span class="mgmt-op-split" aria-hidden="true">|</span>
                  <el-button
                    link
                    type="primary"
                    size="small"
                    class="mgmt-action-link"
                    @click="openEditDialog(row)"
                  >
                    编辑
                  </el-button>
                  <span class="mgmt-op-split" aria-hidden="true">|</span>
                  <el-button
                    link
                    type="danger"
                    size="small"
                    class="mgmt-action-link"
                    :loading="deletingId === row.id"
                    @click="handleDelete(row)"
                  >
                    删除
                  </el-button>
                </div>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>

        <!-- Tab 2：投递日志与死信重放 -->
        <el-tab-pane label="投递日志与死信" name="deliveries">
          <div class="search-form-bar">
            <el-form :inline="true" :model="deliveryQuery" class="filter-form">
              <el-form-item label="订阅端点">
                <el-select
                  v-model="deliveryQuery.endpointId"
                  placeholder="全部端点"
                  clearable
                  style="width: 180px"
                >
                  <el-option
                    v-for="ep in endpoints"
                    :key="ep.id"
                    :label="ep.name"
                    :value="ep.id"
                  />
                </el-select>
              </el-form-item>

              <el-form-item label="事件类型">
                <el-select
                  v-model="deliveryQuery.eventType"
                  placeholder="全部事件"
                  clearable
                  style="width: 180px"
                >
                  <el-option
                    v-for="ev in eventOptions"
                    :key="ev.code"
                    :label="`${ev.description} (${ev.code})`"
                    :value="ev.code"
                  />
                </el-select>
              </el-form-item>

              <el-form-item label="投递状态">
                <el-select
                  v-model="deliveryQuery.status"
                  placeholder="全部状态"
                  clearable
                  style="width: 130px"
                >
                  <el-option label="成功 (SUCCESS)" value="SUCCESS" />
                  <el-option label="重试中 (RETRYING)" value="RETRYING" />
                  <el-option label="死信 (DEAD)" value="DEAD" />
                  <el-option label="待投递 (PENDING)" value="PENDING" />
                </el-select>
              </el-form-item>

              <el-form-item label="业务单号">
                <el-input
                  v-model="deliveryQuery.businessKey"
                  placeholder="订单号 / 售后单号"
                  clearable
                  style="width: 190px"
                  @keyup.enter="handleSearchDeliveries"
                />
              </el-form-item>

              <el-form-item>
                <el-button type="primary" @click="handleSearchDeliveries">查询</el-button>
                <el-button @click="handleResetDeliveries">重置</el-button>
              </el-form-item>
            </el-form>
          </div>

          <el-table
            v-loading="loadingDeliveries"
            :data="deliveries"
            border
            stripe
            empty-text="暂无 Webhook 投递记录"
            style="width: 100%"
          >
            <el-table-column label="事件" min-width="150">
              <template #default="{ row }">
                <div class="event-cell">
                  <span>{{ formatEventLabel(row.eventType) }}</span>
                  <code class="mono-sub" translate="no">{{ row.eventType }}</code>
                </div>
              </template>
            </el-table-column>

            <el-table-column label="业务单号" min-width="170" show-overflow-tooltip>
              <template #default="{ row }">
                <code class="mono-inline" translate="no">{{ row.businessKey || "-" }}</code>
              </template>
            </el-table-column>

            <el-table-column label="目标 URL" min-width="220" show-overflow-tooltip>
              <template #default="{ row }">
                <code class="mono-inline" translate="no">{{ row.endpointUrl || "-" }}</code>
              </template>
            </el-table-column>

            <el-table-column label="状态" width="96" align="center">
              <template #default="{ row }">
                <el-tag :type="getDeliveryStatusMeta(row.status).type" size="small">
                  {{ getDeliveryStatusMeta(row.status).label }}
                </el-tag>
              </template>
            </el-table-column>

            <el-table-column label="HTTP / 尝试" width="136" align="center">
              <template #default="{ row }">
                <span class="mgmt-tabular">
                  {{ row.lastHttpStatus ?? "-" }} · 已试 {{ row.attemptCount ?? 0 }} 次
                </span>
              </template>
            </el-table-column>

            <el-table-column prop="lastError" label="失败摘要" min-width="180" show-overflow-tooltip>
              <template #default="{ row }">
                <span :class="{ 'text-danger': Boolean(row.lastError) }">
                  {{ row.lastError || "-" }}
                </span>
              </template>
            </el-table-column>

            <el-table-column prop="createTime" label="创建时间" width="168" align="center">
              <template #default="{ row }">
                <span class="mgmt-tabular">{{ row.createTime || "-" }}</span>
              </template>
            </el-table-column>

            <el-table-column label="操作" width="140" align="center" fixed="right">
              <template #default="{ row }">
                <div class="mgmt-row-actions">
                  <el-button
                    link
                    type="primary"
                    size="small"
                    class="mgmt-action-link"
                    @click="openDeliveryDetail(row)"
                  >
                    详情
                  </el-button>
                  <template v-if="row.status !== 'SUCCESS'">
                    <span class="mgmt-op-split" aria-hidden="true">|</span>
                    <el-button
                      link
                      type="warning"
                      size="small"
                      class="mgmt-action-link"
                      :loading="replayingId === row.id"
                      @click="handleReplay(row)"
                    >
                      重放
                    </el-button>
                  </template>
                </div>
              </template>
            </el-table-column>
          </el-table>

          <div class="pagination-bar">
            <el-pagination
              v-model:current-page="deliveryQuery.pageNumber"
              v-model:page-size="deliveryQuery.pageSize"
              :page-sizes="[10, 20, 50, 100]"
              :total="deliveryTotal"
              layout="total, sizes, prev, pager, next"
              @size-change="fetchDeliveries"
              @current-change="fetchDeliveries"
            />
          </div>
        </el-tab-pane>
      </el-tabs>
    </el-card>

    <EndpointFormDialog
      v-model:visible="formVisible"
      :endpoint="editingEndpoint"
      :event-options="eventOptions"
      @saved="fetchEndpoints"
    />

    <DeliveryDetailDrawer
      v-model:visible="drawerVisible"
      :delivery="selectedDelivery"
      :replaying="Boolean(selectedDelivery && replayingId === selectedDelivery.id)"
      @replay="handleReplay"
    />
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from "vue";
import { ElMessage, ElMessageBox } from "element-plus";
import { Plus, Refresh } from "@element-plus/icons-vue";
import {
  deleteWebhookEndpoint,
  getWebhookDeliveries,
  getWebhookEndpoints,
  getWebhookEvents,
  pingWebhookEndpoint,
  replayWebhookDelivery,
} from "@/api/webhook";
import EndpointFormDialog from "./components/EndpointFormDialog.vue";
import DeliveryDetailDrawer from "./components/DeliveryDetailDrawer.vue";
import { getDeliveryStatusMeta } from "./helpers/webhookHelper.mjs";

const activeTab = ref("endpoints");
const eventOptions = ref([]);
const endpoints = ref([]);
const loadingEndpoints = ref(false);
const pingingId = ref("");
const deletingId = ref("");

const deliveries = ref([]);
const deliveryTotal = ref(0);
const loadingDeliveries = ref(false);
const deliveriesLoaded = ref(false);
const replayingId = ref("");
let deliveryRequestSeq = 0;

const formVisible = ref(false);
const editingEndpoint = ref(null);
const drawerVisible = ref(false);
const selectedDelivery = ref(null);

const deliveryQuery = reactive({
  endpointId: "",
  eventType: "",
  status: "",
  businessKey: "",
  pageNumber: 1,
  pageSize: 20,
});

const enabledCount = computed(() => endpoints.value.filter((item) => item.enabled).length);
const disabledCount = computed(() => endpoints.value.filter((item) => !item.enabled).length);

const eventMap = computed(() => {
  const map = {};
  eventOptions.value.forEach((item) => {
    map[item.code] = item.description;
  });
  return map;
});

/** 将逗号分隔的事件编码转为数组 */
function splitEvents(raw) {
  return String(raw || "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

/** 将事件编码转换为中文描述，未知编码回退显示原编码 */
function formatEventLabel(code) {
  return eventMap.value[code] || code || "-";
}

/** 加载事件字典列表 */
async function fetchEvents() {
  try {
    const res = await getWebhookEvents();
    if (res && res.success) {
      eventOptions.value = Array.isArray(res.result) ? res.result : [];
    }
  } catch {
    // 拦截器已统一提示异常，保留现有字典避免未捕获 Promise 拒绝
  }
}

/** 加载订阅端点列表 */
async function fetchEndpoints() {
  loadingEndpoints.value = true;
  try {
    const res = await getWebhookEndpoints();
    if (res && res.success) {
      endpoints.value = Array.isArray(res.result) ? res.result : [];
    }
  } catch {
    // 拦截器已统一提示异常
  } finally {
    loadingEndpoints.value = false;
  }
}

/** 按筛选条件分页加载投递日志（带竞态序号保护与尾页空数据自动回退） */
async function fetchDeliveries() {
  const reqSeq = ++deliveryRequestSeq;
  loadingDeliveries.value = true;
  try {
    const params = {
      pageNumber: deliveryQuery.pageNumber,
      pageSize: deliveryQuery.pageSize,
    };
    if (deliveryQuery.endpointId) params.endpointId = deliveryQuery.endpointId;
    if (deliveryQuery.eventType) params.eventType = deliveryQuery.eventType;
    if (deliveryQuery.status) params.status = deliveryQuery.status;
    if (deliveryQuery.businessKey.trim()) params.businessKey = deliveryQuery.businessKey.trim();

    const res = await getWebhookDeliveries(params);
    if (reqSeq !== deliveryRequestSeq) {
      return;
    }
    if (res && res.success && res.result) {
      const records = Array.isArray(res.result.records) ? res.result.records : [];
      const total = Number(res.result.total) || 0;
      if (deliveryQuery.pageNumber > 1 && records.length === 0 && total > 0) {
        deliveryQuery.pageNumber = Math.max(1, Math.ceil(total / deliveryQuery.pageSize));
        await fetchDeliveries();
        return;
      }
      deliveries.value = records;
      deliveryTotal.value = total;
      deliveriesLoaded.value = true;
    }
  } catch {
    // 拦截器已统一提示异常
  } finally {
    if (reqSeq === deliveryRequestSeq) {
      loadingDeliveries.value = false;
    }
  }
}

/** 切换 Tab 时按需刷新投递日志 */
function handleTabChange(name) {
  if (name === "deliveries") {
    fetchDeliveries();
  }
}

/** 刷新当前页签数据 */
function handleRefresh() {
  if (activeTab.value === "deliveries") {
    fetchDeliveries();
  } else {
    fetchEndpoints();
  }
}

/** 打开新增端点弹窗 */
function openCreateDialog() {
  editingEndpoint.value = null;
  formVisible.value = true;
}

/** 打开编辑端点弹窗 */
function openEditDialog(row) {
  editingEndpoint.value = { ...row };
  formVisible.value = true;
}

/** 跳转到指定端点的投递日志视图 */
function viewEndpointDeliveries(row) {
  deliveryQuery.endpointId = row.id;
  deliveryQuery.pageNumber = 1;
  activeTab.value = "deliveries";
  fetchDeliveries();
}

/** 发送一次 webhook.ping 连通性测试并展示结果 */
async function handlePing(row) {
  if (pingingId.value) return;
  pingingId.value = row.id;
  try {
    const res = await pingWebhookEndpoint(row.id);
    if (res && res.success && res.result) {
      const delivery = res.result;
      if (delivery.status === "SUCCESS") {
        ElMessage.success(`连通测试成功（HTTP ${delivery.lastHttpStatus || 200}）`);
      } else {
        ElMessage.warning(
          `连通测试未通过（HTTP ${delivery.lastHttpStatus ?? "-"}）：${delivery.lastError || "请查看投递详情"}`
        );
      }
      selectedDelivery.value = delivery;
      drawerVisible.value = true;
      if (deliveriesLoaded.value) {
        fetchDeliveries();
      }
    }
  } catch {
    // 拦截器已统一提示异常
  } finally {
    pingingId.value = "";
  }
}

/** 删除订阅端点（二次确认与防连点保护） */
async function handleDelete(row) {
  if (!row || !row.id || deletingId.value) return;
  try {
    await ElMessageBox.confirm(
      `确认删除订阅端点「${row.name}」？删除后将不再向该地址推送事件。`,
      "删除确认",
      { type: "warning", confirmButtonText: "确认删除", cancelButtonText: "取消" }
    );
  } catch {
    return;
  }
  deletingId.value = row.id;
  try {
    const res = await deleteWebhookEndpoint(row.id);
    if (res && res.success) {
      ElMessage.success("订阅端点已删除");
      if (deliveryQuery.endpointId === row.id) {
        deliveryQuery.endpointId = "";
      }
      await fetchEndpoints();
    }
  } catch {
    // 拦截器已统一提示异常
  } finally {
    deletingId.value = "";
  }
}

/** 执行日志筛选查询 */
function handleSearchDeliveries() {
  deliveryQuery.pageNumber = 1;
  fetchDeliveries();
}

/** 重置日志筛选条件 */
function handleResetDeliveries() {
  deliveryQuery.endpointId = "";
  deliveryQuery.eventType = "";
  deliveryQuery.status = "";
  deliveryQuery.businessKey = "";
  deliveryQuery.pageNumber = 1;
  fetchDeliveries();
}

/** 打开单条投递记录详情抽屉 */
function openDeliveryDetail(row) {
  selectedDelivery.value = row;
  drawerVisible.value = true;
}

/** 手动重放失败或死信投递记录 */
async function handleReplay(row) {
  if (!row || !row.id || replayingId.value) return;
  try {
    await ElMessageBox.confirm(
      `确认立即重放事件「${row.eventType}」（单号：${row.businessKey || "-"}）？`,
      "重放确认",
      { type: "warning", confirmButtonText: "确认重放", cancelButtonText: "取消" }
    );
  } catch {
    return;
  }
  replayingId.value = row.id;
  try {
    const res = await replayWebhookDelivery(row.id);
    if (res && res.success && res.result) {
      const updated = res.result;
      if (updated.status === "SUCCESS") {
        ElMessage.success("重放投递成功");
      } else {
        ElMessage.warning(`重放已执行，当前状态：${getDeliveryStatusMeta(updated.status).label}`);
      }
      if (selectedDelivery.value && selectedDelivery.value.id === updated.id) {
        selectedDelivery.value = updated;
      }
      if (activeTab.value === "deliveries" || deliveriesLoaded.value) {
        fetchDeliveries();
      }
    }
  } catch {
    // 拦截器已统一提示异常
  } finally {
    replayingId.value = "";
  }
}

onMounted(async () => {
  await Promise.all([fetchEvents(), fetchEndpoints()]);
});
</script>

<style lang="scss" scoped>
.webhook-page {
  padding: 0;
}

.header-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}

.stats-info {
  display: flex;
  align-items: center;
  font-size: 13px;
  color: var(--el-text-color-regular);
}

.stat-item {
  b {
    font-weight: 600;
    color: var(--el-text-color-primary);
  }
}

.text-success {
  color: var(--el-color-success);
  b {
    color: var(--el-color-success);
  }
}

.text-muted {
  color: var(--el-text-color-secondary);
}

.text-danger {
  color: var(--el-color-danger);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.webhook-tabs {
  margin-top: 12px;
}

.search-form-bar {
  margin-bottom: 12px;
}

.filter-form {
  :deep(.el-form-item) {
    margin-bottom: 8px;
  }
}

.event-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.event-cell {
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

.pagination-bar {
  display: flex;
  justify-content: flex-end;
  margin-top: 16px;
}
</style>
