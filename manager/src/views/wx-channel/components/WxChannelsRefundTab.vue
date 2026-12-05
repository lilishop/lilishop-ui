<template>
  <div class="wx-channel-refund">
    <el-form :model="searchForm" label-width="76px" class="mgmt-filter-card" @submit.prevent="handleSearch">
      <el-row :gutter="16">
        <el-col :xs="24" :sm="12" :md="8" :lg="6">
          <el-form-item label="退单编号" prop="channelRefundSn">
            <el-input v-model="searchForm.channelRefundSn" placeholder="视频号退单编号" clearable @keyup.enter="handleSearch" />
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="6">
          <el-form-item label="订单编号" prop="channelOrderSn">
            <el-input v-model="searchForm.channelOrderSn" placeholder="视频号订单编号" clearable @keyup.enter="handleSearch" />
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="6">
          <el-form-item label="会员昵称" prop="memberNickName">
            <el-input v-model="searchForm.memberNickName" placeholder="请输入会员昵称" clearable @keyup.enter="handleSearch" />
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="6">
          <el-form-item label="商品名称" prop="goodsName">
            <el-input v-model="searchForm.goodsName" placeholder="请输入商品名称" clearable @keyup.enter="handleSearch" />
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="6">
          <el-form-item label="状态" prop="status">
            <el-input v-model="searchForm.status" placeholder="退单状态" clearable @keyup.enter="handleSearch" />
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="6">
          <el-form-item label="场景" prop="scene">
            <el-select v-model="searchForm.scene" clearable placeholder="全部">
              <el-option v-for="item in sceneList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="6">
          <el-form-item label="时间">
            <el-date-picker
              v-model="selectDate"
              type="daterange"
              value-format="YYYY-MM-DD"
              clearable
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              @change="selectDateRange"
            />
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="6">
          <el-form-item class="form-actions">
            <el-button type="primary" class="search-btn" :loading="loading" @click="handleSearch">搜索</el-button>
            <el-button @click="handleReset">重置</el-button>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>

    <ListActionBar>
      <template #right>
        <span class="mgmt-total-count">共 <span class="mgmt-total-num">{{ total }}</span> 条记录</span>
      </template>
    </ListActionBar>

    <el-table v-loading="loading" border stripe :data="data" empty-text="暂无视频号退单" style="width: 100%">
      <el-table-column prop="channelRefundSn" label="视频号退单编号" min-width="200" show-overflow-tooltip>
        <template #default="{ row }">
          <span class="mgmt-sn-primary mgmt-tabular">{{ row?.channelRefundSn || "-" }}</span>
        </template>
      </el-table-column>
      <el-table-column prop="channelOrderSn" label="视频号订单编号" min-width="200" show-overflow-tooltip>
        <template #default="{ row }">
          <span class="mgmt-num-text is-muted">{{ row?.channelOrderSn || "-" }}</span>
        </template>
      </el-table-column>
      <el-table-column prop="memberNickName" label="会员昵称" min-width="140" show-overflow-tooltip />
      <el-table-column label="退款金额" width="120" align="right">
        <template #default="{ row }">
          <span v-if="hasValue(row?.amount)" class="mgmt-money-out">¥{{ formatMoney(row.amount) }}</span>
          <span v-else class="mgmt-empty-dash">-</span>
        </template>
      </el-table-column>
      <el-table-column label="退单状态" width="130" align="center">
        <template #default="{ row }">
          <el-tag v-if="row && row.status" type="primary">{{ row.status }}</el-tag>
          <span v-else-if="row" class="mgmt-empty-dash">-</span>
        </template>
      </el-table-column>
      <el-table-column label="下单场景" width="110" align="center">
        <template #default="{ row }">
          <el-tag v-if="row" :type="sceneTagType(row.scene)">{{ sceneLabel(row.scene) }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="创建时间" width="170">
        <template #default="{ row }">
          <span class="mgmt-time-text">{{ row?.createTime || "-" }}</span>
        </template>
      </el-table-column>
    </el-table>

    <div class="mt_10 mgmt-pagination-wrap">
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
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from "vue";
import { getWxChannelsRefundPage } from "@/api/index";
import ListActionBar from "@/components/list-action-bar.vue";
import { formatMoney } from "@/utils/formatters";

defineOptions({ name: "WxChannelsRefundTab" });

const sceneList = ref([
  { label: "直播", value: "LIVE" },
  { label: "橱窗", value: "WINDOW" },
]);
const loading = ref(false);
const total = ref(0);
const data = ref([]);
const selectDate = ref(null);
const searchForm = reactive({
  channelRefundSn: "",
  channelOrderSn: "",
  memberNickName: "",
  goodsName: "",
  status: "",
  scene: "",
  startTime: null,
  endTime: null,
  pageNumber: 1,
  pageSize: 20,
});

onMounted(() => {
  loadPage();
});

function hasValue(val) {
  return val !== null && val !== undefined && val !== "";
}
function sceneLabel(val) {
  const map = { LIVE: "直播", WINDOW: "橱窗" };
  return map[val] || val || "-";
}
function sceneTagType(val) {
  const map = { LIVE: "warning", WINDOW: "primary" };
  return map[val] || "info";
}
function selectDateRange(v) {
  if (!v || v.length !== 2) {
    searchForm.startTime = null;
    searchForm.endTime = null;
    return;
  }
  const start = v[0] ? new Date(`${v[0]}T00:00:00`).getTime() : null;
  const end = v[1] ? new Date(`${v[1]}T23:59:59`).getTime() : null;
  searchForm.startTime = Number.isFinite(start) ? start : null;
  searchForm.endTime = Number.isFinite(end) ? end : null;
}
function handleSearch() {
  searchForm.pageNumber = 1;
  loadPage();
}
function handleReset() {
  searchForm.channelRefundSn = "";
  searchForm.channelOrderSn = "";
  searchForm.memberNickName = "";
  searchForm.goodsName = "";
  searchForm.status = "";
  searchForm.scene = "";
  searchForm.startTime = null;
  searchForm.endTime = null;
  selectDate.value = null;
  searchForm.pageNumber = 1;
  loadPage();
}
function changePage(pageNumber) {
  searchForm.pageNumber = pageNumber;
  loadPage();
}
function changePageSize(pageSize) {
  searchForm.pageSize = pageSize;
  searchForm.pageNumber = 1;
  loadPage();
}
function loadPage() {
  loading.value = true;
  const params = { ...searchForm };
  Object.keys(params).forEach((k) => {
    if (params[k] === null || params[k] === "" || params[k] === undefined) delete params[k];
  });
  getWxChannelsRefundPage(params)
    .then((res) => {
      if (res && res.success) {
        const page = res.result || {};
        data.value = Array.isArray(page.records) ? page.records : [];
        total.value = Number(page.total || 0);
      }
    })
    .finally(() => {
      loading.value = false;
    });
}
</script>
