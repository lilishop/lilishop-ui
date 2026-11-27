<!--
  小程序订单同步日志抽屉：按支付流水展示审计记录，不显示原始身份或支付凭据。
  @author Bulbasaur
  @since 2026-11-09
-->
<template>
  <el-drawer
    :model-value="modelValue"
    title="微信订单同步日志"
    size="min(1100px, 95vw)"
    append-to-body
    destroy-on-close
    @update:model-value="emit('update:modelValue', $event)"
  >
    <el-alert
      type="info"
      :closable="false"
      show-icon
      :title="`订单号：${orderSn || '—'}`"
      description="日志包含同笔微信支付下的关联子订单操作；上报成功仅代表微信接口已受理。"
    />
    <el-alert v-if="failed" title="日志加载失败，请重新打开日志抽屉重试" type="error" :closable="false" show-icon class="mt_10" />
    <el-table
      v-loading="loading"
      :data="records"
      border
      stripe
      class="mt_10"
      empty-text="暂无本地同步记录，历史上报结果需核查"
    >
      <el-table-column type="expand">
        <template #default="{ row }">
          <div class="log-detail">
            <div class="log-detail-item"><span class="log-detail-label">触发订单：</span><span class="mgmt-tabular">{{ row.orderSn || "—" }}</span></div>
            <div class="log-detail-item"><span class="log-detail-label">请求摘要：</span><span>{{ row.summary || "—" }}</span></div>
            <div class="log-detail-item"><span class="log-detail-label">错误码：</span><span class="mgmt-tabular">{{ row.errorCode || "—" }}</span></div>
            <div class="log-detail-item"><span class="log-detail-label">处理原因：</span><span>{{ row.errorMessage || "—" }}</span></div>
            <div class="log-detail-item">
              <span class="log-detail-label">结束时间：</span>
              <span class="mgmt-tabular">{{ row.finishTime || "—" }}</span>
              <span class="log-detail-sep">｜</span>
              <span class="log-detail-label">耗时：</span>
              <span class="mgmt-tabular">{{ row.durationMs == null ? "—" : `${row.durationMs} 毫秒` }}</span>
            </div>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="createTime" label="操作时间" width="170" align="center">
        <template #default="{ row }">
          <span v-if="row" class="mgmt-tabular mgmt-cell-sub">{{ row.createTime || "—" }}</span>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="100" align="center">
        <template #default="{ row }">{{ row.operation === "RECEIVE" ? "收货通知" : "发货上报" }}</template>
      </el-table-column>
      <el-table-column label="来源" width="100" align="center">
        <template #default="{ row }">{{ row.triggerType === "MANUAL" ? "人工补报" : "自动事件" }}</template>
      </el-table-column>
      <el-table-column prop="operatorName" label="操作人" min-width="100">
        <template #default="{ row }">
          <span v-if="row">{{ row.operatorName || "—" }}</span>
        </template>
      </el-table-column>
      <el-table-column label="结果" width="110" align="center">
        <template #default="{ row }">
          <el-tag v-if="row" size="small" effect="light" :type="wechatSyncTag(row.status)">
            {{ wechatSyncLabel(row.status) }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="errorMessage" label="处理原因" min-width="220" show-overflow-tooltip>
        <template #default="{ row }">
          <span v-if="row" :class="row.errorMessage ? '' : 'mgmt-cell-sub'">
            {{ row.errorMessage || "—" }}
          </span>
        </template>
      </el-table-column>
    </el-table>
    <div class="mgmt-pagination-wrap mt_10">
      <el-pagination
        v-model:current-page="pageNumber"
        :page-size="20"
        :total="total"
        layout="total, prev, pager, next"
        size="small"
        @current-change="load"
      />
    </div>
  </el-drawer>
</template>

<script setup>
import { ref, watch } from "vue";
import { getWechatOrderLogs } from "@/api/order";
import { wechatSyncLabel, wechatSyncTag } from "@/utils/wechatOrderSync";

const props = defineProps({ modelValue: Boolean, orderSn: { type: String, default: "" } });
const emit = defineEmits(["update:modelValue"]);
const records = ref([]);
const loading = ref(false);
const failed = ref(false);
const total = ref(0);
const pageNumber = ref(1);
let requestSeq = 0;

/** 请求序号隔离不同订单及页码，关闭抽屉后不接受过期响应。 */
async function load() {
  if (!props.modelValue || !props.orderSn) return;
  const id = ++requestSeq;
  loading.value = true;
  failed.value = false;
  try {
    const res = await getWechatOrderLogs(props.orderSn, { pageNumber: pageNumber.value, pageSize: 20 });
    if (id !== requestSeq) return;
    if (!res.success) throw new Error("日志加载失败");
    records.value = res.result.records;
    total.value = res.result.total;
  } catch (e) {
    if (id !== requestSeq) return;
    failed.value = true;
    records.value = [];
    total.value = 0;
  } finally {
    if (id === requestSeq) loading.value = false;
  }
}

watch(() => [props.modelValue, props.orderSn], () => {
  requestSeq++;
  records.value = [];
  total.value = 0;
  pageNumber.value = 1;
  loading.value = false;
  if (props.modelValue) load();
}, { immediate: true });
</script>

<style scoped lang="scss">
.log-detail {
  padding: 10px 20px;
  background: var(--el-fill-color-lighter);
  border-radius: 4px;
  font-size: 13px;
  line-height: 1.75;
  overflow-wrap: anywhere;
}

.log-detail-item {
  color: var(--el-text-color-primary);
}

.log-detail-label {
  color: var(--el-text-color-secondary);
}

.log-detail-sep {
  margin: 0 8px;
  color: var(--el-border-color);
}
</style>
