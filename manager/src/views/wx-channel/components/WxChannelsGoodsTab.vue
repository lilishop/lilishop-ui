<template>
  <div class="wx-channel-goods">
    <el-form :model="searchForm" label-width="76px" class="mgmt-filter-card" @submit.prevent="handleSearch">
      <el-row :gutter="16">
        <el-col :xs="24" :sm="12" :md="8" :lg="6">
          <el-form-item label="商品名称" prop="goodsName">
            <el-input
              v-model="searchForm.goodsName"
              placeholder="请输入商品名称"
              clearable
              @keyup.enter="handleSearch"
            />
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8" :lg="6">
          <el-form-item label="状态" prop="status">
            <el-select v-model="searchForm.status" clearable placeholder="全部">
              <el-option v-for="item in statusList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :xs="24" :sm="24" :md="8" :lg="12">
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

    <el-table v-loading="loading" border stripe :data="data" empty-text="暂无视频号商品" style="width: 100%">
      <el-table-column label="商品图片" width="90" align="center">
        <template #default="{ row }">
          <el-image
            v-if="row"
            :src="row.goodsImage || ''"
            fit="cover"
            lazy
            class="wx-goods-thumb"
          />
        </template>
      </el-table-column>
      <el-table-column prop="goodsName" label="商品名称" min-width="220" show-overflow-tooltip />
      <el-table-column prop="storeName" label="店铺" min-width="160" show-overflow-tooltip />
      <el-table-column prop="categoryName" label="分类" min-width="160" show-overflow-tooltip />
      <el-table-column label="销售价" width="110" align="right">
        <template #default="{ row }">
          <span class="mgmt-num-text">{{ formatPriceCell(row?.costPrice) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="视频号价" width="110" align="right">
        <template #default="{ row }">
          <span class="mgmt-num-text">{{ formatPriceCell(row?.channelPrice) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="库存" width="100" align="right">
        <template #default="{ row }">
          <span class="mgmt-num-text">{{ formatInteger(row?.stock) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="状态" width="110" align="center">
        <template #default="{ row }">
          <el-tag v-if="row" :type="statusTagType(row.status)">{{ statusLabel(row.status) }}</el-tag>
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
import { getWxChannelsGoodsPage } from "@/api/index";
import ListActionBar from "@/components/list-action-bar.vue";
import { formatInteger, formatMoney } from "@/utils/formatters";

defineOptions({ name: "WxChannelsGoodsTab" });

const statusList = ref([
  { label: "已通过", value: "APPROVED" },
  { label: "审核中", value: "PENDING" },
  { label: "已拒绝", value: "REJECTED" },
]);
const loading = ref(false);
const total = ref(0);
const data = ref([]);
const searchForm = reactive({
  goodsName: "",
  status: "",
  pageNumber: 1,
  pageSize: 20,
});

function formatPriceCell(val) {
  if (val === null || val === undefined || val === "") return "-";
  return `¥${formatMoney(val)}`;
}
function statusLabel(val) {
  const map = { APPROVED: "已通过", PENDING: "审核中", REJECTED: "已拒绝" };
  return map[val] || val || "-";
}
function statusTagType(val) {
  const map = { APPROVED: "success", PENDING: "warning", REJECTED: "danger" };
  return map[val] || "info";
}
function handleSearch() {
  searchForm.pageNumber = 1;
  loadPage();
}
function handleReset() {
  searchForm.goodsName = "";
  searchForm.status = "";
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
  getWxChannelsGoodsPage({ ...searchForm })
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

onMounted(() => {
  loadPage();
});
</script>

<style scoped lang="scss">
.wx-goods-thumb {
  width: 48px;
  height: 48px;
  border-radius: 4px;
  display: block;
  margin: 0 auto;
}
</style>
