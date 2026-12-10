<template>
  <div class="search after-sale-order-page">
    <!-- 顶部筛选表单 -->
    <el-card shadow="never" class="search-card">
      <el-form
        ref="searchFormRef"
        :model="searchForm"
        label-width="72px"
        class="after-sale-search-form"
        @submit.prevent
        @keyup.enter="handleSearch"
      >
        <el-form-item label="售后单号" prop="sn">
          <el-input v-model="searchForm.sn" placeholder="请输入售后单号" clearable />
        </el-form-item>
        <el-form-item label="订单编号" prop="orderSn">
          <el-input v-model="searchForm.orderSn" placeholder="请输入订单编号" clearable />
        </el-form-item>
        <el-form-item label="商品名称" prop="keywords">
          <el-input v-model="searchForm.keywords" placeholder="请输入商品名称关键字" clearable />
        </el-form-item>

        <template v-if="filterExpanded">
          <el-form-item label="店铺名称" prop="storeName">
            <el-input v-model="searchForm.storeName" placeholder="请输入店铺名称" clearable />
          </el-form-item>
          <el-form-item label="会员名称" prop="memberName">
            <el-input v-model="searchForm.memberName" placeholder="请输入会员名称" clearable />
          </el-form-item>
          <el-form-item label="售后类型" prop="serviceType">
            <el-select v-model="searchForm.serviceType" placeholder="全部类型" clearable>
              <el-option label="仅退款" value="RETURN_MONEY" />
              <el-option label="退货退款" value="RETURN_GOODS" />
            </el-select>
          </el-form-item>
          <el-form-item label="申请时间" class="after-sale-date-item">
            <el-date-picker
              v-model="selectDate"
              type="datetimerange"
              value-format="YYYY-MM-DD HH:mm:ss"
              :shortcuts="dateShortcuts"
              clearable
              range-separator="至"
              start-placeholder="开始时间"
              end-placeholder="结束时间"
              @change="selectDateRange"
            />
          </el-form-item>
        </template>

        <el-form-item class="after-sale-search-action" label-width="0">
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button @click="handleReset">重置</el-button>
          <el-button link type="primary" class="toggle-filter-btn" :aria-expanded="filterExpanded" @click="filterExpanded = !filterExpanded">
            {{ filterExpanded ? "收起筛选" : activeHiddenFilterCount ? `更多筛选 (${activeHiddenFilterCount})` : "更多筛选" }}
          </el-button>
        </el-form-item>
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
        class="mt_10"
        style="width: 100%"
      >
        <!-- 售后单号 + 订单号 + 申请时间 -->
        <el-table-column label="售后 / 订单信息" min-width="220">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-cell-stack">
              <div class="sn-inline-row">
                <button type="button" class="sn-link mgmt-tabular" :title="row.sn" @click="detail(row)">
                  {{ row.sn || "—" }}
                </button>
                <button v-if="row.sn" type="button" class="copy-text-btn" @click.stop="copyText(row.sn, '售后单号')">
                  复制
                </button>
              </div>
              <div class="order-sn-row mgmt-tabular">
                <span class="sub-label">订单：</span>
                <button
                  v-if="row.orderSn"
                  type="button"
                  class="order-link"
                  :title="`查看订单 ${row.orderSn}`"
                  @click.stop="viewOrder(row.orderSn)"
                >
                  {{ row.orderSn }}
                </button>
                <span v-else>—</span>
              </div>
              <span class="mgmt-cell-secondary mgmt-tabular">{{ row.createTime || "—" }}</span>
            </div>
          </template>
        </el-table-column>

        <!-- 商品信息 -->
        <el-table-column label="商品信息" min-width="260">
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
                  {{ row.goodsName || "—" }}
                </button>
                <div class="goods-sub-line">
                  <span class="mgmt-tabular">数量：× {{ row.num || 1 }}</span>
                  <span v-if="row.reason" class="reason-sep">·</span>
                  <span v-if="row.reason" class="reason-text" :title="row.reason">原因：{{ row.reason }}</span>
                </div>
              </div>
            </div>
          </template>
        </el-table-column>

        <!-- 买家 / 店铺 -->
        <el-table-column label="买家 / 店铺" min-width="165">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-cell-stack">
              <span class="mgmt-cell-primary" :title="row.memberName">{{ row.memberName || "—" }}</span>
              <span class="mgmt-cell-secondary mgmt-tabular" :title="String(row.memberId || '')">
                ID：{{ row.memberId || "—" }}
              </span>
              <span class="mgmt-cell-secondary" :title="row.storeName || ''">
                店铺：{{ row.storeName || "—" }}
              </span>
            </div>
          </template>
        </el-table-column>

        <!-- 售后金额与类型 -->
        <el-table-column label="退款金额 / 类型" width="146" align="right">
          <template #default="{ row }">
            <div v-if="row" class="refund-stack">
              <span class="refund-amount mgmt-tabular">
                ¥{{ unitPrice(displayRefundPrice(row)) }}
              </span>
              <span v-if="hasActualDiff(row)" class="refund-sub-amount mgmt-tabular">
                申请 ¥{{ unitPrice(row.applyRefundPrice) }}
              </span>
              <span class="service-type-text">{{ serviceTypeText(row.serviceType) }}</span>
            </div>
          </template>
        </el-table-column>

        <!-- 售后状态 -->
        <el-table-column label="售后状态" width="150" align="center">
          <template #default="{ row }">
            <span v-if="row" :class="['status-indicator', `is-${serviceStatusTone(row.serviceStatus)}`]">
              <span class="status-dot" />
              <span>{{ serviceStatusText(row.serviceStatus) }}</span>
            </span>
          </template>
        </el-table-column>

        <!-- 操作 -->
        <el-table-column label="操作" fixed="right" align="center" width="76">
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
import { useRouter } from "vue-router";
import * as API_Order from "@/api/order";
import { ElMessage } from "element-plus";
import { unitPrice, customRouterPush } from "@/utils/filters";

defineOptions({ name: "after-sale-order" });

const router = useRouter();
const searchFormRef = ref(null);
const table = ref(null);

const loading = ref(true);
const filterExpanded = ref(false);
let listRequestSeq = 0;
let countRequestSeq = 0;

/** 构造相对今天的快捷时间范围 */
function buildDateRange(daysAgo) {
  const end = new Date();
  end.setHours(23, 59, 59, 0);
  const start = new Date();
  start.setDate(start.getDate() - daysAgo);
  start.setHours(0, 0, 0, 0);
  return [start, end];
}

const dateShortcuts = [
  { text: "今天", value: () => buildDateRange(0) },
  { text: "近7天", value: () => buildDateRange(6) },
  { text: "近30天", value: () => buildDateRange(29) },
];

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

/** 统计折叠区中已生效的筛选条件数量 */
const activeHiddenFilterCount = computed(() => {
  let count = 0;
  if (searchForm.storeName) count += 1;
  if (searchForm.memberName) count += 1;
  if (searchForm.serviceType) count += 1;
  if (searchForm.startDate && searchForm.endDate) count += 1;
  return count;
});

const serviceStatusWithCount = computed(() => {
  const badge = (num) => (num ? `(${num})` : "");
  return [
    { title: "全部", value: "" },
    { title: `申请售后${badge(afterSaleNumData.value.applyNum)}`, value: "APPLY" },
    { title: `通过售后${badge(afterSaleNumData.value.passNum)}`, value: "PASS" },
    { title: `拒绝售后${badge(afterSaleNumData.value.refuseNum)}`, value: "REFUSE" },
    { title: `待收货${badge(afterSaleNumData.value.buyerReturnNum)}`, value: "BUYER_RETURN" },
    { title: `确认收货${badge(afterSaleNumData.value.sellerConfirmNum)}`, value: "SELLER_CONFIRM" },
    { title: `完成售后${badge(afterSaleNumData.value.completeNum)}`, value: "COMPLETE" },
    { title: `卖家终止售后${badge(afterSaleNumData.value.sellerTerminationNum)}`, value: "SELLER_TERMINATION" },
    { title: `买家取消售后${badge(afterSaleNumData.value.buyerCancelNum)}`, value: "BUYER_CANCEL" },
    { title: `等待平台退款${badge(afterSaleNumData.value.waitRefundNum)}`, value: "WAIT_REFUND" },
  ];
});

function serviceTypeText(type) {
  const map = {
    RETURN_MONEY: "仅退款",
    RETURN_GOODS: "退货退款",
    EXCHANGE_GOODS: "换货",
  };
  return map[type] || type || "—";
}

function serviceStatusText(status) {
  const map = {
    APPLY: "申请中",
    PASS: "通过售后",
    REFUSE: "拒绝售后",
    BUYER_RETURN: "待卖家收货",
    SELLER_CONFIRM: "卖家确认收货",
    SELLER_TERMINATION: "卖家终止售后",
    BUYER_CANCEL: "买家取消售后",
    COMPLETE: "完成售后",
    WAIT_REFUND: "待平台退款",
  };
  return map[status] || status || "—";
}

/** 语义化状态色：拒绝/终止为红，完成为绿，取消为灰，进行中为蓝/橙 */
function serviceStatusTone(status) {
  const map = {
    APPLY: "primary",
    PASS: "primary",
    REFUSE: "danger",
    BUYER_RETURN: "warning",
    SELLER_CONFIRM: "primary",
    SELLER_TERMINATION: "danger",
    BUYER_CANCEL: "info",
    COMPLETE: "success",
    WAIT_REFUND: "warning",
  };
  return map[status] || "info";
}

/** 是否已进入审核通过/退款完成阶段（可优先展示实际退款金额） */
function isApprovedOrSettled(status) {
  return ["PASS", "BUYER_RETURN", "SELLER_CONFIRM", "WAIT_REFUND", "COMPLETE"].includes(status);
}

/** 主展示金额：已审核/完成态优先取 actualRefundPrice，其余取 applyRefundPrice */
function displayRefundPrice(row) {
  if (isApprovedOrSettled(row?.serviceStatus) && row?.actualRefundPrice != null) {
    return row.actualRefundPrice;
  }
  return row?.applyRefundPrice ?? 0;
}

/** 判断实际退款金额是否与申请退款金额存在差异 */
function hasActualDiff(row) {
  if (!isApprovedOrSettled(row?.serviceStatus) || row?.actualRefundPrice == null || row?.applyRefundPrice == null) {
    return false;
  }
  return Math.abs(Number(row.actualRefundPrice) - Number(row.applyRefundPrice)) > 0.005;
}

/** 一键复制单号 */
async function copyText(text, label = "内容") {
  if (!text) return;
  try {
    if (navigator?.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const input = document.createElement("textarea");
      input.value = text;
      input.style.position = "fixed";
      input.style.opacity = "0";
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
    }
    ElMessage.success(`${label}已复制`);
  } catch (e) {
    ElMessage.error("复制失败");
  }
}

/** 打开商品详情页 */
function linkTo(goodsId, skuId) {
  if (!goodsId) return;
  const routeUrl = router.resolve({
    path: "/goods/goods-info/goodsDetail",
    query: { id: goodsId, skuId },
  });
  if (routeUrl?.href) {
    window.open(routeUrl.href, "_blank");
  }
}

/** 跳转关联订单详情页 */
function viewOrder(orderSn) {
  if (!orderSn) return;
  customRouterPush({
    name: "order-detail",
    query: { sn: orderSn },
  });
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

/** 重置全部筛选条件与当前状态 Tab，重新加载列表与计数 */
function handleReset() {
  selectDate.value = null;
  currentStatus.value = "";
  searchForm.pageNumber = 1;
  searchForm.startDate = "";
  searchForm.endDate = "";
  searchForm.orderSn = "";
  searchForm.memberName = "";
  searchForm.serviceStatus = "";
  searchForm.serviceType = "";
  searchForm.storeName = "";
  searchForm.sn = "";
  searchForm.keywords = "";
  init();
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
  const seq = ++listRequestSeq;
  loading.value = true;
  const params = { ...searchForm };
  if (!params.serviceStatus) {
    delete params.serviceStatus;
  }
  API_Order.getAfterSaleOrderPage(params)
    .then((res) => {
      if (seq !== listRequestSeq) return;
      if (res && res.success) {
        data.value = res.result.records || [];
        total.value = res.result.total || 0;
      }
    })
    .finally(() => {
      if (seq === listRequestSeq) loading.value = false;
    });
}

function getAfterSaleNumData() {
  const seq = ++countRequestSeq;
  const { serviceStatus, ...searchParams } = searchForm;
  API_Order.getAfterSaleNumVO(searchParams).then((res) => {
    if (seq !== countRequestSeq) return;
    if (res && res.success) {
      afterSaleNumData.value = res.result || {};
    }
  });
}

function detail(v) {
  customRouterPush({
    name: "after-order-detail",
    query: { sn: v.sn },
  });
}

function onStatusTabClick(tab) {
  serviceStatusClick(tab.paneName);
}

function serviceStatusClick(item) {
  currentStatus.value = item || "";
  searchForm.pageNumber = 1;
  searchForm.serviceStatus = item || "";
  getDataList();
  getAfterSaleNumData();
}

onMounted(() => {
  init();
});
</script>

<style lang="scss" scoped>
.search-card :deep(.el-card__body) {
  padding: 14px 18px;
}

.after-sale-search-form {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  column-gap: 16px;
  align-items: start;

  > :deep(.el-form-item) {
    display: flex;
    width: auto;
    min-width: 0;
    margin: 6px 0 !important;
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
  grid-column: -2 / -1;

  :deep(.el-form-item__content) {
    margin-left: 0 !important;
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: 8px;
    flex-wrap: nowrap;
  }

  :deep(.el-button + .el-button) {
    margin-left: 0;
  }
}

.toggle-filter-btn {
  padding: 0 4px;
  font-weight: 400;
}

.sn-inline-row {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.sn-link {
  border: 0;
  padding: 0;
  background: transparent;
  color: #303133;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  text-align: left;

  &:hover {
    color: #409eff;
  }
}

.copy-text-btn {
  border: 0;
  padding: 0;
  background: transparent;
  color: #409eff;
  font-size: 12px;
  line-height: 1;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
}

.order-sn-row {
  font-size: 12px;
  color: #606266;
  line-height: 18px;
}

.sub-label {
  color: #909399;
}

.order-link {
  border: 0;
  padding: 0;
  background: transparent;
  color: #606266;
  font-size: 12px;
  cursor: pointer;

  &:hover {
    color: #409eff;
    text-decoration: underline;
  }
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
  border: 1px solid #f0f2f5;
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
  color: #303133;
  font-size: 13px;
  font-weight: 500;
  line-height: 19px;
  cursor: pointer;
  text-decoration: none;
  text-align: left;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;

  &:hover {
    color: #409eff;
  }
}

.link-btn {
  padding: 0;
  border: 0;
  background: transparent;
  font-family: inherit;
}

.goods-sub-line {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: #909399;
  line-height: 17px;
  min-width: 0;
}

.reason-sep {
  color: #c0c4cc;
  flex: none;
}

.reason-text {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.refund-stack {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 3px;
}

.refund-amount {
  font-size: 14px;
  font-weight: 600;
  color: #f56c6c;
  line-height: 19px;
}

.refund-sub-amount {
  font-size: 12px;
  color: #909399;
  line-height: 16px;
}

.service-type-text {
  font-size: 12px;
  color: #606266;
  line-height: 17px;
}

.status-indicator {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  color: #303133;

  .status-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    flex: none;
    background: #909399;
  }

  &.is-success .status-dot {
    background: #67c23a;
  }

  &.is-primary .status-dot {
    background: #409eff;
  }

  &.is-warning .status-dot {
    background: #e6a23c;
  }

  &.is-danger {
    color: #f56c6c;
    .status-dot {
      background: #f56c6c;
    }
  }

  &.is-info {
    color: #606266;
    .status-dot {
      background: #909399;
    }
  }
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

  .after-sale-date-item {
    grid-column: span 1;
  }
}
</style>
