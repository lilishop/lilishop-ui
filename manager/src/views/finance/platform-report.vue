<template>
  <div class="search">
    <el-card shadow="never" class="mgmt-filter-card">
      <el-form label-width="76px" @submit.prevent @keyup.enter="loadData">
        <el-row :gutter="16">
          <el-col :xs="24" :sm="14" :lg="10" :xl="8">
            <el-form-item label="日期范围">
              <el-date-picker
                v-model="dateRange"
                type="daterange"
                range-separator="至"
                value-format="YYYY-MM-DD"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="10" :lg="6" :xl="6">
            <el-form-item label="粒度">
              <el-select v-model="params.granularity" placeholder="请选择粒度">
                <el-option label="按日" value="DAY" />
                <el-option label="按月" value="MONTH" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :lg="8" :xl="10">
            <el-form-item class="form-actions">
              <el-button type="primary" class="search-btn" :loading="loading" @click="loadData">查询</el-button>
              <el-button @click="handleReset">重置</el-button>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <el-card shadow="never" class="mt_10">
      <ListActionBar>
        <el-button type="primary" @click="handleExport">导出</el-button>
        <template #right>
          <span class="mgmt-total-count">
            共 <span class="mgmt-total-num">{{ formatInteger(data.length) }}</span> 条
          </span>
        </template>
      </ListActionBar>

      <el-table v-loading="loading" border stripe :data="data" empty-text="暂无平台经营报表数据" style="width: 100%">
        <el-table-column label="周期" min-width="115">
          <template #default="{ row }">
            <span class="mgmt-time-text">{{ row.period || "-" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="GMV / 净GMV" min-width="155" align="right">
          <template #default="{ row }">
            <div class="mgmt-cell-stack">
              <span :class="amountClass(row.gmv, 'in')">¥{{ formatMoney(row.gmv) }}</span>
              <span class="mgmt-cell-secondary mgmt-tabular">净 ¥{{ formatMoney(row.netGmv) }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="退款" min-width="115" align="right">
          <template #default="{ row }">
            <span :class="amountClass(row.refundAmount, 'out')">¥{{ formatMoney(row.refundAmount) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="佣金收入" min-width="115" align="right">
          <template #default="{ row }">
            <span :class="amountClass(row.commissionIncome, 'in')">¥{{ formatMoney(row.commissionIncome) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="券 / 礼品卡补贴" min-width="155" align="right">
          <template #default="{ row }">
            <div class="mgmt-cell-stack">
              <span class="mgmt-num-text">券 ¥{{ formatMoney(row.couponSubsidy) }}</span>
              <span class="mgmt-cell-secondary mgmt-tabular">卡 ¥{{ formatMoney(row.giftCardSubsidy) }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="抽奖商品结算" min-width="125" align="right">
          <template #default="{ row }">
            <span :class="amountClass(row.lotterySettlementPrice, 'num')">¥{{ formatMoney(row.lotterySettlementPrice) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="分销支出" min-width="115" align="right">
          <template #default="{ row }">
            <span :class="amountClass(row.distributionExpense, 'out')">¥{{ formatMoney(row.distributionExpense) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="商家应结" min-width="125" align="right">
          <template #default="{ row }">
            <span :class="amountClass(row.storeSettlementTotal, 'num')">¥{{ formatMoney(row.storeSettlementTotal) }}</span>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import * as API_Finance from "@/api/finance";
import { downloadBlob } from "@/utils/downloadBlob";
import { formatInteger, formatMoney } from "@/utils/formatters";
import ListActionBar from "@/components/list-action-bar.vue";

defineOptions({ name: "finance-platform-report" });

const loading = ref(false);
const dateRange = ref([]);
const params = ref({ granularity: "DAY" });
const data = ref([]);

onMounted(() => {
  loadData();
});

function amountClass(val, tone) {
  const num = Number(val || 0);
  if (!num) return "mgmt-money-muted";
  if (tone === "in") return "mgmt-money-in";
  if (tone === "out") return "mgmt-money-out";
  return "mgmt-num-text";
}

function buildParams() {
  const p = { ...params.value };
  if (dateRange.value && dateRange.value.length === 2) {
    p.startDate = dateRange.value[0];
    p.endDate = dateRange.value[1];
  }
  return p;
}

function loadData() {
  loading.value = true;
  API_Finance.getPlatformReport(buildParams())
    .then((res) => {
      if (res && res.success) data.value = res.result || [];
    })
    .finally(() => {
      loading.value = false;
    });
}

function handleReset() {
  dateRange.value = [];
  params.value = { granularity: "DAY" };
  loadData();
}

function handleExport() {
  API_Finance.exportPlatformReport(buildParams()).then((blob) => {
    downloadBlob(blob, "平台经营报表.xlsx");
  });
}
</script>
