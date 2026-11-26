<template>
  <div class="search paid-member-records-page">
    <!-- 顶部筛选表单 -->
    <el-card shadow="never" class="filter-card">
      <el-form
        :model="query"
        label-width="72px"
        class="records-filter-form"
        @submit.prevent
        @keyup.enter="search"
      >
        <el-row :gutter="16">
          <el-col :xs="24" :sm="12" :md="8" :lg="6" :xl="5">
            <el-form-item label="客户名称" prop="keyword">
              <el-input v-model="query.keyword" placeholder="请输入客户昵称" clearable />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="6" :xl="5">
            <el-form-item label="会员ID" prop="memberId">
              <el-input v-model="query.memberId" placeholder="请输入会员ID" clearable />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="6" :xl="5">
            <el-form-item label="支付状态" prop="status">
              <el-select v-model="query.status" clearable placeholder="全部状态">
                <el-option label="未支付" value="UNPAID" />
                <el-option label="已支付" value="PAID" />
                <el-option label="已取消" value="CANCELLED" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="24" :lg="6" :xl="9">
            <el-form-item class="form-actions">
              <el-button type="primary" class="search-btn" @click="search">搜索</el-button>
              <el-button @click="reset">重置</el-button>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <!-- 付费记录表格 -->
    <el-card shadow="never" class="table-card mt_10">
      <list-action-bar>
        <el-button type="primary" :loading="exporting" @click="exportRecords">导出记录</el-button>
        <el-button @click="router.push({ name: 'paid-member-settings' })">付费会员</el-button>
        <template #right>
          <span class="total-count">共 <strong class="total-num">{{ total }}</strong> 条付费记录</span>
        </template>
      </list-action-bar>

      <el-table
        v-loading="loading"
        :data="rows"
        border
        stripe
        row-key="sn"
        empty-text="暂无付费会员记录"
        style="width: 100%"
      >
        <!-- 订单 / 会员方案 -->
        <el-table-column label="会员方案 / 订单号" min-width="210">
          <template #default="{ row }">
            <div v-if="row" class="cell-stack">
              <div class="plan-line">
                <span class="cell-primary" :title="name(row)">{{ name(row) }}</span>
                <span v-if="row.months" class="months-badge tabular-num">
                  {{ row.months }} 个月
                </span>
              </div>
              <span class="cell-secondary tabular-num" :title="row.sn || ''">
                单号：{{ row.sn || "-" }}
              </span>
            </div>
          </template>
        </el-table-column>

        <!-- 客户信息 -->
        <el-table-column label="客户信息" min-width="190">
          <template #default="{ row }">
            <div v-if="row" class="cell-stack">
              <span class="cell-primary" :title="row.memberName">{{ row.memberName || "-" }}</span>
              <span class="cell-secondary tabular-num" :title="String(row.memberId || '')">
                ID：{{ row.memberId || "-" }}
              </span>
            </div>
          </template>
        </el-table-column>

        <!-- 付费金额 / 方式 -->
        <el-table-column label="付费金额" width="144" align="right">
          <template #default="{ row }">
            <div v-if="row" class="money-stack">
              <span :class="['amount-text', row.status === 'PAID' ? 'is-paid' : 'is-unpaid']">
                ¥ {{ formatMoney(row.amount) }}
              </span>
              <span class="pay-method">{{ formatPaymentMethod(row.paymentMethod) }}</span>
            </div>
          </template>
        </el-table-column>

        <!-- 支付状态 -->
        <el-table-column label="支付状态" width="102" align="center">
          <template #default="{ row }">
            <el-tag v-if="row" :type="statusTagType(row)" size="small" effect="light">
              {{ status(row) }}
            </el-tag>
          </template>
        </el-table-column>

        <!-- 会员状态 -->
        <el-table-column label="会员状态" width="102" align="center">
          <template #default="{ row }">
            <el-tag v-if="row" :type="membershipTagType(row)" size="small" effect="light">
              {{ membership(row) }}
            </el-tag>
          </template>
        </el-table-column>

        <!-- 有效期 -->
        <el-table-column label="会员有效期" width="212">
          <template #default="{ row }">
            <div v-if="row" class="time-stack">
              <span class="time-line tabular-num">
                <span class="time-label">生效</span>{{ row.startTime || "-" }}
              </span>
              <span class="time-line is-sub tabular-num">
                <span class="time-label">到期</span>{{ row.endTime || "-" }}
              </span>
            </div>
          </template>
        </el-table-column>

        <!-- 交易时间 -->
        <el-table-column label="交易时间" width="212">
          <template #default="{ row }">
            <div v-if="row" class="time-stack">
              <span class="time-line tabular-num">
                <span class="time-label">创建</span>{{ row.createTime || "-" }}
              </span>
              <span class="time-line is-sub tabular-num">
                <span class="time-label">支付</span>{{ row.payTime || "-" }}
              </span>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <!-- 底部分页 -->
      <div class="pagination-wrap mt_10">
        <el-pagination
          v-model:current-page="query.pageNumber"
          v-model:page-size="query.pageSize"
          :page-sizes="[20, 50, 100]"
          :total="total"
          layout="total, sizes, prev, pager, next, jumper"
          size="small"
          @current-change="load"
          @size-change="handleSizeChange"
        />
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from "vue";
import { useRouter } from "vue-router";
import { ElMessage } from "element-plus";
import ListActionBar from "@/components/list-action-bar.vue";
import { getPaidOrders } from "@/api/paid-member";

defineOptions({ name: "paidMemberRecords" });

const router = useRouter();
const query = reactive({ keyword: "", memberId: "", status: "", pageNumber: 1, pageSize: 20 });
const rows = ref([]);
const total = ref(0);
const loading = ref(false);
const exporting = ref(false);
let request = 0;

const time = (value) => (value ? new Date(String(value).replace(/-/g, "/")).getTime() : 0);

function status(row) {
  return row.status === "UNPAID" && time(row.payDeadline) < Date.now()
    ? "已超时"
    : { UNPAID: "未支付", PAID: "已支付", CANCELLED: "已取消" }[row.status] || row.status;
}

/** 映射支付状态的语义标签类型。 */
function statusTagType(row) {
  const label = status(row);
  if (label === "已支付") return "success";
  if (label === "未支付") return "warning";
  return "info";
}

function membership(row) {
  return row.status !== "PAID"
    ? "未开通"
    : time(row.startTime) > Date.now()
      ? "待生效"
      : time(row.endTime) <= Date.now()
        ? "已到期"
        : "有效";
}

/** 映射会员状态的语义标签类型。 */
function membershipTagType(row) {
  const label = membership(row);
  if (label === "有效") return "success";
  if (label === "待生效") return "primary";
  return "info";
}

function name(row) {
  try {
    return JSON.parse(row.configSnapshot).name || "付费会员";
  } catch {
    return "付费会员";
  }
}

/** 以元展示付费金额，保留两位小数并使用千分位；不改变金额口径。 */
function formatMoney(val) {
  const num = Number(val || 0);
  return num.toLocaleString("zh-CN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

/** 将常见支付方式编码映射为中文展示，未知编码保留原值。 */
function formatPaymentMethod(method) {
  if (!method) return "-";
  const map = {
    WECHAT: "微信支付",
    ALIPAY: "支付宝",
    WALLET: "余额支付",
    BANK_TRANSFER: "线下转账",
  };
  return map[method] || method;
}

async function load() {
  const id = ++request;
  loading.value = true;
  try {
    const res = await getPaidOrders({ ...query });
    if (id === request && res.success) {
      rows.value = res.result.records || [];
      total.value = res.result.total || 0;
    }
  } finally {
    if (id === request) loading.value = false;
  }
}

function search() {
  query.pageNumber = 1;
  load();
}

function reset() {
  query.keyword = "";
  query.memberId = "";
  query.status = "";
  search();
}

function handleSizeChange(size) {
  query.pageSize = size;
  query.pageNumber = 1;
  load();
}

async function exportRecords() {
  exporting.value = true;
  try {
    const list = [];
    const filters = { ...query };
    let page = 1;
    while (true) {
      const res = await getPaidOrders({ ...filters, pageNumber: page, pageSize: 100 });
      if (!res.success) return;
      const records = res.result.records || [];
      if (!records.length) break;
      list.push(...records);
      if (list.length >= res.result.total) break;
      if (list.length >= 10000) {
        ElMessage.warning("一次最多导出10000条，请缩小筛选范围");
        return;
      }
      page++;
    }
    const quote = (value) => {
      let text = String(value ?? "");
      if (/^[=+\-@]/.test(text)) text = "'" + text;
      return '"' + text.replace(/"/g, '""') + '"';
    };
    const csv = [
      [
        "会员费订单号",
        "客户",
        "会员ID",
        "会员名称",
        "付费金额",
        "有效月数",
        "支付状态",
        "会员状态",
        "支付时间",
        "生效时间",
        "到期时间",
        "支付方式",
      ],
      ...list.map((r) => [
        r.sn,
        r.memberName,
        r.memberId,
        name(r),
        r.amount,
        r.months,
        status(r),
        membership(r),
        r.payTime,
        r.startTime,
        r.endTime,
        r.paymentMethod,
      ]),
    ]
      .map((row) => row.map(quote).join(","))
      .join("\r\n");
    const url = URL.createObjectURL(new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "付费记录.csv";
    a.click();
    URL.revokeObjectURL(url);
  } finally {
    exporting.value = false;
  }
}

onMounted(load);
</script>

<style lang="scss" scoped>
.filter-card {
  :deep(.el-card__body) {
    padding: 18px 20px 2px;
  }
  .el-form-item {
    margin-bottom: 16px;
  }
  :deep(.el-input),
  :deep(.el-select) {
    width: 100%;
  }
  .search-btn {
    margin-left: 0;
  }
  .form-actions :deep(.el-form-item__content) {
    margin-left: 0 !important;
    justify-content: flex-end;
    gap: 8px;
  }
  .form-actions :deep(.el-button + .el-button) {
    margin-left: 0;
  }
}
.total-count {
  color: #606266;
  font-size: 13px;
}
.total-num {
  color: #303133;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
.cell-stack {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}
.plan-line {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.cell-primary {
  color: #303133;
  font-weight: 600;
  line-height: 1.4;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.months-badge {
  color: #606266;
  font-size: 12px;
  flex-shrink: 0;
}
.cell-secondary {
  color: #606266;
  font-size: 12px;
  line-height: 1.4;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.tabular-num {
  font-variant-numeric: tabular-nums;
}
.money-stack {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
}
.amount-text {
  font-size: 14px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  &.is-paid {
    color: #2f7d32;
  }
  &.is-unpaid {
    color: #606266;
  }
}
.pay-method {
  color: #606266;
  font-size: 12px;
  line-height: 1.4;
}
.time-stack {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.time-line {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #303133;
  font-size: 12px;
  line-height: 1.45;
  white-space: nowrap;
  &.is-sub {
    color: #606266;
  }
}
.time-label {
  color: #909399;
  flex-shrink: 0;
}
.pagination-wrap {
  display: flex;
  justify-content: flex-end;
  padding-top: 6px;
  overflow-x: auto;
}
</style>
