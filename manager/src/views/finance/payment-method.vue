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

      <el-table v-loading="loading" border stripe :data="data" empty-text="暂无支付方式汇总数据" style="width: 100%">
        <el-table-column label="日期" min-width="130">
          <template #default="{ row }">
            <span class="mgmt-time-text">{{ row.period || "-" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="支付方式" min-width="150">
          <template #default="{ row }">
            <span class="mgmt-cell-primary">{{ formatPaymentMethod(row.paymentName) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="支付笔数" min-width="110" align="right">
          <template #default="{ row }">
            <span class="mgmt-num-text">{{ formatInteger(row.payCount) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="支付金额" min-width="140" align="right">
          <template #default="{ row }">
            <span :class="Number(row.payAmount || 0) > 0 ? 'mgmt-money-in' : 'mgmt-money-muted'">
              ¥{{ formatMoney(row.payAmount) }}
            </span>
          </template>
        </el-table-column>
        <el-table-column label="退款笔数" min-width="110" align="right">
          <template #default="{ row }">
            <span class="mgmt-num-text">{{ formatInteger(row.refundCount) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="退款金额" min-width="140" align="right">
          <template #default="{ row }">
            <span :class="Number(row.refundAmount || 0) > 0 ? 'mgmt-money-out' : 'mgmt-money-muted'">
              ¥{{ formatMoney(row.refundAmount) }}
            </span>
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
import { formatInteger, formatMoney, formatPaymentMethod } from "@/utils/formatters";
import ListActionBar from "@/components/list-action-bar.vue";

defineOptions({ name: "finance-payment-method" });

const loading = ref(false);
const dateRange = ref([]);
const data = ref([]);

onMounted(() => {
  loadData();
});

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
  API_Finance.getPaymentMethodReport(buildParams())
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
  API_Finance.exportPaymentMethodReport(buildParams()).then((blob) => {
    downloadBlob(blob, "支付方式汇总.xlsx");
  });
}
</script>
