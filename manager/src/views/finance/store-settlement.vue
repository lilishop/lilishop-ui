<template>
  <div class="search">
    <el-card shadow="never" class="mgmt-filter-card">
      <el-form label-width="76px" @submit.prevent @keyup.enter="loadData">
        <el-row :gutter="16">
          <el-col :xs="24" :sm="16" :lg="10" :xl="8">
            <el-form-item label="日期范围">
              <el-date-picker
                v-model="dateRange"
                type="daterange"
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                value-format="YYYY-MM-DD"
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="8" :lg="14" :xl="16">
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

      <el-table v-loading="loading" border stripe :data="data" empty-text="暂无店铺结算汇总数据" style="width: 100%">
        <el-table-column label="店铺" min-width="150" show-overflow-tooltip>
          <template #default="{ row }">
            <span class="mgmt-cell-primary">{{ row.storeName || "-" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="订单实付 / 退款" min-width="155" align="right">
          <template #default="{ row }">
            <div class="mgmt-cell-stack">
              <span :class="amountClass(row.orderPrice, 'in')">¥{{ formatMoney(row.orderPrice) }}</span>
              <span class="mgmt-cell-secondary mgmt-tabular">退 ¥{{ formatMoney(row.refundPrice) }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="佣金" min-width="115" align="right">
          <template #default="{ row }">
            <span :class="amountClass(row.commissionPrice, 'num')">¥{{ formatMoney(row.commissionPrice) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="抽奖商品结算" min-width="125" align="right">
          <template #default="{ row }">
            <span :class="amountClass(row.lotterySettlementPrice, 'num')">¥{{ formatMoney(row.lotterySettlementPrice) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="应结" min-width="120" align="right">
          <template #default="{ row }">
            <span :class="amountClass(row.billPrice, 'num')">¥{{ formatMoney(row.billPrice) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="已出账 / 已对账" min-width="155" align="right">
          <template #default="{ row }">
            <div class="mgmt-cell-stack">
              <span class="mgmt-num-text">出 ¥{{ formatMoney(row.outBillAmount) }}</span>
              <span class="mgmt-cell-secondary mgmt-tabular">对 ¥{{ formatMoney(row.checkBillAmount) }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="已付款" min-width="125" align="right">
          <template #default="{ row }">
            <span :class="amountClass(row.completeBillAmount, 'in')">¥{{ formatMoney(row.completeBillAmount) }}</span>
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

defineOptions({ name: "finance-store-settlement" });

const loading = ref(false);
const dateRange = ref([]);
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
  const p = {};
  if (dateRange.value?.length === 2) {
    p.startDate = dateRange.value[0];
    p.endDate = dateRange.value[1];
  }
  return p;
}

function loadData() {
  loading.value = true;
  API_Finance.getStoreSettlementReport(buildParams())
    .then((res) => {
      if (res && res.success) data.value = res.result || [];
    })
    .finally(() => {
      loading.value = false;
    });
}

function handleReset() {
  dateRange.value = [];
  loadData();
}

function handleExport() {
  API_Finance.exportStoreSettlementReport(buildParams()).then((blob) => {
    downloadBlob(blob, "店铺结算汇总.xlsx");
  });
}
</script>
