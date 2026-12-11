<template>
  <div class="wrapper">
    <UserCenterLayout
      :tabs="changeWay.map((item) => item.name)"
      :active-tab="activeTab"
      @tab-change="change"
    >
      <template #extra>
        <form class="order-search" @submit.prevent="handleSearch">
          <el-input
            v-model="params.keywords"
            size="large"
            clearable
            aria-label="输入售后单号或订单号搜索"
            placeholder="输入售后单号或订单号搜索"
            @clear="handleSearch"
          />
          <el-button type="primary" native-type="submit">搜索</el-button>
        </form>
      </template>

      <el-skeleton v-if="spinShow" :rows="5" animated />
      <el-empty v-else-if="queryFailed" description="加载失败，请重试">
        <el-button type="primary" @click="getList">重新加载</el-button>
      </el-empty>
      <empty v-else-if="orderList.length === 0" />
      <div v-else class="order-content">
        <div class="order-cols">
          <span>售后商品</span>
          <span>退款金额</span>
          <span>操作</span>
        </div>

        <div
          v-for="(order, orderIndex) in orderList"
          :key="order.sn || orderIndex"
          class="order-card"
        >
          <div class="order-header">
            <div class="order-sn">
              <span class="order-time">{{ order.createTime }}</span>
              <span class="order-code">售后单号 {{ order.sn }}</span>
              <button type="button" class="order-store" @click="shopPage(order.storeId)">
                {{ order.storeName }}
              </button>
            </div>
            <div class="order-status" :class="statusToneClass(order.serviceStatus)">
              {{ filterOrderStatus(order.serviceStatus) }}
            </div>
          </div>

          <div class="order-body">
            <div class="col-detail">
              <div class="goods-item">
                <button
                  type="button"
                  class="goods-thumb"
                  :aria-label="order.goodsName ? `查看 ${order.goodsName} 详情` : '查看商品详情'"
                  @click="goodsDetail(order.skuId, order.goodsId)"
                >
                  <img
                    :src="order.goodsImage"
                    width="64"
                    height="64"
                    loading="lazy"
                    decoding="async"
                    alt=""
                    @error="$event.target.style.visibility = 'hidden'"
                  />
                </button>
                <div class="goods-info">
                  <button
                    type="button"
                    class="goods-name"
                    @click="goodsDetail(order.skuId, order.goodsId)"
                  >
                    {{ order.goodsName }}
                  </button>
                  <div v-if="formatSpecs(order.specs)" class="goods-specs">
                    {{ formatSpecs(order.specs) }}
                  </div>
                  <div class="goods-meta">
                    <span>{{ serviceTypeLabel(order.serviceType) }}</span>
                    <span class="meta-sep" aria-hidden="true">·</span>
                    <span>共 {{ order.num }} 件</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="col-amount">
              <div class="order-amount">¥{{ $filters.unitPrice(displayRefundAmount(order)) }}</div>
              <div class="amount-note">{{ displayRefundLabel(order) }}</div>
            </div>

            <div class="col-ops">
              <el-button
                v-if="order.serviceStatus === 'PASS' && order.serviceType !== 'RETURN_MONEY'"
                type="primary"
                size="small"
                @click="openModal(order)"
              >
                提交物流
              </el-button>
              <button type="button" class="op-link is-primary" @click="goDetail(order.sn)">
                售后详情
              </button>
              <button
                v-if="order.afterSaleAllowOperationVO && order.afterSaleAllowOperationVO.cancel"
                type="button"
                class="op-link"
                @click="cancel(order.sn)"
              >
                取消售后
              </button>
            </div>
          </div>
        </div>
      </div>

      <div v-if="total > 0" class="page-size">
        <el-pagination
          v-model:current-page="params.pageNumber"
          v-model:page-size="params.pageSize"
          :total="total"
          :page-sizes="[20, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          @current-change="changePageNum"
          @size-change="changePageSize"
        ></el-pagination>
      </div>
    </UserCenterLayout>

    <el-dialog v-model="logisticsShow" title="提交退货物流" width="520px">
      <div class="modal-goods">
        <button
          type="button"
          class="modal-goods-thumb"
          :aria-label="singleOrder.goodsName ? `查看 ${singleOrder.goodsName} 详情` : '查看商品详情'"
          @click="goodsDetail(singleOrder.skuId, singleOrder.goodsId)"
        >
          <img
            :src="singleOrder.goodsImage"
            width="56"
            height="56"
            loading="lazy"
            decoding="async"
            alt=""
          />
        </button>
        <div class="modal-goods-info">
          <button
            type="button"
            class="modal-goods-name"
            @click="goodsDetail(singleOrder.skuId, singleOrder.goodsId)"
          >
            {{ singleOrder.goodsName }}
          </button>
          <div class="modal-goods-meta">
            <span>¥{{ $filters.unitPrice(singleOrder.applyRefundPrice) }}</span>
            <span>× {{ singleOrder.num }}</span>
          </div>
        </div>
      </div>

      <el-form
        ref="formRef"
        :model="form"
        :rules="rules"
        label-position="left"
        label-width="88px"
      >
        <el-form-item label="物流公司" prop="logisticsId">
          <el-select v-model="form.logisticsId" filterable placeholder="请选择物流公司" style="width: 100%">
            <el-option
              v-for="item in companyList"
              :key="item.id"
              :label="item.name"
              :value="item.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="物流单号" prop="logisticsNo">
          <el-input v-model="form.logisticsNo" placeholder="请填写快递单号" />
        </el-form-item>
        <el-form-item label="发货时间" prop="mDeliverTime">
          <el-date-picker
            v-model="form.mDeliverTime"
            type="date"
            style="width: 100%"
            format="YYYY-MM-DD"
            value-format="YYYY-MM-DD"
            placeholder="选择发货日期"
          />
        </el-form-item>
      </el-form>

      <template #footer>
        <div class="dialog-footer">
          <el-button size="small" @click="logisticsShow = false">取消</el-button>
          <el-button type="primary" size="small" :loading="submitLoading" @click="submitDelivery">
            提交物流
          </el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { catchHandledRequestError } from "@/utils/requestError";
import { nextTick, onMounted, reactive, ref } from "vue";
import { useRouter } from "vue-router";
import { Message, Modal } from "@/utils/message";
import { afterSaleList, cancelAfterSale } from "@/api/member.js";
import { afterSaleDelivery, getLogisticsCompany } from "@/api/order.js";
import { afterSaleStatusList } from "../enumeration.js";

defineOptions({ name: "AfterSale" });

const router = useRouter();
const formRef = ref(null);

const orderList = ref([]);
const params = reactive({
  pageNumber: 1,
  pageSize: 20,
  keywords: "",
  sn: "",
  sort: "createTime",
  order: "desc",
});
const total = ref(0);
const queryFailed = ref(false);
let listRequestVersion = 0;
const spinShow = ref(false);
const companyList = ref([]);
const logisticsShow = ref(false);
const singleOrder = ref({});
const form = reactive({
  afterSaleSn: "",
  logisticsId: "",
  logisticsNo: "",
  mDeliverTime: "",
});
const rules = {
  logisticsId: [{ required: true, message: "请选择物流公司", trigger: "change" }],
  logisticsNo: [{ required: true, message: "请填写快递单号", trigger: "blur" }],
  mDeliverTime: [{ required: true, message: "请选择发货日期", trigger: "change" }],
};
const submitLoading = ref(false);
const changeWay = [
  { name: "全部", status: "" },
  { name: "申请中", status: "APPLY" },
  { name: "通过", status: "PASS" },
  { name: "完成售后", status: "COMPLETE" },
  { name: "已拒绝", status: "REFUSE" },
];
const activeTab = ref(0);

/**
 * 获取本地当天日期字符串（YYYY-MM-DD），作为退货发货日期默认值
 * @returns {string} 当天日期
 */
function getTodayDate() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/**
 * 解析商品规格 JSON 为简洁可读文案
 * @param {string} rawSpecs 规格 JSON 或文本
 * @returns {string} 格式化后的规格文本
 */
function formatSpecs(rawSpecs) {
  if (!rawSpecs) return "";
  const trimmed = String(rawSpecs).trim();
  if (!trimmed.startsWith("{")) return trimmed;
  try {
    const obj = JSON.parse(trimmed);
    return Object.entries(obj)
      .filter(([key, val]) => key !== "images" && val != null && typeof val !== "object" && String(val).trim())
      .map(([key, val]) => `${key}：${String(val).trim()}`)
      .join(" / ");
  } catch {
    return "";
  }
}

/**
 * 售后类型转中文文案
 * @param {string} type 售后类型枚举
 * @returns {string} 类型名称
 */
function serviceTypeLabel(type) {
  return type === "RETURN_MONEY" ? "仅退款" : "退货退款";
}

/**
 * 计算列表金额列展示金额：已完成且存在实际退款金额时优先展示实退金额
 * @param {object} order 售后单对象
 * @returns {number|string} 展示金额
 */
function displayRefundAmount(order) {
  if (
    order?.serviceStatus === "COMPLETE" &&
    order.actualRefundPrice !== undefined &&
    order.actualRefundPrice !== null &&
    order.actualRefundPrice !== ""
  ) {
    return order.actualRefundPrice;
  }
  return order?.applyRefundPrice || 0;
}

/**
 * 计算列表金额列副标题说明
 * @param {object} order 售后单对象
 * @returns {string} 金额口径文案
 */
function displayRefundLabel(order) {
  if (order?.serviceStatus === "COMPLETE") return "实际退款";
  return "申请退款";
}

/**
 * 跳转至售后详情页
 * @param {string} sn 售后单号
 */
function goDetail(sn) {
  router.push({
    name: "AfterSaleDetail",
    query: { sn },
  });
}

/**
 * 取消售后申请
 * @param {string} sn 售后单号
 */
function cancel(sn) {
  Modal.confirm({
    title: "取消售后",
    content: "确定要取消此次售后申请吗？",
    onOk: () => {
      cancelAfterSale(sn).then((res) => {
        if (res.success) {
          Message.success("取消售后申请成功");
          getList();
        }
      });
    },
    onCancel: () => {},
  });
}

/**
 * 新窗口打开商品详情
 * @param {string} skuId SKU ID
 * @param {string} goodsId 商品 ID
 */
function goodsDetail(skuId, goodsId) {
  const routeUrl = router.resolve({
    path: "/goodsDetail",
    query: { skuId, goodsId },
  });
  window.open(routeUrl.href, "_blank", "noopener,noreferrer");
}

/**
 * 跳转至店铺首页
 * @param {string} id 店铺 ID
 */
function shopPage(id) {
  router.push({
    path: "/merchant",
    query: { id },
  });
}

/**
 * 触发搜索并重置到第一页
 */
function handleSearch() {
  params.pageNumber = 1;
  getList();
}

/**
 * 切换售后状态页签
 * @param {number} index 页签下标
 */
function change(index) {
  activeTab.value = index;
  params.pageNumber = 1;
  const current = changeWay[index];
  if (!current || !current.status) {
    delete params.serviceStatus;
  } else {
    params.serviceStatus = current.status;
  }
  getList();
}

/**
 * 拉取售后分页列表，防止旧请求覆盖最新状态
 */
function getList() {
  const version = ++listRequestVersion;
  queryFailed.value = false;
  spinShow.value = true;
  const paramsData = JSON.parse(JSON.stringify(params));
  afterSaleList(paramsData)
    .then((res) => {
      if (version !== listRequestVersion) return;
      if (res.success) {
        orderList.value = res.result.records;
        total.value = res.result.total;
      }
    })
    .catch((error) => {
      if (version !== listRequestVersion) {
        catchHandledRequestError(error);
        return;
      }
      queryFailed.value = true;
      orderList.value = [];
      total.value = 0;
      catchHandledRequestError(error);
    })
    .finally(() => {
      if (version === listRequestVersion) spinShow.value = false;
    });
}

/**
 * 翻页回调
 * @param {number} val 目标页码
 */
function changePageNum(val) {
  params.pageNumber = val;
  getList();
}

/**
 * 修改每页条数回调
 * @param {number} val 每页条数
 */
function changePageSize(val) {
  params.pageNumber = 1;
  params.pageSize = val;
  getList();
}

/**
 * 售后状态码转中文文案
 * @param {string} status 状态码
 * @returns {string} 中文状态
 */
function filterOrderStatus(status) {
  const ob = afterSaleStatusList.find((e) => e.status === status);
  return ob ? ob.name : status;
}

/**
 * 根据售后状态映射语义色调类名
 * @param {string} status 状态码
 * @returns {string} 样式类名
 */
function statusToneClass(status) {
  if (status === "COMPLETE") return "is-success";
  if (status === "REFUSE" || status === "SELLER_TERMINATION") return "is-danger";
  if (status === "BUYER_CANCEL" || status === "CANCEL" || status === "EXPIRED") return "is-muted";
  return "is-progress";
}

/**
 * 拉取可选物流公司列表
 */
function getCompany() {
  getLogisticsCompany().then((res) => {
    if (res.success) {
      companyList.value = res.result || [];
    }
  });
}

/**
 * 校验并提交买家退货物流信息
 */
function submitDelivery() {
  if (submitLoading.value) return;
  formRef.value?.validate((valid) => {
    if (!valid) return;
    submitLoading.value = true;
    afterSaleDelivery({
      ...form,
      logisticsNo: String(form.logisticsNo || "").trim(),
    })
      .then((res) => {
        if (res.success) {
          logisticsShow.value = false;
          Message.success("物流信息提交成功");
          getList();
        }
      })
      .finally(() => {
        submitLoading.value = false;
      });
  });
}

/**
 * 打开提交退货物流弹窗并初始化表单
 * @param {object} row 当前售后单对象
 */
function openModal(row) {
  singleOrder.value = row;
  logisticsShow.value = true;
  if (!companyList.value.length) {
    getCompany();
  }
  nextTick(() => {
    formRef.value?.resetFields();
    form.afterSaleSn = row.sn;
    form.mDeliverTime = getTodayDate();
  });
}

onMounted(() => {
  getList();
});
</script>

<style scoped lang="scss">
.wrapper {
  margin-bottom: 32px;
}

.order-search {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 340px;

  :deep(.el-input) {
    flex: 1;
  }

  :deep(.el-input__wrapper) {
    border-radius: 6px;
  }

  :deep(.el-button) {
    border-radius: 6px;
  }
}

.order-content {
  --order-cols: minmax(0, 1fr) 136px 112px;
  --order-gap: 16px;
  padding-top: 16px;
}

.page-size {
  margin: 20px 0 8px;
  display: flex;
  justify-content: flex-end;

  :deep(.el-pagination) {
    justify-content: flex-end;
  }
}

.order-cols {
  display: grid;
  grid-template-columns: var(--order-cols);
  column-gap: var(--order-gap);
  align-items: center;
  padding: 10px 18px;
  margin-bottom: 12px;
  border-radius: 8px;
  background: #f7f8fa;
  color: #6b7280;
  font-size: 13px;
  font-weight: 500;

  span:nth-child(n + 2) {
    text-align: center;
  }
}

.order-card {
  border: 1px solid #ebedf0;
  border-radius: 10px;
  margin-bottom: 14px;
  background: #fff;
  overflow: hidden;
  transition: border-color 0.18s ease;

  &:hover {
    border-color: #d8dde6;
  }

  .order-header {
    display: grid;
    grid-template-columns: var(--order-cols);
    column-gap: var(--order-gap);
    align-items: center;
    padding: 11px 18px;
    background: #fafbfc;
    border-bottom: 1px solid #eef0f3;
  }

  .order-sn {
    grid-column: 1 / 3;
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 6px 18px;
    min-width: 0;
    font-size: 13px;
    line-height: 20px;
    font-variant-numeric: tabular-nums;
  }

  .order-time {
    color: #6b7280;
  }

  .order-code {
    color: #14171f;
  }

  .order-store {
    min-width: 0;
    padding: 0;
    border: 0;
    background: transparent;
    font: inherit;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: #5a606c;
    cursor: pointer;
    transition: color 0.18s ease;

    &:hover {
      color: $theme_color;
    }

    &:focus-visible {
      outline: 2px solid $theme_color;
      outline-offset: 2px;
      border-radius: 3px;
    }
  }

  .order-status {
    grid-column: 3;
    min-width: 0;
    text-align: center;
    font-size: 13px;
    font-weight: 600;
    line-height: 20px;

    &.is-success {
      color: #15803d;
    }

    &.is-danger {
      color: $theme_color;
    }

    &.is-progress {
      color: #c26a0a;
    }

    &.is-muted {
      color: #8c929f;
    }
  }

  .order-body {
    display: grid;
    grid-template-columns: var(--order-cols);
    column-gap: var(--order-gap);
    align-items: center;
    padding: 16px 18px;
  }

  .goods-item {
    display: grid;
    grid-template-columns: 64px minmax(0, 1fr);
    column-gap: 12px;
    align-items: start;
    width: 100%;
    min-width: 0;
  }

  .goods-thumb {
    width: 64px;
    height: 64px;
    padding: 0;
    border: none;
    border-radius: 8px;
    overflow: hidden;
    background: #f5f6f8;
    cursor: pointer;

    &:focus-visible {
      outline: 2px solid $theme_color;
      outline-offset: 2px;
    }

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
  }

  .goods-info {
    min-width: 0;
  }

  .goods-name {
    max-width: 100%;
    padding: 0;
    border: 0;
    background: transparent;
    font-family: inherit;
    text-align: left;
    color: #14171f;
    font-size: 14px;
    font-weight: 500;
    line-height: 21px;
    max-height: 42px;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
    word-break: break-word;
    cursor: pointer;
    transition: color 0.18s ease;

    &:hover {
      color: $theme_color;
    }

    &:focus-visible {
      outline: 2px solid $theme_color;
      outline-offset: 2px;
      border-radius: 3px;
    }
  }

  .goods-specs {
    margin-top: 4px;
    color: #8c929f;
    font-size: 12px;
    line-height: 18px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .goods-meta {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-top: 5px;
    color: #6b7280;
    font-size: 12px;
    line-height: 18px;
    font-variant-numeric: tabular-nums;
  }

  .meta-sep {
    color: #cbd5e1;
  }

  .col-amount,
  .col-ops {
    text-align: center;
  }

  .order-amount {
    color: #14171f;
    font-size: 15px;
    font-weight: 600;
    line-height: 22px;
    font-variant-numeric: tabular-nums;
  }

  .amount-note {
    margin-top: 3px;
    color: #8c929f;
    font-size: 12px;
    line-height: 18px;
  }

  .col-ops {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;

    :deep(.el-button + .el-button) {
      margin-left: 0;
    }
  }

  .op-link {
    border: none;
    background: transparent;
    padding: 2px 4px;
    font-family: inherit;
    font-size: 13px;
    line-height: 20px;
    color: #6b7280;
    cursor: pointer;
    border-radius: 4px;
    transition: color 0.18s ease;

    &.is-primary {
      color: #14171f;
      font-weight: 500;
    }

    &:hover {
      color: $theme_color;
    }

    &:focus-visible {
      outline: 2px solid $theme_color;
      outline-offset: 2px;
    }
  }
}

.modal-goods {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  margin-bottom: 18px;
  border-radius: 8px;
  background: #f7f8fa;
}

.modal-goods-thumb {
  width: 56px;
  height: 56px;
  padding: 0;
  border: 0;
  border-radius: 6px;
  background: #fff;
  overflow: hidden;
  flex-shrink: 0;
  cursor: pointer;

  img {
    width: 100%;
    height: 100%;
    display: block;
    object-fit: cover;
  }
}

.modal-goods-info {
  flex: 1;
  min-width: 0;
}

.modal-goods-name {
  padding: 0;
  border: 0;
  background: transparent;
  font-family: inherit;
  font-size: 13px;
  font-weight: 500;
  line-height: 19px;
  color: #14171f;
  text-align: left;
  cursor: pointer;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
  word-break: break-word;

  &:hover {
    color: $theme_color;
  }
}

.modal-goods-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 6px;
  color: #6b7280;
  font-size: 12px;
  font-variant-numeric: tabular-nums;

  span:first-child {
    color: $theme_color;
    font-weight: 600;
  }
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 8px;

  .el-button {
    margin: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .order-card,
  .order-card .order-store,
  .order-card .goods-name,
  .order-card .op-link {
    transition: none;
  }
}
</style>
