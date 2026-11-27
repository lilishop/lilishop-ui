<template>
  <div class="search">
    <el-card shadow="never">
      <div class="live-tab-bar">
        <el-tabs v-model="searchForm.status">
          <el-tab-pane
            v-for="(item, index) in tabs"
            :key="index"
            :name="item.status"
            :label="item.title"
          />
        </el-tabs>
        <span class="mgmt-total-count">
          共 <span class="mgmt-total-num">{{ formatInteger(total) }}</span> 场直播
        </span>
      </div>

      <el-table
        v-loading="loading"
        :data="liveData"
        row-key="id"
        border
        stripe
        empty-text="暂无直播间数据"
        style="width: 100%"
      >
        <el-table-column prop="name" label="直播标题" min-width="180" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row" class="mgmt-cell-primary">{{ row.name || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="anchorName" label="主播昵称" min-width="120" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row && row.anchorName">{{ row.anchorName }}</span>
            <span v-else class="mgmt-empty-dash">—</span>
          </template>
        </el-table-column>
        <el-table-column label="直播时间" width="206">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-time-stack">
              <span class="mgmt-time-line mgmt-tabular">
                <span class="mgmt-time-label">起</span>{{ $filters.unixToDate(row.startTime) || "—" }}
              </span>
              <span class="mgmt-time-line is-sub mgmt-tabular">
                <span class="mgmt-time-label">止</span>{{ $filters.unixToDate(row.endTime) || "—" }}
              </span>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="是否推荐" width="100" align="center">
          <template #default="{ row, $index }">
            <el-switch
              v-if="row"
              v-model="row.recommend"
              inline-prompt
              active-text="是"
              inactive-text="否"
              @change="star(row, $index)"
            />
          </template>
        </el-table-column>
        <el-table-column label="直播状态" width="94" align="center">
          <template #default="{ row }">
            <template v-if="row">
              <el-tag v-if="row.status == 'NEW'" size="small" effect="light" type="primary">未开始</el-tag>
              <el-tag v-else-if="row.status == 'START'" size="small" effect="light" type="success">直播中</el-tag>
              <el-tag v-else size="small" effect="light" type="info">已结束</el-tag>
            </template>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="84" align="right" fixed="right">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-row-actions">
              <el-button link type="primary" class="mgmt-action-link" @click="getLiveDetail(row)">查看</el-button>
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
          @current-change="changePageNumber"
          @size-change="changePageSize"
        />
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref, watch } from "vue";
import { useRouter } from "vue-router";
import { getLiveList, whetherStar } from "@/api/promotion.js";
import { formatInteger } from "@/utils/formatters";

const router = useRouter();

const loading = ref(false);
const total = ref(0);
const searchForm = reactive({
  pageSize: 20,
  pageNumber: 1,
  status: "NEW",
});
const tabs = ref([
  { title: "直播中", status: "START" },
  { title: "未开始", status: "NEW" },
  { title: "已结束", status: "END" },
]);
const liveData = ref([]);

watch(
  () => searchForm.status,
  () => {
    searchForm.pageNumber = 1;
    liveData.value = [];
    getStoreLives();
  }
);

onMounted(() => {
  getStoreLives();
});

async function star(val, index) {
  let switched = liveData.value[index].recommend;
  await whetherStar({ id: val.id, recommend: switched });
  getStoreLives();
}
function changePageSize() {
  searchForm.pageNumber = 1;
  getStoreLives();
}
function changePageNumber() {
  getStoreLives();
}
async function getStoreLives() {
  loading.value = true;
  try {
    let result = await getLiveList(searchForm);
    if (result && result.success) {
      liveData.value = result.result.records || [];
      total.value = result.result.total || 0;
    }
  } finally {
    loading.value = false;
  }
}
function getLiveDetail(val) {
  router.push({
    path: "/live-detail",
    query: { ...val, liveStatus: searchForm.status },
  });
}
</script>

<style lang="scss" scoped>
.live-tab-bar {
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
