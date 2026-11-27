<template>
  <div class="search seckill">
    <el-card v-if="activeTab === 'list'" shadow="never" class="mgmt-filter-card">
      <el-form
        ref="searchFormRef"
        :model="searchForm"
        label-width="72px"
        class="search-form"
        @submit.prevent
        @keyup.enter="handleSearch"
      >
        <el-row :gutter="16">
          <el-col :xs="24" :sm="12" :md="6" :lg="6">
            <el-form-item label="活动名称" prop="promotionName">
              <el-input
                v-model="searchForm.promotionName"
                placeholder="请输入活动名称"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="6" :lg="5">
            <el-form-item label="活动状态" prop="promotionStatus">
              <el-select
                v-model="searchForm.promotionStatus"
                placeholder="全部状态"
                clearable
                style="width: 100%"
              >
                <el-option label="未开始" value="NEW" />
                <el-option label="已开始/上架" value="START" />
                <el-option label="已结束/下架" value="END" />
                <el-option label="紧急关闭/作废" value="CLOSE" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="7" :lg="8">
            <el-form-item label="活动时间">
              <el-date-picker
                v-model="selectDate"
                type="daterange"
                clearable
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="5" :lg="5" class="mgmt-filter-actions">
            <el-button type="primary" class="search-btn" @click="handleSearch">搜索</el-button>
            <el-button @click="handleReset">重置</el-button>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <el-card shadow="never" :class="{ mt_10: activeTab === 'list' }">
      <div class="seckill-tab-bar">
        <el-tabs v-model="activeTab">
          <el-tab-pane label="秒杀活动列表" name="list" />
          <el-tab-pane label="秒杀活动设置" name="setup" />
        </el-tabs>
        <span v-if="activeTab === 'list'" class="mgmt-total-count">
          共 <span class="mgmt-total-num">{{ formatInteger(total) }}</span> 个秒杀活动
        </span>
      </div>

      <template v-if="activeTab === 'list'">
        <el-table
          ref="table"
          v-loading="loading"
          border
          stripe
          row-key="id"
          empty-text="暂无秒杀活动"
          :data="data"
          style="width: 100%"
        >
          <el-table-column prop="promotionName" label="活动名称" min-width="160" show-overflow-tooltip>
            <template #default="{ row }">
              <span v-if="row" class="mgmt-cell-primary">{{ row.promotionName || "—" }}</span>
            </template>
          </el-table-column>
          <el-table-column label="时间信息" width="214">
            <template #default="{ row }">
              <div v-if="row" class="mgmt-time-stack">
                <span class="mgmt-time-line mgmt-tabular">
                  <span class="mgmt-time-label">开始</span>{{ row.startTime || "—" }}
                </span>
                <span class="mgmt-time-line is-sub mgmt-tabular">
                  <span class="mgmt-time-label">截止</span>{{ row.applyEndTime || "—" }}
                </span>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="活动状态" width="94" align="center">
            <template #default="{ row }">
              <el-tag v-if="row" size="small" effect="light" :type="promotionStatusTagType(row.promotionStatus)">
                {{ promotionStatusText(row.promotionStatus) }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="seckillRule" label="申请规则" min-width="180" show-overflow-tooltip>
            <template #default="{ row }">
              <span v-if="row && row.seckillRule">{{ row.seckillRule }}</span>
              <span v-else class="mgmt-empty-dash">—</span>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="172" align="right" fixed="right">
            <template #default="{ row }">
              <div v-if="row" class="mgmt-row-actions">
                <el-button
                  v-if="row.promotionStatus === 'CLOSE' || row.promotionStatus === 'NEW'"
                  link
                  type="primary"
                  class="mgmt-action-link"
                  @click="edit(row)"
                >
                  编辑
                </el-button>
                <el-button v-else link type="primary" class="mgmt-action-link" @click="manage(row)">
                  查看
                </el-button>
                <template v-if="row.promotionStatus === 'NEW'">
                  <span class="mgmt-op-split" aria-hidden="true">|</span>
                  <el-button link type="primary" class="mgmt-action-link" @click="manage(row)">管理</el-button>
                </template>
                <template v-if="row.promotionStatus === 'START' || row.promotionStatus === 'NEW'">
                  <span class="mgmt-op-split" aria-hidden="true">|</span>
                  <el-button link type="warning" class="mgmt-action-link" @click="off(row)">关闭</el-button>
                </template>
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
      </template>
      <setupSeckill v-else />
    </el-card>
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import { getSeckillList, delSeckill, updateSeckillStatus } from "@/api/promotion";
import { formatInteger } from "@/utils/formatters";
import { Message, Modal } from "@/utils/message";
import setupSeckill from "@/views/promotions/seckill/seckill-setup";

defineOptions({ name: "seckill" });

const router = useRouter();

const searchFormRef = ref(null);
const table = ref(null);

const activeTab = ref("list");
const selectDate = ref([]);
const loading = ref(true);
const searchForm = ref({
  pageNumber: 1,
  pageSize: 20,
  sort: "createTime",
  order: "desc",
});
const data = ref([]);
const total = ref(0);

function promotionStatusText(status) {
  const map = {
    NEW: "未开始",
    START: "已开始",
    END: "已结束",
    CLOSE: "已关闭",
  };
  return map[status] || "未知";
}
function promotionStatusTagType(status) {
  const map = {
    NEW: "info",
    START: "success",
    END: "danger",
    CLOSE: "danger",
  };
  return map[status] || "danger";
}
function init() {
  getDataList();
}
function changePage(v) {
  searchForm.value.pageNumber = v;
  getDataList();
}
function changePageSize(v) {
  searchForm.value.pageNumber = 1;
  searchForm.value.pageSize = v;
  getDataList();
}
function handleSearch() {
  searchForm.value.pageNumber = 1;
  getDataList();
}
function handleReset() {
  searchForm.value.promotionName = "";
  searchForm.value.promotionStatus = "";
  selectDate.value = [];
  searchForm.value.pageNumber = 1;
  getDataList();
}
function edit(v) {
  router.push({ name: "manager-seckill-add", query: { id: v.id } });
}
function manage(v) {
  router.push({ name: "seckill-goods", query: { id: v.id } });
}
function off(v) {
  Modal.confirm({
    title: "提示",
    content: "您确定要下架该活动吗？",
    onOk: () => {
      updateSeckillStatus(v.id).then((res) => {
        if (res.success) {
          Message.success("下架成功");
          getDataList();
        }
      });
    },
  });
}
function expire(v) {
  Modal.confirm({
    title: "提示",
    content: "您确定要作废该活动吗？",
    onOk: () => {
      delSeckill(v.id).then((res) => {
        if (res.success) {
          Message.success("作废成功");
          getDataList();
        }
      });
    },
  });
}
function getDataList() {
  loading.value = true;
  if (selectDate.value && selectDate.value[0] && selectDate.value[1]) {
    searchForm.value.startTime = new Date(selectDate.value[0]).getTime();
    searchForm.value.endTime = new Date(selectDate.value[1]).getTime();
  } else {
    searchForm.value.startTime = null;
    searchForm.value.endTime = null;
  }
  getSeckillList(searchForm.value)
    .then((res) => {
      if (res.success) {
        data.value = res.result.records;
        total.value = res.result.total;
      }
    })
    .finally(() => {
      loading.value = false;
    });
}

onMounted(() => {
  init();
});
</script>

<style lang="scss" scoped>
.seckill-tab-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 12px;
  border-bottom: 1px solid var(--el-border-color-lighter);

  :deep(.el-tabs__header) {
    margin-bottom: 0;
  }

  :deep(.el-tabs__nav-wrap::after) {
    display: none;
  }
}
</style>
