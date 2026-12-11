<template>
  <div class="my-gift-cards">
    <header class="page-head">
      <h1 class="page-title">我的礼品卡</h1>
      <p class="page-sub">查看卡片权益，输入卡号与兑换码绑定新卡</p>
    </header>

    <section class="bind-section">
      <h2 class="section-title">兑换礼品卡</h2>
      <el-form ref="bindFormRef" :model="bindForm" :rules="bindRules" class="bind-form">
        <el-form-item label="卡号" prop="cardNo" label-width="56px">
          <el-input v-model="bindForm.cardNo" placeholder="请输入卡号" maxlength="64" clearable />
        </el-form-item>
        <el-form-item label="兑换码" prop="cardSecret" label-width="68px">
          <el-input
            v-model="bindForm.cardSecret"
            placeholder="请输入兑换码（卡密）"
            maxlength="128"
            clearable
          />
        </el-form-item>
        <el-form-item label-width="0px">
          <el-button type="primary" size="small" :loading="bindSubmitting" @click="submitBind">
            立即兑换
          </el-button>
        </el-form-item>
      </el-form>
    </section>

    <section class="cards-section">
      <div class="status-tabs" role="tablist" aria-label="礼品卡状态筛选">
        <button
          type="button"
          role="tab"
          class="status-tab"
          :class="{ active: statusTab === 'AVAILABLE' }"
          :aria-selected="statusTab === 'AVAILABLE'"
          @click="onStatusTab('AVAILABLE')"
        >
          可用
        </button>
        <button
          type="button"
          role="tab"
          class="status-tab"
          :class="{ active: statusTab === 'UNAVAILABLE' }"
          :aria-selected="statusTab === 'UNAVAILABLE'"
          @click="onStatusTab('UNAVAILABLE')"
        >
          不可用
        </button>
        <button
          type="button"
          role="tab"
          class="status-tab"
          :class="{ active: statusTab === 'PENDING_ACTIVATION' }"
          :aria-selected="statusTab === 'PENDING_ACTIVATION'"
          @click="onStatusTab('PENDING_ACTIVATION')"
        >
          <span>待激活</span>
          <span v-if="pendingCount > 0" class="pending-count">{{ pendingCount }}</span>
        </button>
      </div>

      <div class="card-list-wrap">
        <el-skeleton v-if="loading" :rows="5" animated />
        <el-empty v-else-if="loadFailed" description="卡片加载失败，请稍后重试">
          <el-button type="primary" size="small" @click="getList">重新加载</el-button>
        </el-empty>
        <el-empty v-else-if="list.length === 0" :description="emptyDescription" :image-size="96" />

        <div v-else class="gift-card-grid">
          <article
            v-for="item in list"
            :key="item.id || item.cardNo"
            class="gcc-card-item"
            :class="{ 'is-unavailable': statusTab === 'UNAVAILABLE', 'is-pickup': item.cardType === 'PICKUP' }"
          >
            <div class="gcc-card-header">
              <div class="gcc-header-inner">
                <div class="gcc-header-left">
                  <div class="gcc-name-row">
                    <div class="gcc-title">{{ item.giftCardName || "礼品卡" }}</div>
                    <span class="gcc-type-text">{{ item.cardType === "PICKUP" ? "提货卡" : "现金卡" }}</span>
                  </div>
                  <div v-if="item.cardType === 'PICKUP'" class="gcc-face">
                    兑换 <strong>{{ item.pickupCount }}</strong> 种商品
                  </div>
                  <div v-else class="gcc-face">
                    <span class="gcc-face-symbol">¥</span>{{ formatYuan(item.faceValue) }}
                  </div>
                  <div class="gcc-cardno">卡号 {{ item.cardNo }}</div>
                  <div class="gcc-expire">{{ formatValidity(item) }}</div>
                </div>
              </div>
            </div>

            <div class="gcc-card-body">
              <div v-if="item.cardType === 'PICKUP'" class="gcc-row">每种一件 · 一次兑完 · 免邮</div>
              <div v-else class="gcc-row">
                当前余额
                <span v-if="item.balance != null" class="gcc-strong">¥{{ $filters.unitPrice(item.balance) }}</span>
                <span v-else class="gcc-strong">—</span>
              </div>

              <button
                type="button"
                class="gcc-action"
                :class="{
                  'is-disabled': primaryActionDisabled || pendingActivateLocked || isActivating(item),
                }"
                :disabled="primaryActionDisabled || pendingActivateLocked || isActivating(item)"
                @click="onCardPrimaryAction(item)"
              >
                <span v-if="isActivating(item)">提交中...</span>
                <span v-else>{{ primaryActionLabel }}</span>
              </button>
            </div>
          </article>
        </div>
      </div>

      <div v-if="total > 0" class="page-size">
        <el-pagination
          v-model:current-page="params.pageNumber"
          v-model:page-size="params.pageSize"
          :page-sizes="[20, 50, 100]"
          :total="total"
          layout="total, sizes, prev, pager, next, jumper"
          @current-change="changePage"
          @size-change="changePageSize"
        />
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, nextTick, onMounted, reactive, ref } from "vue";
import { useRouter } from "vue-router";
import { Message } from "@/utils/message";
import {
  getGiftCardCashMemberCardPage,
  bindGiftCardCashMemberCard,
  activateGiftCardCashMemberCard,
} from "@/api/promotion.js";

defineOptions({ name: "MyGiftCards" });

const router = useRouter();

const statusTab = ref("AVAILABLE");
const loading = ref(false);
const total = ref(0);
const pendingCount = ref(0);
const loadFailed = ref(false);
let listRequestId = 0;
let pendingCountRequestId = 0;
const list = ref([]);
const params = reactive({
  pageNumber: 1,
  pageSize: 20,
  sort: "createTime",
  order: "desc",
  memberCardStatus: "AVAILABLE",
});
const bindSubmitting = ref(false);
const bindForm = ref({
  cardNo: "",
  cardSecret: "",
});
const bindRules = {
  cardNo: [{ required: true, message: "请输入卡号", trigger: "blur" }],
  cardSecret: [{ required: true, message: "请输入兑换码", trigger: "blur" }],
};
const activatingId = ref("");
const bindFormRef = ref(null);

const primaryActionLabel = computed(() => {
  if (statusTab.value === "PENDING_ACTIVATION") return "激活自用";
  if (statusTab.value === "AVAILABLE") return "去使用";
  return "不可用";
});

const primaryActionDisabled = computed(() => statusTab.value === "UNAVAILABLE");
const pendingActivateLocked = computed(
  () => statusTab.value === "PENDING_ACTIVATION" && !!activatingId.value
);

const emptyDescription = computed(
  () =>
    ({
      AVAILABLE: "暂无可用礼品卡，可在上方输入卡号与兑换码绑定",
      UNAVAILABLE: "暂无不可用礼品卡",
      PENDING_ACTIVATION: "暂无待激活礼品卡",
    }[statusTab.value])
);

onMounted(() => {
  getList();
  refreshPendingCount();
});

/**
 * 复用会员分页接口的 total 获取全部待激活数量，独立于当前标签和每页条数
 */
async function refreshPendingCount() {
  const requestId = ++pendingCountRequestId;
  try {
    const res = await getGiftCardCashMemberCardPage({
      memberCardStatus: "PENDING_ACTIVATION",
      pageNumber: 1,
      pageSize: 1,
    });
    if (requestId === pendingCountRequestId && res.success && res.result) {
      pendingCount.value = Number(res.result.total) || 0;
    }
  } catch {
    // 统计失败时保留已知数量
  }
}

/**
 * 格式化礼品卡面额（整数省略小数位）
 * @param {number|string} val 面额数值
 * @returns {string} 展示面额
 */
function formatYuan(val) {
  if (val == null || val === "") return "—";
  const n = Number(val);
  if (Number.isNaN(n)) return String(val);
  return Number.isInteger(n) ? n.toLocaleString("zh-CN") : n.toFixed(2).replace(/\.?0+$/, "");
}

/**
 * 格式化礼品卡有效期
 * @param {object} row 礼品卡对象
 * @returns {string} 有效期文案
 */
function formatValidity(row) {
  const t = row && row.expireTime;
  if (!t) return "长期有效";
  const d = new Date(t);
  if (Number.isNaN(d.getTime()) || d.getFullYear() >= 2099) return "长期有效";
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day} 到期`;
}

/**
 * 切换礼品卡状态页签
 * @param {string} name 目标状态枚举
 */
function onStatusTab(name) {
  if (statusTab.value === name) return;
  statusTab.value = name;
  params.memberCardStatus = name;
  params.pageNumber = 1;
  getList();
}

/**
 * 拉取当前状态下的礼品卡分页列表
 */
function getList() {
  const requestId = ++listRequestId;
  loading.value = true;
  loadFailed.value = false;
  const p = { ...params };
  if (p.memberCardStatus) {
    p.memberCardStatus = String(p.memberCardStatus);
  }
  getGiftCardCashMemberCardPage(p)
    .then((res) => {
      if (requestId !== listRequestId) return;
      loading.value = false;
      if (res.success && res.result) {
        list.value = res.result.records || [];
        total.value = Number(res.result.total) || 0;
        if (p.memberCardStatus === "PENDING_ACTIVATION") {
          ++pendingCountRequestId;
          pendingCount.value = total.value;
        }
      } else {
        loadFailed.value = true;
      }
    })
    .catch(() => {
      if (requestId !== listRequestId) return;
      loading.value = false;
      loadFailed.value = true;
    });
}

function changePage(val) {
  params.pageNumber = val;
  getList();
}

function changePageSize(val) {
  params.pageNumber = 1;
  params.pageSize = val;
  getList();
}

/**
 * 清空并重置兑换表单
 */
function resetBindForm() {
  bindForm.value = { cardNo: "", cardSecret: "" };
  nextTick(() => {
    bindFormRef.value?.resetFields();
  });
}

/**
 * 校验并提交礼品卡卡号与卡密兑换
 */
function submitBind() {
  if (bindSubmitting.value) return;
  bindFormRef.value.validate((valid) => {
    if (!valid) return;
    bindSubmitting.value = true;
    bindGiftCardCashMemberCard({
      cardNo: String(bindForm.value.cardNo).trim(),
      cardSecret: String(bindForm.value.cardSecret).trim(),
    })
      .then((res) => {
        if (res.success) {
          Message.success(res.message || "兑换成功");
          resetBindForm();
          params.pageNumber = 1;
          getList();
          refreshPendingCount();
        }
      })
      .finally(() => {
        bindSubmitting.value = false;
      });
  });
}

/**
 * 执行卡片主操作：待激活执行激活自用，可用跳转选品或提货页
 * @param {object} item 礼品卡对象
 */
function onCardPrimaryAction(item) {
  if (primaryActionDisabled.value) return;
  if (statusTab.value === "PENDING_ACTIVATION") {
    const memberCardId = resolveMemberCardId(item);
    if (!memberCardId) {
      Message.error("卡片信息异常，无法激活");
      return;
    }
    activatingId.value = memberCardId;
    activateGiftCardCashMemberCard(memberCardId)
      .then((res) => {
        if (res.success) {
          Message.success(res.message || "激活成功");
          getList();
          refreshPendingCount();
        }
      })
      .catch((err) => {
        console.warn("激活礼品卡失败", err);
      })
      .finally(() => {
        activatingId.value = "";
      });
    return;
  }
  if (statusTab.value === "AVAILABLE") {
    router.push(
      item.cardType === "PICKUP"
        ? { name: "PickupCard", query: { id: resolveMemberCardId(item) } }
        : { path: "/goodsList" }
    );
  }
}

/**
 * 提取会员礼品卡 ID
 * @param {object} row 卡片记录
 * @returns {string} 卡片 ID
 */
function resolveMemberCardId(row) {
  if (!row) return "";
  if (row.memberCardId != null && row.memberCardId !== "") return String(row.memberCardId);
  if (row.id != null && row.id !== "") return String(row.id);
  return "";
}

/**
 * 判断卡片是否正在激活中
 * @param {object} item 卡片记录
 * @returns {boolean} 是否激活提交中
 */
function isActivating(item) {
  const id = resolveMemberCardId(item);
  return !!activatingId.value && activatingId.value === id;
}
</script>

<style scoped lang="scss">
.my-gift-cards {
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.page-head {
  padding-bottom: 18px;
  border-bottom: 1px solid #eef0f3;
}

.page-title {
  margin: 0;
  color: #14171f;
  font-size: 20px;
  font-weight: 600;
  line-height: 28px;
}

.page-sub {
  margin: 4px 0 0;
  color: #6b7280;
  font-size: 13px;
  line-height: 20px;
}

.bind-section {
  padding: 18px 20px 20px;
  border-radius: 10px;
  background: #f7f8fa;
}

.section-title {
  margin: 0 0 14px;
  font-size: 14px;
  font-weight: 600;
  color: #14171f;
  line-height: 20px;
}

.bind-form {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) auto;
  align-items: start;
  gap: 14px;

  :deep(.el-form-item) {
    margin: 0;
    min-width: 0;
  }

  :deep(.el-form-item__label) {
    color: #374151;
    font-size: 13px;
    font-weight: 500;
  }

  :deep(.el-form-item__content) {
    min-width: 0;
  }

  :deep(.el-input__wrapper) {
    min-height: 36px;
    border-radius: 6px;
    box-sizing: border-box;
    background: #fff;
  }

  :deep(.el-button) {
    height: 36px;
    min-width: 92px;
    border-radius: 6px;
  }
}

.status-tabs {
  display: flex;
  gap: 28px;
  border-bottom: 1px solid #eef0f3;
}

.status-tab {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 0 0 12px;
  border: 0;
  background: transparent;
  font-family: inherit;
  color: #6b7280;
  font-size: 15px;
  font-weight: 500;
  line-height: 22px;
  cursor: pointer;
  transition: color 0.18s ease;

  &:hover {
    color: #14171f;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
    border-radius: 3px;
  }

  &.active {
    color: $theme_color;
    font-weight: 600;

    &::after {
      content: "";
      position: absolute;
      left: 0;
      right: 0;
      bottom: -1px;
      height: 2px;
      background: $theme_color;
    }
  }
}

.pending-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  border-radius: 9px;
  background: $theme_color;
  color: #fff;
  font-size: 11px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.card-list-wrap {
  min-height: 240px;
  margin-top: 20px;
}

.gift-card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(276px, 1fr));
  gap: 18px;
  align-items: start;
}

.gcc-card-item {
  overflow: hidden;
  border: 1px solid #eed9dc;
  border-radius: 12px;
  background: #fff;
  transition: border-color 0.18s ease;

  &:hover {
    border-color: #e4b8bf;
  }
}

.gcc-card-header {
  background: linear-gradient(125deg, #fff3f4 0%, #fff9f8 100%);
}

.gcc-header-inner {
  padding: 20px 20px 16px;
}

.gcc-name-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
}

.gcc-title {
  flex: 1;
  min-width: 0;
  overflow-wrap: anywhere;
  font-size: 15px;
  font-weight: 600;
  line-height: 1.45;
  color: #4f2d32;
}

.gcc-type-text {
  flex-shrink: 0;
  color: #a4646c;
  font-size: 12px;
  font-weight: 500;
}

.gcc-face {
  margin-top: 14px;
  color: #a63242;
  font-size: 28px;
  font-weight: 600;
  line-height: 1.25;
  font-variant-numeric: tabular-nums;

  strong {
    font-size: 30px;
    font-weight: 600;
  }
}

.gcc-face-symbol {
  margin-right: 2px;
  font-size: 18px;
}

.gcc-cardno {
  margin-top: 14px;
  color: #8f7074;
  font-size: 12px;
  overflow-wrap: anywhere;
  font-variant-numeric: tabular-nums;
}

.gcc-expire {
  margin-top: 4px;
  color: #a08a8d;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}

.gcc-card-body {
  padding: 14px 20px 18px;
}

.gcc-row {
  min-height: 22px;
  color: #6b7280;
  font-size: 13px;
  line-height: 22px;
  font-variant-numeric: tabular-nums;
}

.gcc-strong {
  margin-left: 6px;
  color: #14171f;
  font-weight: 600;
}

.gcc-action {
  display: block;
  width: 100%;
  margin-top: 14px;
  padding: 9px 16px;
  border: none;
  border-radius: 6px;
  background: $theme_color;
  color: #fff;
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: opacity 0.18s ease;

  &:hover:not(.is-disabled) {
    opacity: 0.88;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
  }

  &.is-disabled {
    color: #9ca3af;
    background: #f3f4f6;
    cursor: not-allowed;
  }
}

.is-pickup .gcc-face {
  font-size: 20px;
}

.gcc-card-item.is-unavailable {
  border-color: #e5e7eb;

  .gcc-card-header {
    background: #f7f8fa;
  }

  .gcc-title,
  .gcc-face,
  .gcc-strong {
    color: #8c929f;
  }

  .gcc-cardno,
  .gcc-expire,
  .gcc-type-text {
    color: #9ca3af;
  }
}

.page-size {
  display: flex;
  justify-content: flex-end;
  margin-top: 22px;
}

@media (max-width: 900px) {
  .bind-form {
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
  }

  .bind-form :deep(.el-form-item__label) {
    width: 68px !important;
  }

  .bind-form :deep(.el-form-item:last-child .el-form-item__content) {
    padding-left: 68px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .status-tab,
  .gcc-card-item,
  .gcc-action {
    transition: none;
  }
}
</style>
