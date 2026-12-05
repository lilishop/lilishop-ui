<template>
  <div class="wrapper">
    <UserCenterLayout
      :tabs="walletTabs"
      :active-tab="activeWalletTabIndex"
      @tab-change="handleTabChange"
    >

    <div class="wallet-summary">
      <div class="wallet-stat">
        <div class="label">账户余额</div>
        <div class="value">￥{{ $filters.unitPrice(memberDeposit) }}</div>
      </div>
      <div class="wallet-stat">
        <div class="label">冻结金额</div>
        <div class="value is-muted">￥{{ $filters.unitPrice(frozenDeposit) }}</div>
      </div>
    </div>
    <div class="account-btns">
      <el-button type="primary" @click="recharge">在线充值</el-button>
      <el-button @click="withdrawalApply">申请提现</el-button>
    </div>
    <el-dialog v-model="modal" width="530">
      <template #header><p>
        <el-icon><Edit /></el-icon>
        <span>充值金额</span>
      </p></template>
      <div>
        <el-form
          ref="formDataRef"
          label-width="100px"
          :model="formData"
          :rules="formValidate"
          label-position="left"
        >
          <el-form-item label="充值金额" prop="price">
            <el-input v-model="formData.price" maxlength="9" number size="large"
            ><template #append><span>元</span></template></el-input>
          </el-form-item>
        </el-form>
      </div>
      <template #footer><div style="text-align: center">
        <el-button size="large" type="primary" @click="rechargePrice">充值</el-button>
      </div></template>
    </el-dialog>
    <!-- 提现申请 -->
    <el-dialog v-model="withdrawApplyModal" width="530">
      <template #header><p>
        <el-icon><Edit /></el-icon>
        <span>提现金额</span>
      </p></template>
      <div>
        <el-form
          ref="withdrawApplyFormDataRef"
          label-width="120px"
          :model="withdrawApplyFormData"
          :rules="withdrawApplyFormValidate"
        >
          <el-form-item label="提现类型" prop="type">
            <el-select v-model="withdrawApplyFormData.type" disabled>
              <el-option value="ALI">支付宝</el-option>
              <el-option value="WECHAT">微信</el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="提现金额" prop="price">
            <el-input
              v-model="withdrawApplyFormData.price"
              maxlength="9"
              number
              size="large"
            ><template #append><span>元</span></template></el-input>
            <span class="form-tip">最低提现金额 {{ withdrawApplyFormData.minPrice }}元</span>
          </el-form-item>
          <el-form-item v-if="withdrawApplyFormData.type === 'ALI'" label="真实姓名" prop="realName">
            <el-input
              v-model="withdrawApplyFormData.realName"
              maxlength="9"
              number
              size="large"
            ></el-input>
          </el-form-item>
          <el-form-item v-if="withdrawApplyFormData.type === 'ALI'" label="第三方登录账号" prop="connectNumber">
            <el-input
              v-model="withdrawApplyFormData.connectNumber"
              maxlength="9"
              number
              size="large"
            ></el-input>
          </el-form-item>
        </el-form>
      </div>
      <template #footer><div style="text-align: center">
        <el-button size="large" type="primary" @click="withdrawal">提现</el-button>
      </div></template>
    </el-dialog>

    <div v-show="activeWalletTab === 'log'" v-loading="listLoading">
      <empty v-if="!(logColumnsData.records || []).length" />
      <div v-else class="wallet-list log-list">
        <div class="wallet-head">
          <span>时间</span>
          <span class="is-right">金额</span>
          <span>变动日志</span>
        </div>
        <div class="wallet-row" v-for="(row, index) in logColumnsData.records" :key="row.id || index">
          <div class="wallet-time">{{ row.createTime }}</div>
          <div class="wallet-money is-right" :class="row.money > 0 ? 'is-plus' : 'is-minus'">
            <span v-if="row.money > 0">{{ $filters.unitPrice(row.money, '+ ¥') }}</span>
            <span v-else-if="row.money < 0">{{ $filters.unitPrice(0 - row.money, '- ¥') }}</span>
            <span v-else>¥0.00</span>
          </div>
          <div class="wallet-detail">{{ row.detail }}</div>
        </div>
      </div>
      <div class="page-size">
        <el-pagination v-model:current-page="walletForm.pageNumber" v-model:page-size="walletForm.pageSize"
          :page-sizes="[20, 50, 100]" :total="logColumnsData.total" @current-change="changePage"
          @size-change="changePageSize" layout="total, sizes, prev, pager, next, jumper"></el-pagination>
      </div>
    </div>

    <div v-show="activeWalletTab === 'recharge'" v-loading="listLoading">
      <empty v-if="!(rechargeListData.records || []).length" />
      <div v-else class="wallet-list recharge-list">
        <div class="wallet-head">
          <span>充值时间</span>
          <span>支付单号</span>
          <span class="is-right">充值金额</span>
          <span>支付状态</span>
          <span>支付方式</span>
          <span>支付时间</span>
        </div>
        <div class="wallet-row" v-for="(row, index) in rechargeListData.records" :key="row.rechargeSn || index">
          <div class="wallet-time">{{ row.createTime }}</div>
          <div class="wallet-detail wallet-tabular">{{ row.rechargeSn }}</div>
          <div class="wallet-money is-right" :class="row.payStatus === 'PAID' ? 'is-plus' : 'is-muted'">
            {{ $filters.unitPrice(row.rechargeMoney, row.payStatus === 'PAID' ? '+ ¥' : '¥') }}
          </div>
          <div>
            <el-tag size="small" :type="rechargeStatusTagType(row.payStatus)">
              {{ rechargeStatusText(row.payStatus) }}
            </el-tag>
          </div>
          <div>{{ rechargeWayText(row.rechargeWay) }}</div>
          <div class="wallet-time">{{ row.payTime || '—' }}</div>
        </div>
      </div>
      <div class="page-size">
        <el-pagination v-model:current-page="rechargeForm.pageNumber" v-model:page-size="rechargeForm.pageSize"
          :page-sizes="[20, 50, 100]" :total="rechargeListData.total" @current-change="rechargeChangePage"
          @size-change="rechargeChangePageSize" layout="total, sizes, prev, pager, next, jumper"></el-pagination>
      </div>
    </div>

    <div v-show="activeWalletTab === 'withdrawApply'" v-loading="listLoading">
      <empty v-if="!(withdrawApplyColumnsListData.records || []).length" />
      <div v-else class="wallet-list withdraw-list">
        <div class="wallet-head">
          <span>申请时间</span>
          <span>提现单号</span>
          <span class="is-right">提现金额</span>
          <span>提现状态</span>
          <span>审核时间</span>
          <span>审核备注</span>
        </div>
        <div class="wallet-row" v-for="(row, index) in withdrawApplyColumnsListData.records" :key="row.sn || index">
          <div class="wallet-time">{{ row.createTime }}</div>
          <div class="wallet-detail wallet-tabular">{{ row.sn }}</div>
          <div class="wallet-money is-right" :class="row.applyStatus === 'VIA_AUDITING' ? 'is-plus' : 'is-minus'">
            {{ $filters.unitPrice(row.applyMoney, row.applyStatus === 'VIA_AUDITING' ? '+ ¥' : '¥') }}
          </div>
          <div>
            <el-tag size="small" :type="withdrawStatusTagType(row.applyStatus)">
              {{ withdrawStatusText(row.applyStatus) }}
            </el-tag>
          </div>
          <div class="wallet-time">{{ row.inspectTime || '—' }}</div>
          <div class="wallet-detail">{{ row.inspectRemark || '—' }}</div>
        </div>
      </div>
      <div class="page-size">
        <el-pagination v-model:current-page="withdrawApplyForm.pageNumber" v-model:page-size="withdrawApplyForm.pageSize"
          :page-sizes="[20, 50, 100]" :total="withdrawApplyColumnsListData.total" @current-change="withdrawChangePage"
          @size-change="withdrawChangePageSize" layout="total, sizes, prev, pager, next, jumper"></el-pagination>
      </div>
    </div>
    </UserCenterLayout>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from "vue";
import { useRouter } from "vue-router";
import { Message } from "@/utils/message";
import {getDepositLog, getMembersWallet, getRecharge, getWithdrawApply, recharge as apiRecharge, withdrawalApply as apiWithdrawalApply} from '@/api/member';
import {withdrawalSettingVO} from "@/api/pay";
import { Edit } from '@element-plus/icons-vue';

defineOptions({ name: 'MoneyManagement' });

const router = useRouter();

const formDataRef = ref(null);
const withdrawApplyFormDataRef = ref(null);

const activeWalletTab = ref("log");
const walletTabs = ["余额日志", "充值记录", "提现记录"]; // 钱包页签
const walletTabKeys = ["log", "recharge", "withdrawApply"]; // 页签对应标识
const activeWalletTabIndex = computed(() => {
  const index = walletTabKeys.indexOf(activeWalletTab.value);
  return index > -1 ? index : 0;
});
const frozenDeposit = ref(0); // 冻结余额
const memberDeposit = ref(0); // 余额

const modal = ref(false); // 余额充值
const withdrawApplyModal = ref(false); // 提现申请
const formData = reactive({
  // 充值金额
  price: 1
});
// 提现金额
const withdrawApplyFormData = reactive({
  price: 1,
  minPrice: 1,
  type: '',
  realName: '',
  connectNumber: '',
});
// 余额日志
const walletForm = reactive({
  // 搜索框初始化对象
  pageNumber: 1,
  pageSize: 20
});
// 充值记录
const rechargeForm = reactive({
  // 搜索框初始化对象
  pageNumber: 1, // 当前页数
  pageSize: 20 // 页面大小
});
// 提现记录
const withdrawApplyForm = reactive({
  // 搜索框初始化对象
  pageNumber: 1, // 当前页数
  pageSize: 20 // 页面大小
});
// 提现申请校验
const withdrawApplyFormValidate = {
  price: [
    {required: true, message: '请输入大于0小于9999的合法提现金额'},
    {
      pattern: /^[1-9]\d{0,3}(\.\d{1,2})?$/,
      message: '请输入大于0小于9999的合法提现金额',
      trigger: 'change'
    }
  ],
  realName: [
    {required: true, message: '请输入真实姓名'},
  ],
  connectNumber: [
    {required: true, message: '请输入第三方登录账号'},
  ],
};
const formValidate = {
  price: [
    {required: true, message: '请输入大于等于1小于9999的合法充值金额'},
    {
      pattern: /^[1-9]\d{0,3}(\.\d{1,2})?$/,
      message: '请输入大于等于1小于9999的合法充值金额',
      trigger: 'change'
    }
  ]
};
const listLoading = ref(false);
const logColumnsData = ref({});
const rechargeListData = ref({});
const withdrawApplyColumnsListData = ref({});

onMounted(() => {
  init();
});

// 初始化数据
function init() {
  getMembersWallet().then((res) => {
    frozenDeposit.value = res.result.memberFrozenWallet;
    memberDeposit.value = res.result.memberWallet;
  });
  listLoading.value = true;
  getDepositLog(walletForm)
    .then((res) => {
      if (res.message === 'success') {
        logColumnsData.value = res.result;
      }
    })
    .finally(() => {
      listLoading.value = false;
    });
}
function tabPaneChange(v) {
  activeWalletTab.value = v;
  if (v === 'recharge') {
    getRechargeData();
  }
  if (v === 'log') {
    init();
  }
  if (v === 'withdrawApply') {
    getWithdrawApplyData();
  }
}
// 页签切换
function handleTabChange(index) {
  tabPaneChange(walletTabKeys[index]);
}
// 充值记录
function getRechargeData() {
  listLoading.value = true;
  getRecharge(rechargeForm)
    .then((res) => {
      if (res.message === 'success') {
        rechargeListData.value = res.result;
      }
    })
    .finally(() => {
      listLoading.value = false;
    });
}
// 提现记录
function getWithdrawApplyData() {
  listLoading.value = true;
  getWithdrawApply(withdrawApplyForm)
    .then((res) => {
      if (res.message === 'success') {
        withdrawApplyColumnsListData.value = res.result;
      }
    })
    .finally(() => {
      listLoading.value = false;
    });
}
function rechargeStatusText (status) {
  const map = { PAID: '已付款', UNPAID: '未付款', CANCEL: '已取消' }
  return map[status] || status || '—'
}
/**
 * 返回充值支付状态对应的语义标签色
 * @param {string} status 支付状态枚举
 * @returns {string} el-tag type
 */
function rechargeStatusTagType (status) {
  const map = { PAID: 'success', UNPAID: 'warning', CANCEL: 'info' }
  return map[status] || 'info'
}
function rechargeWayText (way) {
  const map = { ALIPAY: '支付宝', WECHAT: '微信', BANK_TRANSFER: '线下转账' }
  return map[way] || way || '—'
}
function withdrawStatusText (status) {
  const map = {
    APPLY: '申请中',
    VIA_AUDITING: '审核通过',
    SUCCESS: '提现成功',
    ERROR: '提现失败'
  }
  return map[status] || '审核拒绝'
}
/**
 * 返回提现状态对应的语义标签色
 * @param {string} status 提现状态枚举
 * @returns {string} el-tag type
 */
function withdrawStatusTagType (status) {
  const map = {
    APPLY: 'warning',
    VIA_AUDITING: 'primary',
    SUCCESS: 'success',
    ERROR: 'danger'
  }
  return map[status] || 'danger'
}
// 余额日志
function changePage(v) {
  walletForm.pageNumber = v;
  init();
}
function changePageSize(v) {
  walletForm.pageNumber = 1;
  walletForm.pageSize = v;
  init();
}
// 充值记录
function rechargeChangePage(v) {
  rechargeForm.pageNumber = v;
  getRechargeData();
}
function rechargeChangePageSize(v) {
  rechargeForm.pageNumber = 1;
  rechargeForm.pageSize = v;
  getRechargeData();
}
// 提现记录
function withdrawChangePage(v) {
  withdrawApplyForm.pageNumber = v;
  getWithdrawApplyData();
}
function withdrawChangePageSize(v) {
  withdrawApplyForm.pageNumber = 1;
  withdrawApplyForm.pageSize = v;
  getWithdrawApplyData();
}
// 弹出在线充值框
function recharge() {
  formData.price = 1;
  modal.value = true;
}
// 在线充值
function rechargePrice() {
  formDataRef.value.validate((valid) => {
    if (valid) {
      apiRecharge(formData).then((res) => {
        if (res.message === 'success') {
          router.push({
            path: '/payment',
            query: {orderType: 'RECHARGE', sn: res.result.rechargeSn}
          });
        }
      });
    }
  });
}
// 申请提现弹出框
function withdrawalApply() {
  withdrawApplyModal.value = true;
  withdrawApplyFormData.minPrice = 1;
  withdrawApplyFormData.price = 1;
  withdrawApplyFormData.type = '';
  withdrawApplyFormData.realName = '';
  withdrawApplyFormData.connectNumber = '';
  withdrawalSettingVO().then((res) => {
    if (res.code === 200) {
      withdrawApplyFormData.minPrice = res.result.minPrice;
      withdrawApplyFormData.type = res.result.type;
      withdrawApplyFormData.price = 1;
    }
  });
}
// 提现
function withdrawal() {
  withdrawApplyFormDataRef.value.validate((valid) => {
    if (valid) {
      apiWithdrawalApply(withdrawApplyFormData).then((res) => {
        if (res && res.success) {
          Message.success('提现申请成功，关注提现状态');
          withdrawApplyModal.value = false;
          init(); // 余额查询
          getWithdrawApplyData(); // 提现记录
        }
      });
    }
  });
}
</script>

<style lang="scss" scoped>
.wallet-summary {
  display: flex;
  gap: 16px;
  margin-bottom: 16px;
}

.wallet-stat {
  flex: 1;
  padding: 16px 20px;
  background: var(--lili-surface-card, #fff);
  border: 1px solid var(--lili-border-base, #e4e7ed);
  border-radius: var(--lili-radius-lg, 8px);

  .label {
    color: var(--lili-text-secondary, #606266);
    font-size: 14px;
    line-height: 22px;
  }

  .value {
    margin-top: 4px;
    color: $theme_color;
    font-size: 28px;
    font-weight: 600;
    line-height: 1.2;
    font-variant-numeric: tabular-nums;

    &.is-muted {
      color: var(--lili-text-primary, #303133);
      font-size: 22px;
    }
  }
}

.account-btns {
  display: flex;
  gap: 12px;
  margin-bottom: 12px;
}

.form-tip {
  color: var(--lili-text-secondary, #606266);
  font-size: 13px;
}

.wallet-list {
  --wallet-cols: 180px 130px minmax(0, 1fr);
}

.recharge-list,
.withdraw-list {
  --wallet-cols: 156px minmax(120px, 1.1fr) 110px 88px 88px 156px;
}

.withdraw-list {
  --wallet-cols: 156px minmax(120px, 1fr) 110px 88px 156px minmax(100px, 1fr);
}

.wallet-head,
.wallet-row {
  display: grid;
  grid-template-columns: var(--wallet-cols);
  column-gap: 12px;
  align-items: center;
}

.wallet-head {
  padding: 0 8px 10px;
  color: var(--lili-text-secondary, #606266);
  font-size: 13px;
  font-weight: 500;
}

.wallet-row {
  padding: 14px 8px;
  border-top: 1px solid var(--lili-border-base, #e4e7ed);
  color: var(--lili-text-primary, #303133);
  font-size: 14px;
  line-height: 22px;
}

.wallet-time,
.wallet-tabular {
  font-variant-numeric: tabular-nums;
}

.wallet-time {
  color: var(--lili-text-secondary, #606266);
  font-size: 13px;
}

.is-right {
  text-align: right;
}

.wallet-detail {
  min-width: 0;
  white-space: pre-wrap;
  word-break: break-all;
}

.wallet-money {
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;

  &.is-plus {
    color: var(--lili-color-money-in, #2f7d32);
  }

  &.is-minus {
    color: var(--lili-color-money-out, #c93b3b);
  }

  &.is-muted {
    color: var(--lili-text-secondary, #606266);
  }
}

.page-size {
  margin: 16px 0;
  display: flex;
  justify-content: flex-end;

  :deep(.el-pagination) {
    justify-content: flex-end;
  }
}
</style>
