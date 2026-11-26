<template>
  <div class="search benefit-delivery-page">
    <!-- 顶部筛选表单 -->
    <el-card shadow="never" class="filter-card">
      <el-form
        :model="query"
        label-width="72px"
        class="delivery-filter-form"
        @submit.prevent
        @keyup.enter="search"
      >
        <el-row :gutter="16">
          <el-col :xs="24" :sm="12" :md="9" :lg="7" :xl="6">
            <el-form-item label="会员ID" prop="memberId">
              <el-input v-model="query.memberId" placeholder="请输入会员ID" clearable />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="9" :lg="7" :xl="6">
            <el-form-item label="状态" prop="status">
              <el-select v-model="query.status" clearable placeholder="全部状态">
                <el-option label="成功" value="SUCCESS" />
                <el-option label="失败" value="FAILED" />
                <el-option label="待发放" value="PENDING" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :md="6" :lg="10" :xl="12">
            <el-form-item class="form-actions">
              <el-button type="primary" class="search-btn" @click="search">搜索</el-button>
              <el-button @click="reset">重置</el-button>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <!-- 发放记录表格 -->
    <el-card shadow="never" class="table-card mt_10">
      <list-action-bar>
        <el-button @click="router.push({ name: 'member-benefit' })">返回客户权益</el-button>
        <template #right>
          <span class="total-count">共 <strong class="total-num">{{ total }}</strong> 条发放记录</span>
        </template>
      </list-action-bar>

      <el-table
        v-loading="loading"
        :data="rows"
        border
        stripe
        row-key="id"
        empty-text="暂无权益发放记录"
        style="width: 100%"
      >
        <el-table-column prop="memberId" label="会员ID" min-width="170" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row" class="num-text">{{ row.memberId || "-" }}</span>
          </template>
        </el-table-column>

        <el-table-column label="权益 / 来源等级" min-width="190">
          <template #default="{ row }">
            <div v-if="row" class="cell-stack">
              <span class="cell-primary" :title="row.benefitName">{{ row.benefitName || "-" }}</span>
              <span class="cell-secondary tabular-num" :title="String(row.sourceRef || '')">
                来源等级：{{ row.sourceRef || "-" }}
              </span>
            </div>
          </template>
        </el-table-column>

        <el-table-column prop="cycleKey" label="发放周期" min-width="130" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row" class="num-text is-muted">{{ row.cycleKey || "-" }}</span>
          </template>
        </el-table-column>

        <el-table-column label="状态" width="104" align="center">
          <template #default="{ row }">
            <el-tag
              v-if="row"
              :type="statusTagType(row.status)"
              size="small"
              effect="light"
            >
              {{ statuses[row.status] || row.status || "-" }}
            </el-tag>
          </template>
        </el-table-column>

        <el-table-column prop="attempts" label="尝试次数" width="96" align="center">
          <template #default="{ row }">
            <span v-if="row" class="num-text is-muted">{{ row.attempts ?? "-" }}</span>
          </template>
        </el-table-column>

        <el-table-column prop="errorMessage" label="失败原因" min-width="200" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row && row.errorMessage" class="error-reason">{{ row.errorMessage }}</span>
            <span v-else class="empty-dash">-</span>
          </template>
        </el-table-column>

        <el-table-column prop="updateTime" label="更新时间" width="176" align="center">
          <template #default="{ row }">
            <span class="time-text">{{ (row && row.updateTime) || "-" }}</span>
          </template>
        </el-table-column>

        <el-table-column label="操作" width="96" align="center" fixed="right">
          <template #default="{ row }">
            <template v-if="row">
              <el-button
                v-if="row.status === 'FAILED'"
                link
                type="primary"
                class="action-link"
                :loading="retrying === row.id"
                @click="retry(row)"
              >
                重试
              </el-button>
              <span v-else class="empty-dash">-</span>
            </template>
          </template>
        </el-table-column>
      </el-table>

      <!-- 底部分页 -->
      <div class="pagination-wrap mt_10">
        <el-pagination
          v-model:current-page="query.pageNumber"
          v-model:page-size="query.pageSize"
          :page-sizes="[20, 50, 100]"
          :total="total"
          layout="total, sizes, prev, pager, next, jumper"
          size="small"
          @current-change="load"
          @size-change="handleSizeChange"
        />
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from "vue";
import { useRouter } from "vue-router";
import { ElMessage, ElMessageBox } from "element-plus";
import ListActionBar from "@/components/list-action-bar.vue";
import { getMemberBenefitDeliveries, retryMemberBenefitDelivery } from "@/api/member";

defineOptions({ name: "memberBenefitDeliveries" });

const router = useRouter();
const loading = ref(false);
const rows = ref([]);
const total = ref(0);
const retrying = ref("");
const query = reactive({ memberId: "", status: "", pageNumber: 1, pageSize: 20 });
const statuses = { SUCCESS: "成功", FAILED: "失败", PENDING: "待发放" };

/** 映射发放状态的语义标签类型。 */
function statusTagType(status) {
  if (status === "SUCCESS") return "success";
  if (status === "FAILED") return "danger";
  if (status === "PENDING") return "warning";
  return "info";
}

async function load() {
  loading.value = true;
  try {
    const res = await getMemberBenefitDeliveries({ ...query });
    if (res.success) {
      rows.value = res.result.records || [];
      total.value = res.result.total || 0;
    }
  } catch {
    ElMessage.error("发放明细加载失败，请重新搜索");
  } finally {
    loading.value = false;
  }
}

function search() {
  query.pageNumber = 1;
  load();
}

function reset() {
  query.memberId = "";
  query.status = "";
  search();
}

function handleSizeChange(size) {
  query.pageSize = size;
  query.pageNumber = 1;
  load();
}

async function retry(row) {
  try {
    await ElMessageBox.confirm("按原发放配置补发此权益，系统会检查会员当前资格。", "重试权益发放");
  } catch {
    return;
  }
  retrying.value = row.id;
  try {
    const res = await retryMemberBenefitDelivery(row.id);
    if (res.success) ElMessage.success("补发成功");
    await load();
  } catch {
    ElMessage.error("补发失败，请稍后重试");
  } finally {
    retrying.value = "";
  }
}

onMounted(load);
</script>

<style lang="scss" scoped>
.filter-card {
  :deep(.el-card__body) {
    padding: 18px 20px 2px;
  }
  .el-form-item {
    margin-bottom: 16px;
  }
  :deep(.el-input),
  :deep(.el-select) {
    width: 100%;
  }
  .search-btn {
    margin-left: 0;
  }
  .form-actions :deep(.el-form-item__content) {
    margin-left: 0 !important;
    justify-content: flex-end;
    gap: 8px;
  }
  .form-actions :deep(.el-button + .el-button) {
    margin-left: 0;
  }
}
.total-count {
  color: #606266;
  font-size: 13px;
}
.total-num {
  color: #303133;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
.cell-stack {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}
.cell-primary {
  color: #303133;
  font-weight: 600;
  line-height: 1.4;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.cell-secondary {
  color: #606266;
  font-size: 12px;
  line-height: 1.4;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.tabular-num {
  font-variant-numeric: tabular-nums;
}
.num-text {
  color: #303133;
  font-variant-numeric: tabular-nums;
  &.is-muted {
    color: #606266;
  }
}
.error-reason {
  color: #c93b3b;
}
.time-text {
  color: #606266;
  font-size: 13px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.empty-dash {
  color: #909399;
}
.action-link {
  padding: 2px 4px;
  font-weight: 400;
}
.action-link:focus-visible {
  outline: 2px solid #409eff;
  outline-offset: 2px;
  border-radius: 4px;
}
.pagination-wrap {
  display: flex;
  justify-content: flex-end;
  padding-top: 6px;
  overflow-x: auto;
}
</style>
