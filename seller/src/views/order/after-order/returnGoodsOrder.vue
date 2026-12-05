<template>
  <div class="search">
    <el-card shadow="never" class="mgmt-filter-card">
      <el-form
        ref="searchFormRef"
        :model="searchForm"
        label-width="76px"
        @submit.prevent="handleSearch"
      >
        <el-row :gutter="16">
          <el-col :xs="24" :sm="12" :md="8" :lg="6">
            <el-form-item label="关键字" prop="keywords">
              <el-input
                v-model="searchForm.keywords"
                placeholder="商品名称、订单编号"
                clearable
                @keyup.enter="handleSearch"
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="6">
            <el-form-item label="订单编号" prop="orderSn">
              <el-input
                v-model="searchForm.orderSn"
                placeholder="请输入订单编号"
                clearable
                @keyup.enter="handleSearch"
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="6">
            <el-form-item label="售后单号" prop="sn">
              <el-input
                v-model="searchForm.sn"
                placeholder="请输入售后单号"
                clearable
                @keyup.enter="handleSearch"
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="6">
            <el-form-item label="商家名称" prop="storeName">
              <el-input
                v-model="searchForm.storeName"
                placeholder="请输入商家名称"
                clearable
                @keyup.enter="handleSearch"
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="6">
            <el-form-item label="会员名称" prop="memberName">
              <el-input
                v-model="searchForm.memberName"
                placeholder="请输入会员名称"
                clearable
                @keyup.enter="handleSearch"
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="10">
            <el-form-item label="申请时间">
              <el-date-picker
                v-model="selectDate"
                type="datetimerange"
                value-format="YYYY-MM-DD HH:mm:ss"
                clearable
                start-placeholder="开始时间"
                end-placeholder="结束时间"
                @change="selectDateRange"
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :md="8" :lg="8">
            <el-form-item class="form-actions">
              <el-button type="primary" class="search-btn" @click="handleSearch">搜索</el-button>
              <el-button @click="handleReset">重置</el-button>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <el-card shadow="never" class="mt_10">
      <div class="mgmt-tab-bar">
        <el-tabs v-model="currentStatus" class="mgmt-tabs is-compact" @tab-click="onStatusTabClick">
          <el-tab-pane
            v-for="item in serviceStatusWithCount"
            :key="item.value"
            :label="item.title"
            :name="item.value"
          />
        </el-tabs>
        <span class="mgmt-total-count">共 <span class="mgmt-total-num">{{ total }}</span> 条记录</span>
      </div>

      <el-table
        ref="table"
        v-loading="loading"
        border
        stripe
        :data="data"
        empty-text="暂无退货单记录"
        style="width: 100%"
      >
        <el-table-column prop="sn" label="售后服务单号" min-width="160" show-overflow-tooltip>
          <template #default="{ row }">
            <span class="mgmt-sn-primary mgmt-tabular">{{ row?.sn || "-" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="orderSn" label="订单编号" min-width="160" show-overflow-tooltip>
          <template #default="{ row }">
            <span class="mgmt-num-text is-muted">{{ row?.orderSn || "-" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="商品" min-width="300">
          <template #default="{ row }">
            <div v-if="row" style="margin-top: 5px; height: 80px; display: flex">
              <div>
                <img
                  :src="row.goodsImage"
                  :alt="row.goodsName ? `${row.goodsName} 商品图` : '商品图片'"
                  width="60"
                  height="60"
                  loading="lazy"
                  style="width: 60px; height: 60px; margin-top: 3px; object-fit: cover; border-radius: 4px"
                />
              </div>
              <div style="margin-left: 13px; min-width: 0">
                <div class="div-zoom">
                  <button type="button" class="link-text link-btn" @click="linkTo(row.goodsId, row.skuId)">{{ row.goodsName }}</button>
                </div>
                <div class="mgmt-cell-secondary mgmt-tabular" style="margin-top: 5px">
                  SPU编码: {{ row.goodsId }}
                </div>
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="memberId" label="会员ID" min-width="120" show-overflow-tooltip>
          <template #default="{ row }">
            <span class="mgmt-num-text is-muted">{{ row?.memberId || "-" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="memberName" label="会员名称" width="140" show-overflow-tooltip />
        <el-table-column prop="storeName" label="店铺名称" width="110" show-overflow-tooltip />
        <el-table-column label="售后金额" width="120" align="right">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-money-out">¥{{ formatMoney(row.applyRefundPrice) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="售后状态" width="180" align="center">
          <template #default="{ row }">
            <el-tag
              v-if="row"
              :type="serviceStatusTagType(row.serviceStatus)"
              effect="plain"
            >
              {{ serviceStatusText(row.serviceStatus) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="申请时间" width="180">
          <template #default="{ row }">
            <span class="mgmt-time-text">{{ row?.createTime || "-" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" fixed="right" align="center" width="90">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-row-actions">
              <a
                class="link-text mgmt-action-link"
                :href="afterSaleDetailHref(row)"
                @click="handleDetailClick($event, row)"
              >查看</a>
            </div>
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
    </el-card>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { useTable } from "@/utils/useTable";
import { useRoute, useRouter } from "vue-router";
import * as API_Order from "@/api/order";
import { formatMoney } from "@lilishop/shared/utils/formatters";
import { customRouterPush } from "@/utils/filters";

defineOptions({ name: "after-sale-order" });

const route = useRoute();
const router = useRouter();

const { loading, data, total, searchForm, getDataList, resetSearch } = useTable(API_Order.getAfterSaleOrderPage, {
  pageSize: 20,
  immediate: false,
  form: {
    sort: "createTime",
    order: "desc",
    startDate: "",
    endDate: "",
    serviceType: "RETURN_GOODS",
    orderSn: "",
    memberName: "",
    serviceStatus: "",
    storeName: "",
    sn: "",
    keywords: "",
  },
});
const selectDate = ref(null);
const currentStatus = ref("");
const afterSaleNumData = ref({});

// searchFormRef：模板 ref 改名避免与顶层变量互相覆盖（原 ref="searchForm" 未被使用）
const searchFormRef = ref(null);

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
  searchForm.pageSize = 20;
  getDataList();
  getAfterSaleNumData();
}
function handleReset() {
  selectDate.value = null;
  currentStatus.value = "";
  resetSearch();
  getAfterSaleNumData();
}
function selectDateRange(v) {
  if (v) {
    searchForm.startDate = v[0];
    searchForm.endDate = v[1];
  } else {
    searchForm.startDate = "";
    searchForm.endDate = "";
  }
}
function getAfterSaleNumData() {
  const { serviceStatus, ...searchParams } = searchForm;
  API_Order.getAfterSaleNumVO(searchParams).then((res) => {
    if (res.success) {
      afterSaleNumData.value = res.result;
    }
  });
}
/** 生成售后详情真实路由地址，支持新标签页打开。 */
function afterSaleDetailHref(v) {
  return router.resolve({ name: "return-goods-order-detail", query: { sn: v.sn } }).href;
}

/** 普通左键沿用 customRouterPush，修饰键或中键交由浏览器原生打开。 */
function handleDetailClick(event, row) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
    return;
  }
  event.preventDefault();
  detail(row);
}

function detail(v) {
  const sn = v.sn;
  customRouterPush({
    name: "return-goods-order-detail",
    query: { sn: sn },
  });
}
function onStatusTabClick(tab) {
  serviceStatusClick(tab.paneName);
}
function serviceStatusClick(item) {
  currentStatus.value = item;
  if (item === "" || item === undefined) {
    delete searchForm.serviceStatus;
  } else {
    searchForm.serviceStatus = item;
  }
  const nextQuery = { ...route.query };
  if (!currentStatus.value) {
    delete nextQuery.serviceStatus;
  } else {
    nextQuery.serviceStatus = currentStatus.value;
  }
  router.replace({ query: nextQuery }).catch(() => {});
  getDataList();
  getAfterSaleNumData();
}

onMounted(() => {
  const status = route.query.serviceStatus;
  if (status) {
    currentStatus.value = status;
    searchForm.serviceStatus = status;
  }
  init();
});
</script>

<style lang="scss" scoped>
.order-tab {
  :deep(.el-tabs__item) {
    font-size: 14px;
  }
}

.numeric-value,
:deep(.numeric-cell .cell) {
  font-variant-numeric: tabular-nums;
}

.link-text {
  color: #409eff;
  cursor: pointer;
  text-decoration: none;

  &:hover {
    color: #2563eb;
    text-decoration: underline;
  }

  &:focus-visible {
    outline: 2px solid #315efb;
    outline-offset: 2px;
    border-radius: 3px;
  }
}

.link-btn {
  padding: 0;
  border: 0;
  background: transparent;
  font: inherit;
  text-align: left;
}

.mt_10 {
  margin-top: 10px;
}
</style>
