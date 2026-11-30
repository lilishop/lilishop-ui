<!-- 客户批量操作记录抽屉：供客户列表与客户分群页面内嵌查看执行进度、逐客户明细及失败重试。@author Bulbasaur @since 2026-11-30 -->
<template>
  <el-drawer
    :model-value="modelValue"
    title="批量操作记录"
    class="classification-drawer"
    size="min(960px, 100vw)"
    append-to-body
    @update:model-value="emit('update:modelValue', $event)"
  >
    <p class="classification-brief">查看批量加入/移出分组、添加/移除标签及发放优惠券的执行进度与逐客户明细。</p>
    <el-alert v-if="error" class="classification-error" :title="error" type="error" :closable="false">
      <el-button link @click="load">重试</el-button>
    </el-alert>
    <el-table v-loading="loading" :data="rows" border stripe row-key="id" :empty-text="error ? '加载失败，请重试' : '暂无批量操作记录'">
      <el-table-column label="操作类型" min-width="190">
        <template #default="{ row }">
          <div class="classification-stack">
            <span class="classification-primary">{{ api.actionLabels[row.action] || row.action }}</span>
            <span class="classification-muted classification-wrap">编号 {{ row.id }}</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="执行状态" width="110">
        <template #default="{ row }">
          <span class="classification-status" :class="`classification-status--${row.status}`">
            {{ api.stateLabels[row.status] || row.status }}
          </span>
        </template>
      </el-table-column>
      <el-table-column label="执行结果" min-width="210">
        <template #default="{ row }">
          <div class="classification-stack classification-number">
            <span>共 {{ formatInteger(row.total_count) }} 位客户</span>
            <div class="classification-result-counts">
              <span>成功 {{ formatInteger(row.success_count) }}</span>
              <span :class="Number(row.failed_count) > 0 ? 'classification-status--FAILED' : ''">失败 {{ formatInteger(row.failed_count) }}</span>
              <span>跳过 {{ formatInteger(row.skipped_count) }}</span>
            </div>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="创建时间" min-width="165">
        <template #default="{ row }">
          <span class="classification-number">{{ api.formatDateTime(row.create_time) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="160" align="center" fixed="right">
        <template #default="{ row }">
          <div class="classification-actions">
            <el-button link type="primary" @click="details(row)">明细</el-button>
            <template v-if="['PARTIAL', 'FAILED'].includes(row.status)">
              <span class="classification-op-split" aria-hidden="true">|</span>
              <el-button
                link
                type="primary"
                :loading="retrying === row.id"
                :disabled="!!retrying && retrying !== row.id"
                @click="retry(row)"
              >
                重试失败项
              </el-button>
            </template>
          </div>
        </template>
      </el-table-column>
    </el-table>
    <div class="mgmt-pagination-wrap">
      <el-pagination
        v-model:current-page="query.page"
        v-model:page-size="query.size"
        :total="total"
        :page-sizes="[10, 20, 50]"
        layout="total, sizes, prev, pager, next"
        @current-change="load"
        @size-change="query.page = 1; load()"
      />
    </div>

    <el-drawer v-model="detailOpen" class="classification-drawer" title="逐客户执行明细" size="min(860px, 100vw)" append-to-body>
      <el-alert v-if="detailError" :title="detailError" type="error" :closable="false" />
      <el-table v-loading="detailLoading" :data="detailRows" border>
        <el-table-column prop="member_id" label="客户ID" min-width="180" />
        <el-table-column label="状态" width="100">
          <template #default="{ row }">{{ api.stateLabels[row.status] }}</template>
        </el-table-column>
        <el-table-column prop="attempts" label="尝试次数" width="90" />
        <el-table-column prop="error_message" label="原因" min-width="200" />
        <el-table-column prop="member_coupon_id" label="会员券ID" min-width="180" />
      </el-table>
      <div class="mgmt-pagination-wrap">
        <el-pagination
          v-model:current-page="detailPage"
          :page-size="20"
          :total="detailTotal"
          layout="total, prev, pager, next"
          @current-change="loadDetails"
        />
      </div>
    </el-drawer>
  </el-drawer>
</template>

<script setup>
import { ref, reactive, watch } from "vue";
import { ElMessage, ElMessageBox } from "element-plus";
import { formatInteger } from "@/utils/formatters";
import * as api from "@/api/member-classification";

const props = defineProps({ modelValue: Boolean });
const emit = defineEmits(["update:modelValue"]);

const query = reactive({ page: 1, size: 20 });
const rows = ref([]), total = ref(0), loading = ref(false), error = ref("");
const detailOpen = ref(false), detailRows = ref([]), detailTotal = ref(0), detailPage = ref(1), detailError = ref(""), detailLoading = ref(false);
const retrying = ref("");
let selectedId = "", request = 0, detailRequest = 0;

async function load() {
  const current = ++request;
  loading.value = true;
  error.value = "";
  try {
    const result = await api.tasks(query);
    if (current === request) { rows.value = result.records; total.value = result.total; }
  } catch (e) {
    if (current === request) { error.value = e.message; rows.value = []; total.value = 0; }
  } finally {
    if (current === request) loading.value = false;
  }
}

function details(row) {
  detailRows.value = [];
  detailTotal.value = 0;
  selectedId = row.id;
  detailPage.value = 1;
  detailOpen.value = true;
  loadDetails();
}

async function loadDetails() {
  const current = ++detailRequest;
  detailLoading.value = true;
  detailError.value = "";
  try {
    const result = await api.taskDetails(selectedId, { page: detailPage.value, size: 20 });
    if (current === detailRequest) { detailRows.value = result.records; detailTotal.value = result.total; }
  } catch (e) {
    if (current === detailRequest) { detailError.value = e.message; detailRows.value = []; detailTotal.value = 0; }
  } finally {
    if (current === detailRequest) detailLoading.value = false;
  }
}

async function retry(row) {
  if (retrying.value) return;
  retrying.value = row.id;
  try {
    await ElMessageBox.confirm("仅重试失败客户，已成功和已跳过记录保持不变。", "重试确认", { confirmButtonText: "确定", cancelButtonText: "取消" });
    await api.retryTask(row);
    ElMessage.success("已提交重试");
    load();
  } catch (e) {
    if (e?.message) ElMessage.error(e.message);
  } finally {
    retrying.value = "";
  }
}

watch(() => props.modelValue, value => { if (value) { query.page = 1; load(); } else { request++; loading.value = false; } });
watch(detailOpen, value => { if (!value) { detailRequest++; detailLoading.value = false; } });
</script>

<style lang="scss" src="./classification.scss"></style>
<style scoped>
.classification-result-counts { display: flex; flex-wrap: wrap; gap: 4px 12px; color: var(--el-text-color-regular); font-size: 12px; line-height: 1.6; }
</style>
