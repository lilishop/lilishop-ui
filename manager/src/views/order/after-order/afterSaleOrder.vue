<template>
  <div class="search after-sale-order-page">
    <!-- 顶部筛选表单 -->
    <el-card shadow="never" class="mgmt-filter-card">
      <el-form
        ref="searchFormRef"
        :model="searchForm"
        label-width="72px"
        class="after-sale-search-form"
        @submit.prevent
        @keyup.enter="handleSearch"
      >
        <el-form-item label="关键字" prop="keywords">
          <el-input
            v-model="searchForm.keywords"
            placeholder="商品名称、订单编号"
            clearable
          />
        </el-form-item>
        <el-form-item label="订单编号" prop="orderSn">
          <el-input
            v-model="searchForm.orderSn"
            placeholder="请输入订单编号"
            clearable
          />
        </el-form-item>
        <el-form-item label="售后单号" prop="sn">
          <el-input
            v-model="searchForm.sn"
            placeholder="请输入售后单号"
            clearable
          />
        </el-form-item>
        <el-form-item v-if="!filterExpanded" class="after-sale-search-action">
          <el-button type="primary" class="search-btn" @click="handleSearch">搜索</el-button>
          <el-button @click="handleReset">重置</el-button>
          <el-button link type="primary" class="toggle-filter-btn" :aria-expanded="filterExpanded" @click="filterExpanded = true">
            展开更多
          </el-button>
        </el-form-item>

        <template v-if="filterExpanded">
          <el-form-item label="商家名称" prop="storeName">
            <el-input
              v-model="searchForm.storeName"
              placeholder="请输入商家名称"
              clearable
            />
          </el-form-item>
          <el-form-item label="会员名称" prop="memberName">
            <el-input
              v-model="searchForm.memberName"
              placeholder="请输入会员名称"
              clearable
            />
          </el-form-item>
          <el-form-item label="售后类型" prop="serviceType">
            <el-select
              v-model="searchForm.serviceType"
              placeholder="全部类型"
              clearable
            >
              <el-option label="退款" value="RETURN_MONEY" />
              <el-option label="退货" value="RETURN_GOODS" />
            </el-select>
          </el-form-item>
          <el-form-item label="申请时间" class="after-sale-date-item">
            <el-date-picker
              v-model="selectDate"
              type="datetimerange"
              value-format="YYYY-MM-DD HH:mm:ss"
              clearable
              range-separator="至"
              start-placeholder="开始时间"
              end-placeholder="结束时间"
              @change="selectDateRange"
            />
          </el-form-item>
          <el-form-item class="after-sale-search-action is-expanded">
            <el-button type="primary" class="search-btn" @click="handleSearch">搜索</el-button>
            <el-button @click="handleReset">重置</el-button>
            <el-button link type="primary" class="toggle-filter-btn" :aria-expanded="filterExpanded" @click="filterExpanded = false">
              收起
            </el-button>
          </el-form-item>
        </template>
      </el-form>
    </el-card>

    <!-- 售后单表格 -->
    <el-card shadow="never" class="table-card mt_10">
      <div class="mgmt-tab-bar">
        <el-tabs v-model="currentStatus" class="mgmt-tabs is-compact" @tab-click="onStatusTabClick">
          <el-tab-pane
            v-for="item in serviceStatusWithCount"
            :key="item.value"
            :label="item.title"
            :name="item.value"
          />
        </el-tabs>
        <span class="mgmt-total-count" aria-live="polite">
          共 <strong class="mgmt-total-num">{{ total }}</strong> 条售后单
        </span>
      </div>

      <el-table
        ref="table"
        v-loading="loading"
        border
        stripe
        :data="data"
        row-key="sn"
        empty-text="暂无售后单记录"
        style="width: 100%"
      >
        <!-- 售后单号 + 订单号 + 申请时间 -->
        <el-table-column label="售后 / 订单信息" min-width="185">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-cell-stack">
              <span class="mgmt-sn-primary mgmt-tabular" :title="row.sn">{{ row.sn || "-" }}</span>
              <span class="mgmt-cell-secondary mgmt-tabular" :title="row.orderSn || ''">
                订单：{{ row.orderSn || "-" }}
              </span>
              <span class="mgmt-cell-secondary mgmt-tabular">{{ row.createTime || "-" }}</span>
            </div>
          </template>
        </el-table-column>

        <!-- 商品信息 -->
        <el-table-column label="商品信息" min-width="220">
          <template #default="{ row }">
            <div v-if="row" class="goods-row">
              <el-image
                v-if="row.goodsImage"
                :src="row.goodsImage"
                :preview-src-list="[row.goodsImage]"
                preview-teleported
                lazy
                fit="cover"
                alt=""
                class="goods-thumb"
              />
              <div class="goods-info">
                <button
                  type="button"
                  class="goods-title link-btn"
                  :title="row.goodsName"
                  @click="linkTo(row.goodsId, row.skuId)"
                >
                  {{ row.goodsName || "-" }}
                </button>
                <span class="mgmt-cell-secondary mgmt-tabular">SPU：{{ row.goodsId || "-" }}</span>
              </div>
            </div>
          </template>
        </el-table-column>

        <!-- 会员信息 -->
        <el-table-column label="会员信息" min-width="135">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-cell-stack">
              <span class="mgmt-cell-primary" :title="row.memberName">{{ row.memberName || "-" }}</span>
              <span class="mgmt-cell-secondary mgmt-tabular" :title="String(row.memberId || '')">
                ID：{{ row.memberId || "-" }}
              </span>
            </div>
          </template>
        </el-table-column>

        <!-- 店铺名称 -->
        <el-table-column prop="storeName" label="店铺名称" min-width="105" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row" class="store-name">{{ row.storeName || "-" }}</span>
          </template>
        </el-table-column>

        <!-- 售后金额与类型 -->
        <el-table-column label="售后金额 / 类型" width="128" align="right">
          <template #default="{ row }">
            <div v-if="row" class="refund-stack">
              <span class="mgmt-money-out">{{ unitPrice(row.applyRefundPrice, "¥ ") }}</span>
              <el-tag :type="serviceTypeTagType(row.serviceType)" size="small" effect="plain">
                {{ serviceTypeText(row.serviceType) }}
              </el-tag>
            </div>
          </template>
        </el-table-column>

        <!-- 售后状态 -->
        <el-table-column label="售后状态" width="134" align="center">
          <template #default="{ row }">
            <el-tag
              v-if="row"
              :type="serviceStatusTagType(row.serviceStatus)"
              size="small"
              effect="light"
            >
              {{ serviceStatusText(row.serviceStatus) }}
            </el-tag>
          </template>
        </el-table-column>

        <!-- 操作 -->
        <el-table-column label="操作" fixed="right" align="center" width="74">
          <template #default="{ row }">
            <el-button v-if="row" link type="primary" class="mgmt-action-link" @click="detail(row)">
              查看
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 底部分页 -->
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
import { computed, onMounted, reactive, ref } from "vue";
import * as API_Order from "@/api/order";
import { unitPrice, customRouterPush } from "@/utils/filters";

defineOptions({ name: "after-sale-order" });

// 模板 ref（模板 ref="searchForm" 与 data 同名，改名 searchFormRef 避免互相覆盖）
const searchFormRef = ref(null);
// 模板 ref="table"
const table = ref(null);

const loading = ref(true);
const filterExpanded = ref(false);
const searchForm = reactive({
  pageNumber: 1,
  pageSize: 20,
  sort: "createTime",
  order: "desc",
  startDate: "",
  endDate: "",
  orderSn: "",
  memberName: "",
  serviceStatus: "",
  serviceType: "",
  storeName: "",
  sn: "",
  keywords: "",
});
const selectDate = ref(null);
const data = ref([]);
const total = ref(0);
const currentStatus = ref("");
const afterSaleNumData = ref({});

const serviceStatusWithCount = computed(() => {
  return [
    { title: "全部", value: "" },
    {
      title: `申请售后${afterSaleNumData.value.applyNum ? "(" + afterSaleNumData.value.applyNum + ")" : ""}`,
      value: "APPLY",
    },
    {
      title: `通过售后${afterSaleNumData.value.passNum ? "(" + afterSaleNumData.value.passNum + ")" : ""}`,
      value: "PASS",
    },
    {
      title: `拒绝售后${afterSaleNumData.value.refuseNum ? "(" + afterSaleNumData.value.refuseNum + ")" : ""}`,
      value: "REFUSE",
    },
    {
      title: `待收货${afterSaleNumData.value.buyerReturnNum ? "(" + afterSaleNumData.value.buyerReturnNum + ")" : ""}`,
      value: "BUYER_RETURN",
    },
    {
      title: `确认收货${afterSaleNumData.value.sellerConfirmNum ? "(" + afterSaleNumData.value.sellerConfirmNum + ")" : ""}`,
      value: "SELLER_CONFIRM",
    },
    {
      title: `完成售后${afterSaleNumData.value.completeNum ? "(" + afterSaleNumData.value.completeNum + ")" : ""}`,
      value: "COMPLETE",
    },
    {
      title: `卖家终止售后${afterSaleNumData.value.sellerTerminationNum ? "(" + afterSaleNumData.value.sellerTerminationNum + ")" : ""}`,
      value: "SELLER_TERMINATION",
    },
    {
      title: `买家取消售后${afterSaleNumData.value.buyerCancelNum ? "(" + afterSaleNumData.value.buyerCancelNum + ")" : ""}`,
      value: "BUYER_CANCEL",
    },
    {
      title: `等待平台退款${afterSaleNumData.value.waitRefundNum ? "(" + afterSaleNumData.value.waitRefundNum + ")" : ""}`,
      value: "WAIT_REFUND",
    },
  ];
});

function serviceTypeText(type) {
  const map = {
    RETURN_MONEY: "退款",
    RETURN_GOODS: "退货",
    EXCHANGE_GOODS: "换货",
  };
  return map[type] || type || "-";
}
function serviceTypeTagType(type) {
  const map = {
    RETURN_MONEY: "primary",
    RETURN_GOODS: "warning",
    EXCHANGE_GOODS: "success",
  };
  return map[type] || "info";
}
function serviceStatusText(status) {
  const map = {
    APPLY: "申请中",
    PASS: "通过售后",
    REFUSE: "拒绝售后",
    BUYER_RETURN: "买家退货，待卖家收货",
    SELLER_CONFIRM: "卖家确认收货",
    SELLER_TERMINATION: "卖家终止售后",
    BUYER_CANCEL: "买家取消售后",
    COMPLETE: "完成售后",
    WAIT_REFUND: "待平台退款",
  };
  return map[status] || status || "-";
}
function serviceStatusTagType(status) {
  const map = {
    APPLY: "primary",
    PASS: "info",
    REFUSE: "warning",
    BUYER_RETURN: "warning",
    SELLER_CONFIRM: "primary",
    SELLER_TERMINATION: "success",
    BUYER_CANCEL: "danger",
    COMPLETE: "success",
    WAIT_REFUND: "primary",
  };
  return map[status] || "info";
}
function init() {
  getDataList();
  getAfterSaleNumData();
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
  getAfterSaleNumData();
}
/** 重置筛选条件并重新查询售后列表与各状态计数。 */
function handleReset() {
  selectDate.value = null;
  searchForm.pageNumber = 1;
  searchForm.startDate = "";
  searchForm.endDate = "";
  searchForm.orderSn = "";
  searchForm.memberName = "";
  searchForm.serviceType = "";
  searchForm.storeName = "";
  searchForm.sn = "";
  searchForm.keywords = "";
  getDataList();
  getAfterSaleNumData();
}
function selectDateRange(v) {
  if (v && v.length === 2) {
    searchForm.startDate = v[0];
    searchForm.endDate = v[1];
  } else {
    searchForm.startDate = "";
    searchForm.endDate = "";
  }
}
function getDataList() {
  loading.value = true;
  API_Order.getAfterSaleOrderPage(searchForm)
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
function getAfterSaleNumData() {
  const { serviceStatus, ...searchParams } = searchForm;
  API_Order.getAfterSaleNumVO(searchParams).then((res) => {
    if (res && res.success) {
      afterSaleNumData.value = res.result || {};
    }
  });
}
function detail(v) {
  const sn = v.sn;
  customRouterPush({
    name: "after-order-detail",
    query: { sn: sn },
  });
}
function onStatusTabClick(tab) {
  serviceStatusClick(tab.paneName);
}
function serviceStatusClick(item) {
  currentStatus.value = item;
  searchForm.pageNumber = 1;
  if (item === "" || item === undefined) {
    delete searchForm.serviceStatus;
  } else {
    searchForm.serviceStatus = item;
  }
  getDataList();
  getAfterSaleNumData();
}

onMounted(() => {
  init();
});
</script>

<style lang="scss" scoped>
.after-sale-search-form {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  column-gap: 16px;
  align-items: start;

  > :deep(.el-form-item) {
    display: flex;
    width: auto;
    min-width: 0;
    margin-bottom: 16px;
  }

  :deep(.el-form-item__content) {
    flex: 1;
    min-width: 0;
  }

  :deep(.el-input),
  :deep(.el-select),
  :deep(.el-date-editor) {
    width: 100% !important;
    max-width: 100%;
    min-width: 0;
    box-sizing: border-box;
  }
}
.after-sale-date-item {
  grid-column: span 2;
}
.after-sale-search-action {
  :deep(.el-form-item__content) {
    margin-left: 0 !important;
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: 8px;
  }
  :deep(.el-button + .el-button) {
    margin-left: 0;
  }
  &.is-expanded {
    grid-column: -2 / -1;
  }
}
.toggle-filter-btn {
  padding: 4px 2px;
  font-weight: 400;
}
.goods-row {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  min-width: 0;
}
.goods-thumb {
  width: 48px;
  height: 48px;
  border-radius: 6px;
  border: 1px solid #e4e7ed;
  background: #fafafa;
  flex: none;
}
.goods-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
  flex: 1;
}
.goods-title {
  color: #409eff;
  font-size: 13px;
  line-height: 1.4;
  cursor: pointer;
  text-decoration: none;
  text-align: left;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;

  &:hover {
    color: #66b1ff;
    text-decoration: underline;
  }

  &:focus-visible {
    outline: 2px solid #409eff;
    outline-offset: 2px;
    border-radius: 2px;
  }
}
.link-btn {
  padding: 0;
  border: 0;
  background: transparent;
  font-family: inherit;
}
.store-name {
  color: #303133;
}
.refund-stack {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
}

@media (max-width: 1199px) {
  .after-sale-search-form {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 767px) {
  .after-sale-search-form {
    grid-template-columns: 1fr;
  }
  .after-sale-date-item,
  .after-sale-search-action.is-expanded {
    grid-column: span 1;
  }
}
</style>
