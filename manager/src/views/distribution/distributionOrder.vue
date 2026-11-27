<template>
  <div class="search">
    <el-card shadow="never" class="mgmt-filter-card">
      <el-form
        ref="searchFormRef"
        :model="searchForm"
        label-width="72px"
        @keyup.enter="handleSearch"
      >
        <el-row :gutter="12">
          <el-col :span="6">
            <el-form-item label="订单编号" prop="orderSn">
              <el-input v-model="searchForm.orderSn" placeholder="请输入订单编号" clearable />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="分销员" prop="distributionName">
              <el-input v-model="searchForm.distributionName" placeholder="请输入分销员名称" clearable />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="店铺名称">
              <el-select
                v-model="searchForm.storeId"
                placeholder="全部店铺"
                filterable
                remote
                :remote-method="searchChange"
                clearable
              >
                <el-option
                  v-for="item in shopList"
                  :key="item.id"
                  :label="item.storeName"
                  :value="item.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="订单时间">
              <el-date-picker
                v-model="timeRange"
                type="daterange"
                value-format="YYYY-MM-DD"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="12" class="mt_10">
          <el-col :span="24" class="mgmt-filter-actions filter-actions-right">
            <el-button type="primary" @click="handleSearch">搜索</el-button>
            <el-button @click="handleReset">重置</el-button>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <el-card shadow="never" class="mt_10">
      <div class="order-tab-bar">
        <el-tabs v-model="currentStatus" class="status-tabs" @tab-change="onStatusTabChange">
          <el-tab-pane label="全部" name="ALL" />
          <el-tab-pane label="未完成" name="NO_COMPLETED" />
          <el-tab-pane label="完成" name="COMPLETE" />
          <el-tab-pane label="退款" name="REFUND" />
        </el-tabs>
        <span class="mgmt-total-count">
          共 <span class="mgmt-total-num">{{ formatInteger(total) }}</span> 笔订单
        </span>
      </div>

      <el-table
        ref="table"
        v-loading="loading"
        border
        stripe
        row-key="id"
        :data="data"
        empty-text="暂无分销订单"
        style="width: 100%"
      >
        <el-table-column label="订单与客户" min-width="210">
          <template #default="{ row }">
            <div v-if="row" class="info-stack">
              <div class="mgmt-cell-primary mgmt-tabular text-ellipsis" :title="row.orderSn">
                {{ row.orderSn || "—" }}
              </div>
              <div class="mgmt-cell-sub text-ellipsis" :title="row.storeName">
                店铺：{{ row.storeName || "—" }}
              </div>
              <div class="mgmt-cell-sub text-ellipsis" :title="`${row.memberName || ''} ${row.memberId || ''}`">
                客户：{{ row.memberName || "—" }}
              </div>
            </div>
          </template>
        </el-table-column>

        <el-table-column label="商品信息" min-width="210">
          <template #default="{ row }">
            <div v-if="row" class="goods-msg">
              <el-image
                v-if="row.image"
                :src="row.image"
                :preview-src-list="[row.image]"
                fit="cover"
                preview-teleported
                class="goods-thumb"
              />
              <span v-else class="goods-thumb-empty">无图</span>
              <div class="goods-info">
                <div class="mgmt-cell-primary goods-name" :title="row.goodsName">{{ row.goodsName || "—" }}</div>
                <div class="mgmt-cell-sub mgmt-tabular">数量：×{{ row.num ?? 0 }}</div>
              </div>
            </div>
          </template>
        </el-table-column>

        <el-table-column label="分销员" min-width="150">
          <template #default="{ row }">
            <div v-if="row" class="info-stack">
              <div class="text-ellipsis" :title="`一级：${row.distributionName || '—'} (${row.distributionId || '—'})`">
                <span class="level-tag">一级</span>{{ row.distributionName || "—" }}
              </div>
              <div class="mgmt-cell-sub text-ellipsis" :title="`二级：${row.inviteDistributionName || '—'} (${row.inviteDistributionId || '—'})`">
                <span class="level-tag">二级</span>{{ row.inviteDistributionName || "—" }}
              </div>
            </div>
          </template>
        </el-table-column>

        <el-table-column label="佣金明细" width="144" align="right">
          <template #default="{ row }">
            <div v-if="row" class="commission-stack mgmt-tabular">
              <div>一级 <span class="mgmt-amount-strong">{{ formatCommission(row.directCommission) }}</span></div>
              <div class="mgmt-cell-sub">二级 {{ formatCommission(row.inviteCommission) }}</div>
            </div>
          </template>
        </el-table-column>

        <el-table-column label="状态" width="88" align="center">
          <template #default="{ row }">
            <el-tag v-if="row" size="small" effect="light" :type="filterStatusTagType(row.distributionOrderStatus)">
              {{ filterStatus(row.distributionOrderStatus) }}
            </el-tag>
          </template>
        </el-table-column>

        <el-table-column prop="createTime" label="创建时间" width="166" align="center">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-tabular mgmt-cell-sub">{{ row.createTime || "—" }}</span>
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
  </div>
</template>

<script setup>
import { ref, reactive, watch, onMounted } from "vue";
import { useRoute } from "vue-router";
import { getDistributionOrder } from "@/api/distribution";
import { getShopListData } from "@/api/shops";
import { unixToDate, unitPrice } from "@/utils/filters";
import { formatInteger } from "@/utils/formatters";

defineOptions({ name: "distributionOrder" });

const route = useRoute();

const searchFormRef = ref(null);
const table = ref(null);

const timeRange = ref([]);
const shopList = ref([]);
const distributionId = ref(route.query.id);
const currentStatus = ref("ALL");
const loading = ref(true);
const searchForm = reactive({
  pageNumber: 1,
  pageSize: 20,
  sort: "create_time",
  order: "desc",
  orderSn: "",
  distributionName: "",
  storeId: "",
  distributionOrderStatus: "",
});
const data = ref([]);
const total = ref(0);

watch(
  () => route.query,
  (query) => {
    distributionId.value = query.id ? query.id : undefined;
    getDataList();
  }
);

function init() {
  getDataList();
  getShopList();
}
function onStatusTabChange(name) {
  currentStatus.value = name;
  searchForm.distributionOrderStatus = name === "ALL" ? "" : name;
  searchForm.pageNumber = 1;
  getDataList();
}
function changePage() {
  getDataList();
}
function changePageSize() {
  searchForm.pageNumber = 1;
  getDataList();
}
function handleSearch() {
  searchForm.pageNumber = 1;
  getDataList();
}
/** 重置筛选条件并重新查询第 1 页（保持当前状态 Tab）。 */
function handleReset() {
  searchForm.orderSn = "";
  searchForm.distributionName = "";
  searchForm.storeId = "";
  timeRange.value = [];
  searchForm.pageNumber = 1;
  getDataList();
}
function getDataList() {
  if (distributionId.value) {
    searchForm.distributionId = distributionId.value;
  } else {
    delete searchForm.distributionId;
  }
  loading.value = true;
  if (timeRange.value && timeRange.value[0] && timeRange.value[1]) {
    const startTime = new Date(timeRange.value[0]).getTime();
    const endTime = new Date(timeRange.value[1]).getTime();
    searchForm.startTime = unixToDate(startTime / 1000);
    searchForm.endTime = unixToDate(endTime / 1000);
  } else {
    searchForm.startTime = null;
    searchForm.endTime = null;
  }
  getDistributionOrder(searchForm)
    .then((res) => {
      if (res && res.success) {
        data.value = res.result.records || [];
        total.value = res.result.total || 0;
      }
    })
    .finally(() => {
      loading.value = false;
    });
}
function getShopList(val) {
  const params = {
    pageNumber: 1,
    pageSize: 20,
    storeName: val || "",
  };
  getShopListData(params).then((res) => {
    if (res && res.result) {
      shopList.value = res.result.records || [];
    }
  });
}
function searchChange(val) {
  getShopList(val);
}
function filterStatus(status) {
  if (status === "COMPLETE") return "完成";
  if (status === "REFUND") return "退款";
  return "未完成";
}
function filterStatusTagType(status) {
  if (status === "COMPLETE") return "success";
  if (status === "REFUND") return "danger";
  return "warning";
}
function formatCommission(amount) {
  if (amount === null || amount === undefined || amount === "") {
    return "—";
  }
  return unitPrice(amount, "￥");
}

onMounted(() => {
  init();
});
</script>

<style scoped lang="scss">
.filter-actions-right {
  justify-content: flex-end;
}

.order-tab-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--el-border-color-lighter);
  margin-bottom: 12px;
}

.status-tabs {
  flex: 1;

  :deep(.el-tabs__header) {
    margin-bottom: 0;
  }

  :deep(.el-tabs__nav-wrap::after) {
    display: none;
  }

  :deep(.el-tabs__item:focus),
  :deep(.el-tabs__item:focus-visible) {
    outline: none !important;
    box-shadow: none !important;
  }
}

.info-stack,
.commission-stack {
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 12px;
}

.text-ellipsis {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.level-tag {
  display: inline-block;
  margin-right: 4px;
  color: var(--el-text-color-secondary);
}

.goods-msg {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.goods-thumb,
.goods-thumb-empty {
  width: 44px;
  height: 44px;
  border-radius: 4px;
  flex-shrink: 0;
  border: 1px solid var(--el-border-color-lighter);
}

.goods-thumb-empty {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: #f5f7fa;
  color: var(--el-text-color-placeholder);
  font-size: 11px;
}

.goods-info {
  min-width: 0;
  flex: 1;
}

.goods-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
