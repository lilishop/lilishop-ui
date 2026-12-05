<template>
  <div>
    <el-card shadow="never">
      <div class="mgmt-tab-bar">
        <el-tabs v-model="searchForm.status" class="mgmt-tabs">
          <el-tab-pane
            v-for="(item, index) in tabs"
            :key="index"
            :name="item.status"
            :label="item.title"
          />
        </el-tabs>
        <span class="mgmt-total-count">共 <span class="mgmt-total-num">{{ total }}</span> 条记录</span>
      </div>

      <el-table
        v-loading="loading"
        border
        stripe
        :data="liveData"
        empty-text="暂无直播间"
        style="width: 100%"
      >
        <el-table-column prop="name" label="直播标题" min-width="180" show-overflow-tooltip />
        <el-table-column prop="anchorName" label="主播昵称" min-width="130" show-overflow-tooltip />
        <el-table-column label="直播开始时间" width="175">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-time-text">{{ $filters.unixToDate(row.startTime) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="直播结束时间" width="175">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-time-text">{{ $filters.unixToDate(row.endTime) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="是否推荐" width="100" align="center">
          <template #default="{ row, $index }">
            <el-switch
              v-if="row"
              v-model="row.recommend"
              :aria-label="'切换' + (row.name || '直播间') + '推荐状态'"
              inline-prompt
              active-text="是"
              inactive-text="否"
              @change="star(row, $index)"
            />
          </template>
        </el-table-column>
        <el-table-column label="直播状态" width="100" align="center">
          <template #default="{ row }">
            <template v-if="row">
              <el-tag v-if="row.status == 'NEW'" type="primary">未开始</el-tag>
              <el-tag v-else-if="row.status == 'START'" type="success">直播中</el-tag>
              <el-tag v-else type="warning">已结束</el-tag>
            </template>
          </template>
        </el-table-column>
        <el-table-column align="center" label="操作" width="90" fixed="right">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-row-actions">
              <router-link class="link-text mgmt-action-link" :to="liveDetailRoute(row)">查看</router-link>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <div class="mt_10 mgmt-pagination-wrap">
        <el-pagination
          :current-page="searchForm.pageNumber"
          :page-size="searchForm.pageSize"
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
import { useRoute, useRouter } from "vue-router";
import { getLiveList, whetherStar } from "@/api/promotion.js";

const route = useRoute();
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
  (status) => {
    if (route.query.status !== status) {
      router.replace({ query: { ...route.query, status } });
    }
    searchForm.pageNumber = 1;
    liveData.value = [];
    getStoreLives();
  }
);

onMounted(() => {
  const statusFromQuery = typeof route.query.status === "string" ? route.query.status : "";
  if (tabs.value.some((item) => item.status === statusFromQuery) && statusFromQuery !== searchForm.status) {
    searchForm.status = statusFromQuery;
    return;
  }
  getStoreLives();
});

async function star(val, index) {
  const switched = liveData.value[index].recommend;
  try {
    const res = await whetherStar({ id: val.id, recommend: switched });
    if (res.success) {
      getStoreLives();
      return;
    }
    liveData.value[index].recommend = !switched;
  } catch (e) {
    liveData.value[index].recommend = !switched;
  }
}

function changePageSize(val) {
  searchForm.pageNumber = 1;
  searchForm.pageSize = val;
  getStoreLives();
}

function changePageNumber(val) {
  searchForm.pageNumber = val;
  getStoreLives();
}

async function getStoreLives() {
  loading.value = true;
  try {
    let result = await getLiveList(searchForm);
    if (result.success) {
      liveData.value = result.result.records;
      total.value = result.result.total;
    }
  } finally {
    loading.value = false;
  }
}

/**
 * 生成直播详情页路由位置
 * @param {object} val 直播间行数据
 * @returns {object} 路由定位对象
 */
function liveDetailRoute(val) {
  return {
    path: "/live-detail",
    query: { ...val, liveStatus: searchForm.status },
  };
}
</script>

<style lang="scss" scoped>
.link-text {
  color: #409eff;
  cursor: pointer;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }

  &:focus-visible {
    outline: 2px solid #409eff;
    outline-offset: 2px;
    border-radius: 2px;
  }
}
</style>
