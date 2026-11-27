<template>
  <div class="mgmt-page">
    <el-card shadow="never" class="mgmt-table-card">
      <ListActionBar>
        <template #right>
          <span class="mgmt-total-count">共 {{ formatInteger(total) }} 条意见反馈</span>
        </template>
      </ListActionBar>

      <el-table
        ref="table"
        v-loading="loading"
        border
        stripe
        row-key="id"
        empty-text="暂无意见反馈"
        :data="data"
        style="width: 100%"
      >
        <el-table-column prop="userName" label="会员名称" min-width="140" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row" class="mgmt-cell-title">{{ row.userName || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="mobile" label="手机号码" width="140" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row" class="mgmt-tabular">{{ row.mobile || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="context" label="反馈内容" min-width="320" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row">{{ row.context || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="类型" width="110" align="center">
          <template #default="{ row }">
            <el-tag v-if="row" size="small" effect="light" :type="feedbackTypeTag(row.type)">
              {{ feedbackTypeLabel(row.type) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="170" align="center" sortable>
          <template #default="{ row }">
            <span v-if="row" class="mgmt-tabular mgmt-cell-sub">{{ row.createTime || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="90" align="right">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-row-actions">
              <el-button link type="primary" class="mgmt-action-link" @click="detail(row)">查看</el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <div class="mgmt-pagination-wrap mt_10">
        <el-pagination
          v-model:current-page="searchForm.pageNumber"
          v-model:page-size="searchForm.pageSize"
          :page-sizes="[20, 50, 100]"
          :total="total"
          layout="total, sizes, prev, pager, next, jumper"
          size="small"
          @current-change="changePage"
          @size-change="changePageSize"
        />
      </div>
    </el-card>

    <el-drawer
      v-model="detailVisible"
      title="反馈详情"
      size="520px"
      destroy-on-close
      append-to-body
    >
      <div v-loading="detailLoading" class="feedback-detail">
        <div class="detail-meta">
          <div class="detail-meta-row">
            <span class="detail-meta-label">会员名称</span>
            <span class="detail-meta-value">{{ form.userName || "—" }}</span>
          </div>
          <div class="detail-meta-row">
            <span class="detail-meta-label">手机号码</span>
            <span class="detail-meta-value mgmt-tabular">{{ form.mobile || "—" }}</span>
          </div>
          <div class="detail-meta-row">
            <span class="detail-meta-label">反馈类型</span>
            <span class="detail-meta-value">
              <el-tag size="small" effect="light" :type="feedbackTypeTag(form.type)">
                {{ feedbackTypeLabel(form.type) }}
              </el-tag>
            </span>
          </div>
          <div class="detail-meta-row">
            <span class="detail-meta-label">提交时间</span>
            <span class="detail-meta-value mgmt-tabular">{{ form.createTime || "—" }}</span>
          </div>
        </div>

        <div class="detail-section-title">反馈内容</div>
        <div class="detail-content-box">{{ form.context || "—" }}</div>

        <div class="detail-section-title">相关材料</div>
        <div v-if="!imageList.length" class="mgmt-cell-sub">暂无上传图片</div>
        <div v-else class="detail-image-grid">
          <el-image
            v-for="(item, index) in imageList"
            :key="index"
            class="detail-image-item"
            :src="item"
            :preview-src-list="imageList"
            :initial-index="index"
            preview-teleported
            fit="cover"
          />
        </div>
      </div>
      <template #footer>
        <el-button @click="detailVisible = false">关闭</el-button>
      </template>
    </el-drawer>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from "vue";
import { getMemberFeedback, getMemberFeedbackDetail } from "@/api/other";
import ListActionBar from "@/components/list-action-bar.vue";
import { formatInteger } from "@/utils/formatters";

defineOptions({ name: "feedback" });

const table = ref(null);

const loading = ref(true);
const detailLoading = ref(false);
const form = ref({});
const searchForm = reactive({
  pageNumber: 1,
  pageSize: 20,
  sort: "createTime",
  order: "desc",
});
const detailVisible = ref(false);
const data = ref([]);
const total = ref(0);

const imageList = computed(() => {
  if (!form.value?.images) return [];
  return String(form.value.images)
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
});

function feedbackTypeLabel(type) {
  if (type === "FUNCTION") return "功能建议";
  if (type === "OPTIMIZE") return "优化反馈";
  if (type === "OTHER") return "其他意见";
  return "未知意见";
}

function feedbackTypeTag(type) {
  if (type === "FUNCTION") return "primary";
  if (type === "OPTIMIZE") return "success";
  return "info";
}

function init() {
  getFeedback();
}
function changePage() {
  getFeedback();
}
function changePageSize() {
  searchForm.pageNumber = 1;
  getFeedback();
}
function getFeedback() {
  loading.value = true;
  getMemberFeedback(searchForm)
    .then((res) => {
      if (res.success) {
        data.value = res.result.records || [];
        total.value = res.result.total || 0;
      }
    })
    .finally(() => {
      loading.value = false;
    });
}
function detail(v) {
  form.value = { ...v };
  detailVisible.value = true;
  detailLoading.value = true;
  getMemberFeedbackDetail(v.id)
    .then((res) => {
      if (res.success && res.result) {
        form.value = res.result;
      }
    })
    .finally(() => {
      detailLoading.value = false;
    });
}

onMounted(() => {
  init();
});
</script>

<style lang="scss" scoped>
.feedback-detail {
  min-height: 200px;
}

.detail-meta {
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 6px;
  padding: 4px 14px;
  background: var(--el-fill-color-blank);
}

.detail-meta-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 0;
  border-bottom: 1px solid var(--el-border-color-extra-light);
  font-size: 13px;

  &:last-child {
    border-bottom: none;
  }
}

.detail-meta-label {
  color: var(--el-text-color-secondary);
  flex-shrink: 0;
}

.detail-meta-value {
  color: var(--el-text-color-primary);
  text-align: right;
  word-break: break-all;
}

.detail-section-title {
  margin: 18px 0 10px;
  font-size: 13px;
  font-weight: 600;
  color: var(--el-text-color-primary);
}

.detail-content-box {
  padding: 12px 14px;
  border-radius: 6px;
  background: var(--el-fill-color-light);
  color: var(--el-text-color-primary);
  font-size: 13px;
  line-height: 1.65;
  white-space: pre-wrap;
  word-break: break-word;
}

.detail-image-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.detail-image-item {
  width: 84px;
  height: 84px;
  border-radius: 6px;
  border: 1px solid var(--el-border-color-lighter);
  cursor: pointer;
}
</style>
