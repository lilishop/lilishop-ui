<template>
  <div>
    <el-card>
      <el-tabs v-model="searchForm.status">
        <el-tab-pane
          v-for="(item, index) in tabs"
          :key="index"
          :name="item.status"
          :label="item.title"
        />
      </el-tabs>

      <el-table :data="liveData" style="width: 100%">
        <el-table-column prop="name" label="直播标题" />
        <el-table-column prop="anchorName" label="主播昵称" />
        <el-table-column label="直播开始时间" class-name="numeric-cell">
          <template #default="{ row }">
            <span v-if="row">{{ $filters.unixToDate(row.startTime) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="直播结束时间" class-name="numeric-cell">
          <template #default="{ row }">
            <span v-if="row">{{ $filters.unixToDate(row.endTime) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="是否推荐" align="center">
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
        <el-table-column label="直播状态">
          <template #default="{ row }">
            <template v-if="row">
              <el-tag v-if="row.status == 'NEW'" type="primary">未开始</el-tag>
              <el-tag v-else-if="row.status == 'START'" type="success">直播中</el-tag>
              <el-tag v-else type="warning">已结束</el-tag>
            </template>
          </template>
        </el-table-column>
        <el-table-column align="right" label="操作">
          <template #default="{ row }">
            <router-link v-if="row" class="link-text" :to="liveDetailRoute(row)">查看</router-link>
          </template>
        </el-table-column>
      </el-table>

      <div class="mt_10 page" style="display: flex; justify-content: flex-end; margin: 20px 0">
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
  searchForm.pageSize = val;
  getStoreLives();
}

function changePageNumber(val) {
  searchForm.pageNumber = val;
  getStoreLives();
}

async function getStoreLives() {
  let result = await getLiveList(searchForm);
  if (result.success) {
    liveData.value = result.result.records;
    total.value = result.result.total;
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
.btns {
  margin-bottom: 10px;
  margin-top: 10px;
}
.page {
  margin-top: 20px;
}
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
:deep(.numeric-cell .cell) {
  font-variant-numeric: tabular-nums;
}
</style>
