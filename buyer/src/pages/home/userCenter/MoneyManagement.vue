<template>
  <div class="wallet-page">
    <header class="page-head">
      <div class="page-head-copy">
        <h1 class="page-title">我的余额</h1>
        <p class="page-sub">管理账户可用余额、在线充值与提现明细</p>
      </div>
      <div class="head-actions">
        <el-button type="primary" size="small" @click="recharge">在线充值</el-button>
        <el-button size="small" @click="withdrawalApply">申请提现</el-button>
      </div>
    </header>

    <section class="wallet-summary" aria-label="余额概览">
      <div class="wallet-stat">
        <span class="stat-label">可用余额</span>
        <span class="stat-value is-primary">¥{{ $filters.unitPrice(memberDeposit) }}</span>
      </div>
      <div class="wallet-stat">
        <span class="stat-label">冻结金额</span>
        <span class="stat-value is-muted">¥{{ $filters.unitPrice(frozenDeposit) }}</span>
      </div>
    </section>

    <section class="wallet-section">
      <div class="wallet-tabs" role="tablist" aria-label="资金记录分类">
        <button
          v-for="(tabLabel, index) in walletTabs"
          :key="walletTabKeys[index]"
          type="button"
          role="tab"
          class="wallet-tab"
          :class="{ active: activeWalletTabIndex === index }"
          :aria-selected="activeWalletTabIndex === index"
          @click="handleTabChange(index)"
        >
          {{ tabLabel }}
        </button>
      </div>

      <!-- 余额日志 -->
      <div v-show="activeWalletTab === 'log'">
        <el-skeleton v-if="listLoading" :rows="5" animated />
        <empty v-else-if="!logRecords.length" _Title="暂无余额变动记录" />
        <div v-else class="wallet-list log-list">
          <div class="wallet-head">
            <span>变动说明</span>
            <span class="is-center">变动时间</span>
            <span class="is-right">变动金额</span>
          </div>
          <div
            v-for="(row, index) in logRecords"
            :key="row.id || index"
            class="wallet-row"
          >
            <div class="wallet-detail">{{ row.detail }}</div>
            <div class="wallet-time is-center">{{ row.createTime }}</div>
            <div class="wallet-money is-right" :class="row.money > 0 ? 'is-plus' : row.money < 0 ? 'is-minus' : 'is-muted'">
              <template v-if="row.money > 0">+¥{{ $filters.unitPrice(row.money) }}</template>
              <template v-else-if="row.money < 0">-¥{{ $filters.unitPrice(0 - row.money) }}</template>
              <template v-else>¥0.00</template>
            </div>
          </div>
        </div>
        <div v-if="logTotal > 0" class="page-size">
          <el-pagination
            v-model:current-page="walletForm.pageNumber"
            v-model:page-size="walletForm.pageSize"
            :page-sizes="[20, 50, 100]"
            :total="logTotal"
            layout="total, sizes, prev, pager, next, jumper"
            @current-change="changePage"
            @size-change="changePageSize"
          />
        </div>
      </div>

      <!-- 充值记录 -->
      <div v-show="activeWalletTab === 'recharge'">
        <el-skeleton v-if="listLoading" :rows="5" animated />
        <empty v-else-if="!rechargeRecords.length" _Title="暂无充值记录" />
        <div v-else class="wallet-list recharge-list">
          <div class="wallet-head">
            <span>支付单号</span>
            <span>充值时间</span>
            <span class="is-right">充值金额</span>
            <span class="is-center">支付状态</span>
            <span class="is-center">支付方式</span>
            <span>支付时间</span>
          </div>
          <div
            v-for="(row, index) in rechargeRecords"
            :key="row.rechargeSn || index"
            class="wallet-row"
          >
            <div class="wallet-detail wallet-tabular">{{ row.rechargeSn }}</div>
            <div class="wallet-time">{{ row.createTime }}</div>
            <div class="wallet-money is-right" :class="row.payStatus === 'PAID' ? 'is-plus' : 'is-muted'">
              {{ row.payStatus === "PAID" ? "+" : "" }}¥{{ $filters.unitPrice(row.rechargeMoney) }}
            </div>
            <div class="status-text is-center" :class="rechargeStatusTone(row.payStatus)">
              {{ rechargeStatusText(row.payStatus) }}
            </div>
            <div class="is-center wallet-sub">{{ rechargeWayText(row.rechargeWay) }}</div>
            <div class="wallet-time">{{ row.payTime || "—" }}</div>
          </div>
        </div>
        <div v-if="rechargeTotal > 0" class="page-size">
          <el-pagination
            v-model:current-page="rechargeForm.pageNumber"
            v-model:page-size="rechargeForm.pageSize"
            :page-sizes="[20, 50, 100]"
            :total="rechargeTotal"
            layout="total, sizes, prev, pager, next, jumper"
            @current-change="rechargeChangePage"
            @size-change="rechargeChangePageSize"
          />
        </div>
      </div>

      <!-- 提现记录 -->
      <div v-show="activeWalletTab === 'withdrawApply'">
        <el-skeleton v-if="listLoading" :rows="5" animated />
        <empty v-else-if="!withdrawRecords.length" _Title="暂无提现记录" />
        <div v-else class="wallet-list withdraw-list">
          <div class="wallet-head">
            <span>提现单号</span>
            <span>申请时间</span>
            <span class="is-right">提现金额</span>
            <span class="is-center">提现状态</span>
            <span>审核时间</span>
            <span>审核备注</span>
          </div>
          <div
            v-for="(row, index) in withdrawRecords"
            :key="row.sn || index"
            class="wallet-row"
          >
            <div class="wallet-detail wallet-tabular">{{ row.sn }}</div>
            <div class="wallet-time">{{ row.createTime }}</div>
            <div class="wallet-money is-right" :class="withdrawAmountTone(row.applyStatus)">
              {{ withdrawAmountPrefix(row.applyStatus) }}¥{{ $filters.unitPrice(row.applyMoney) }}
            </div>
            <div class="status-text is-center" :class="withdrawStatusTone(row.applyStatus)">
              {{ withdrawStatusText(row.applyStatus) }}
            </div>
            <div class="wallet-time">{{ row.inspectTime || "—" }}</div>
            <div class="wallet-detail wallet-sub">{{ row.inspectRemark || "—" }}</div>
          </div>
        </div>
        <div v-if="withdrawTotal > 0" class="page-size">
          <el-pagination
            v-model:current-page="withdrawApplyForm.pageNumber"
            v-model:page-size="withdrawApplyForm.pageSize"
            :page-sizes="[20, 50, 100]"
            :total="withdrawTotal"
            layout="total, sizes, prev, pager, next, jumper"
            @current-change="withdrawChangePage"
            @size-change="withdrawChangePageSize"
          />
        </div>
      </div>
    </section>

    <!-- 在线充值弹窗 -->
    <el-dialog v-model="modal" title="在线充值" width="460px">
      <el-form
        ref="formDataRef"
        label-width="88px"
        :model="formData"
        :rules="formValidate"
        label-position="left"
      >
        <el-form-item label="充值金额" prop="price">
          <el-input v-model="formData.price" maxlength="9" placeholder="请输入 1 ~ 9999 的金额">
            <template #append>元</template>
          </el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button size="small" @click="modal = false">取消</el-button>
          <el-button type="primary" size="small" :loading="rechargeSubmitting" @click="rechargePrice">
            确认充值
          </el-button>
        </div>
      </template>
    </el-dialog>

    <!-- 提现申请弹窗 -->
    <el-dialog v-model="withdrawApplyModal" title="申请提现" width="480px">
      <el-form
        ref="withdrawApplyFormDataRef"
        label-width="96px"
        label-position="left"
        :model="withdrawApplyFormData"
        :rules="withdrawApplyFormValidate"
      >
        <el-form-item label="提现方式" prop="type">
          <el-select v-model="withdrawApplyFormData.type" disabled style="width: 100%">
            <el-option label="支付宝" value="ALI" />
            <el-option label="微信" value="WECHAT" />
          </el-select>
        </el-form-item>
        <el-form-item label="提现金额" prop="price">
          <el-input v-model="withdrawApplyFormData.price" maxlength="9" placeholder="请输入提现金额">
            <template #append>元</template>
          </el-input>
          <div class="form-tip">
            <template v-if="Number(withdrawApplyFormData.minPrice) > 0">
              最低提现 ¥{{ $filters.unitPrice(withdrawApplyFormData.minPrice) }}，
            </template>
            <template v-else>
              不设最低提现门槛（0.01 元起），
            </template>
            单笔最高 ¥9,999.00，当前可用 ¥{{ $filters.unitPrice(memberDeposit) }}
          </div>
        </el-form-item>
        <el-form-item v-if="withdrawApplyFormData.type === 'ALI'" label="真实姓名" prop="realName">
          <el-input
            v-model="withdrawApplyFormData.realName"
            maxlength="30"
            placeholder="请输入支付宝实名认证姓名"
          />
        </el-form-item>
        <el-form-item v-if="withdrawApplyFormData.type === 'ALI'" label="支付宝账号" prop="connectNumber">
          <el-input
            v-model="withdrawApplyFormData.connectNumber"
            maxlength="64"
            placeholder="请输入收款手机号或邮箱账号"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button size="small" @click="withdrawApplyModal = false">取消</el-button>
          <el-button type="primary" size="small" :loading="withdrawSubmitting" @click="withdrawal">
            提交申请
          </el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from "vue";
import { useRouter } from "vue-router";
import { Message } from "@/utils/message";
import {
  getDepositLog,
  getMembersWallet,
  getRecharge,
  getWithdrawApply,
  recharge as apiRecharge,
  withdrawalApply as apiWithdrawalApply,
} from "@/api/member";
import { withdrawalSettingVO } from "@/api/pay";

defineOptions({ name: "MoneyManagement" });

const router = useRouter();

const formDataRef = ref(null);
const withdrawApplyFormDataRef = ref(null);

const activeWalletTab = ref("log");
const walletTabs = ["余额日志", "充值记录", "提现记录"];
const walletTabKeys = ["log", "recharge", "withdrawApply"];
const activeWalletTabIndex = computed(() => {
  const index = walletTabKeys.indexOf(activeWalletTab.value);
  return index > -1 ? index : 0;
});

const frozenDeposit = ref(0);
const memberDeposit = ref(0);

const modal = ref(false);
const withdrawApplyModal = ref(false);
const rechargeSubmitting = ref(false);
const withdrawSubmitting = ref(false);

const formData = reactive({
  price: 1,
});
const withdrawApplyFormData = reactive({
  price: 1,
  minPrice: 1,
  type: "",
  realName: "",
  connectNumber: "",
});
const walletForm = reactive({
  pageNumber: 1,
  pageSize: 20,
});
const rechargeForm = reactive({
  pageNumber: 1,
  pageSize: 20,
});
const withdrawApplyForm = reactive({
  pageNumber: 1,
  pageSize: 20,
});

const AMOUNT_PATTERN = /^[1-9]\d{0,3}(\.\d{1,2})?$/;
const WITHDRAW_AMOUNT_PATTERN = /^(0\.(0[1-9]|[1-9]\d?)|[1-9]\d{0,3}(\.\d{1,2})?)$/;

const withdrawApplyFormValidate = {
  price: [
    {
      required: true,
      trigger: "blur",
      validator: (_rule, value, callback) => {
        const text = String(value ?? "").trim();
        if (!text || !WITHDRAW_AMOUNT_PATTERN.test(text)) {
          callback(new Error("请输入大于 0 且不超过 9999 的合法金额（最多两位小数）"));
          return;
        }
        const amount = Number(text);
        const min = Number(withdrawApplyFormData.minPrice) > 0 ? Number(withdrawApplyFormData.minPrice) : 0;
        if (min > 0 && amount < min) {
          callback(new Error(`提现金额不能低于 ${min} 元`));
          return;
        }
        if (amount > Number(memberDeposit.value || 0)) {
          callback(new Error("提现金额不能超过当前可用余额"));
          return;
        }
        callback();
      },
    },
  ],
  realName: [{ required: true, message: "请输入真实姓名", trigger: "blur" }],
  connectNumber: [{ required: true, message: "请输入支付宝收款账号", trigger: "blur" }],
};

const formValidate = {
  price: [
    { required: true, message: "请输入充值金额", trigger: "blur" },
    {
      pattern: AMOUNT_PATTERN,
      message: "请输入 1 ~ 9999 之间的合法金额（最多两位小数）",
      trigger: "change",
    },
  ],
};

const listLoading = ref(false);
const logColumnsData = ref({ records: [], total: 0 });
const rechargeListData = ref({ records: [], total: 0 });
const withdrawApplyColumnsListData = ref({ records: [], total: 0 });

const logRecords = computed(() => logColumnsData.value.records || []);
const logTotal = computed(() => Number(logColumnsData.value.total) || 0);
const rechargeRecords = computed(() => rechargeListData.value.records || []);
const rechargeTotal = computed(() => Number(rechargeListData.value.total) || 0);
const withdrawRecords = computed(() => withdrawApplyColumnsListData.value.records || []);
const withdrawTotal = computed(() => Number(withdrawApplyColumnsListData.value.total) || 0);

onMounted(() => {
  init();
});

/**
 * 拉取账户余额汇总与余额变动日志
 */
function init() {
  getMembersWallet().then((res) => {
    if (res && res.success && res.result) {
      frozenDeposit.value = res.result.memberFrozenWallet || 0;
      memberDeposit.value = res.result.memberWallet || 0;
    }
  });
  listLoading.value = true;
  getDepositLog({ ...walletForm })
    .then((res) => {
      if (res.message === "success" || res.success) {
        logColumnsData.value = res.result || { records: [], total: 0 };
      }
    })
    .finally(() => {
      listLoading.value = false;
    });
}

/**
 * 切换余额日志、充值记录、提现记录页签
 * @param {number} index 页签下标
 */
function handleTabChange(index) {
  const key = walletTabKeys[index] || "log";
  activeWalletTab.value = key;
  if (key === "recharge") {
    getRechargeData();
  } else if (key === "withdrawApply") {
    getWithdrawApplyData();
  } else {
    init();
  }
}

/**
 * 拉取充值记录分页数据
 */
function getRechargeData() {
  listLoading.value = true;
  getRecharge({ ...rechargeForm })
    .then((res) => {
      if (res.message === "success" || res.success) {
        rechargeListData.value = res.result || { records: [], total: 0 };
      }
    })
    .finally(() => {
      listLoading.value = false;
    });
}

/**
 * 拉取提现记录分页数据
 */
function getWithdrawApplyData() {
  listLoading.value = true;
  getWithdrawApply({ ...withdrawApplyForm })
    .then((res) => {
      if (res.message === "success" || res.success) {
        withdrawApplyColumnsListData.value = res.result || { records: [], total: 0 };
      }
    })
    .finally(() => {
      listLoading.value = false;
    });
}

/**
 * 充值状态转中文文案
 * @param {string} status 支付状态枚举
 * @returns {string} 中文状态
 */
function rechargeStatusText(status) {
  const map = { PAID: "已付款", UNPAID: "未付款", CANCEL: "已取消" };
  return map[status] || status || "—";
}

/**
 * 充值状态语义色类名
 * @param {string} status 支付状态枚举
 * @returns {string} 样式类名
 */
function rechargeStatusTone(status) {
  if (status === "PAID") return "is-success";
  if (status === "UNPAID") return "is-progress";
  return "is-muted";
}

/**
 * 充值支付方式转中文
 * @param {string} way 支付方式枚举
 * @returns {string} 中文方式
 */
function rechargeWayText(way) {
  const map = { ALIPAY: "支付宝", WECHAT: "微信", BANK_TRANSFER: "线下转账" };
  return map[way] || way || "—";
}

/**
 * 提现申请状态转中文
 * @param {string} status 提现状态枚举
 * @returns {string} 中文状态
 */
function withdrawStatusText(status) {
  const map = {
    APPLY: "审核中",
    VIA_AUDITING: "审核通过",
    SUCCESS: "提现成功",
    ERROR: "提现失败",
  };
  return map[status] || "审核拒绝";
}

/**
 * 提现状态语义色类名
 * @param {string} status 提现状态枚举
 * @returns {string} 样式类名
 */
function withdrawStatusTone(status) {
  if (status === "SUCCESS" || status === "VIA_AUDITING") return "is-success";
  if (status === "APPLY") return "is-progress";
  return "is-danger";
}

/**
 * 提现金额前缀：提现成功或审核通过为资金转出（-），其余不加正号避免误导为入账
 * @param {string} status 提现状态枚举
 * @returns {string} 符号前缀
 */
function withdrawAmountPrefix(status) {
  if (status === "SUCCESS" || status === "VIA_AUDITING") return "-";
  return "";
}

/**
 * 提现金额色调类名
 * @param {string} status 提现状态枚举
 * @returns {string} 样式类名
 */
function withdrawAmountTone(status) {
  if (status === "SUCCESS" || status === "VIA_AUDITING") return "is-minus";
  return "is-muted";
}

function changePage(v) {
  walletForm.pageNumber = v;
  init();
}

function changePageSize(v) {
  walletForm.pageNumber = 1;
  walletForm.pageSize = v;
  init();
}

function rechargeChangePage(v) {
  rechargeForm.pageNumber = v;
  getRechargeData();
}

function rechargeChangePageSize(v) {
  rechargeForm.pageNumber = 1;
  rechargeForm.pageSize = v;
  getRechargeData();
}

function withdrawChangePage(v) {
  withdrawApplyForm.pageNumber = v;
  getWithdrawApplyData();
}

function withdrawChangePageSize(v) {
  withdrawApplyForm.pageNumber = 1;
  withdrawApplyForm.pageSize = v;
  getWithdrawApplyData();
}

/**
 * 打开在线充值弹窗
 */
function recharge() {
  formData.price = 1;
  modal.value = true;
}

/**
 * 校验并创建在线充值单，成功后进入收银台
 */
function rechargePrice() {
  if (rechargeSubmitting.value) return;
  formDataRef.value.validate((valid) => {
    if (!valid) return;
    rechargeSubmitting.value = true;
    apiRecharge({ price: Number(formData.price) })
      .then((res) => {
        if (res.message === "success" || res.success) {
          modal.value = false;
          router.push({
            path: "/payment",
            query: { orderType: "RECHARGE", sn: res.result.rechargeSn },
          });
        }
      })
      .finally(() => {
        rechargeSubmitting.value = false;
      });
  });
}

/**
 * 打开提现申请弹窗并加载平台提现配置
 */
function withdrawalApply() {
  withdrawApplyModal.value = true;
  withdrawApplyFormData.minPrice = 0;
  withdrawApplyFormData.price = "";
  withdrawApplyFormData.type = "";
  withdrawApplyFormData.realName = "";
  withdrawApplyFormData.connectNumber = "";
  withdrawalSettingVO().then((res) => {
    if (res.code === 200 && res.result) {
      const serverMin = res.result.minPrice != null ? Number(res.result.minPrice) : 0;
      withdrawApplyFormData.minPrice = Number.isFinite(serverMin) && serverMin > 0 ? serverMin : 0;
      withdrawApplyFormData.type = res.result.type || "";
      withdrawApplyFormData.price = withdrawApplyFormData.minPrice > 0 ? withdrawApplyFormData.minPrice : "";
    }
  });
}

/**
 * 校验并提交提现申请，成功后刷新余额与提现记录
 */
function withdrawal() {
  if (withdrawSubmitting.value) return;
  withdrawApplyFormDataRef.value.validate((valid) => {
    if (!valid) return;
    withdrawSubmitting.value = true;
    apiWithdrawalApply({
      ...withdrawApplyFormData,
      realName: String(withdrawApplyFormData.realName || "").trim(),
      connectNumber: String(withdrawApplyFormData.connectNumber || "").trim(),
    })
      .then((res) => {
        if (res && res.success) {
          Message.success("提现申请已提交，请关注审核进度");
          withdrawApplyModal.value = false;
          init();
          getWithdrawApplyData();
        }
      })
      .finally(() => {
        withdrawSubmitting.value = false;
      });
  });
}
</script>

<style lang="scss" scoped>
.wallet-page {
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.page-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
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

.head-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;

  .el-button {
    margin: 0;
  }
}

.wallet-summary {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.wallet-stat {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 18px 22px;
  border-radius: 10px;
  background: #f7f8fa;
}

.stat-label {
  color: #6b7280;
  font-size: 13px;
  line-height: 20px;
}

.stat-value {
  font-size: 26px;
  font-weight: 600;
  line-height: 32px;
  font-variant-numeric: tabular-nums;

  &.is-primary {
    color: $theme_color;
  }

  &.is-muted {
    color: #14171f;
  }
}

.wallet-section {
  padding-top: 20px;
  border-top: 1px solid #eef0f3;
}

.wallet-tabs {
  display: flex;
  gap: 28px;
  margin-bottom: 16px;
  border-bottom: 1px solid #eef0f3;
}

.wallet-tab {
  position: relative;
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

.wallet-list {
  --wallet-cols: minmax(0, 1.8fr) 172px 132px;
}

.recharge-list {
  --wallet-cols: minmax(140px, 1.2fr) 154px 110px 80px 84px 154px;
}

.withdraw-list {
  --wallet-cols: minmax(136px, 1.1fr) 152px 108px 80px 152px minmax(100px, 1fr);
}

.wallet-head,
.wallet-row {
  display: grid;
  grid-template-columns: var(--wallet-cols);
  column-gap: 14px;
  align-items: center;
}

.wallet-head {
  padding: 10px 14px;
  margin-bottom: 4px;
  border-radius: 8px;
  background: #f7f8fa;
  color: #6b7280;
  font-size: 13px;
  font-weight: 500;
}

.wallet-row {
  padding: 14px;
  border-bottom: 1px solid #f0f2f5;
  border-radius: 8px;
  color: #14171f;
  font-size: 13px;
  line-height: 21px;
  transition: background-color 0.16s ease;

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background: #fafbfc;
  }
}

.wallet-time,
.wallet-tabular {
  font-variant-numeric: tabular-nums;
}

.wallet-time {
  color: #8c929f;
  font-size: 12px;
}

.wallet-sub {
  color: #5a606c;
}

.is-right {
  text-align: right;
}

.is-center {
  text-align: center;
}

.wallet-detail {
  min-width: 0;
  white-space: pre-wrap;
  word-break: break-word;
}

.wallet-money {
  font-size: 14px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;

  &.is-plus {
    color: #15803d;
  }

  &.is-minus {
    color: $theme_color;
  }

  &.is-muted {
    color: #6b7280;
  }
}

.status-text {
  font-size: 13px;
  font-weight: 500;

  &.is-success {
    color: #15803d;
  }

  &.is-progress {
    color: #c26a0a;
  }

  &.is-danger {
    color: $theme_color;
  }

  &.is-muted {
    color: #8c929f;
  }
}

.form-tip {
  margin-top: 6px;
  color: #8c929f;
  font-size: 12px;
  line-height: 18px;
  font-variant-numeric: tabular-nums;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 8px;

  .el-button {
    margin: 0;
  }
}

.page-size {
  margin: 18px 0 4px;
  display: flex;
  justify-content: flex-end;

  :deep(.el-pagination) {
    justify-content: flex-end;
  }
}

@media (max-width: 640px) {
  .page-head {
    flex-direction: column;
    align-items: flex-start;
  }

  .wallet-summary {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  .wallet-tab,
  .wallet-row {
    transition: none;
  }
}
</style>
