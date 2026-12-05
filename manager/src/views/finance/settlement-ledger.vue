<template>
  <div class="search">
    <el-card shadow="never">
      <ListActionBar>
        <el-button type="primary" @click="handleExport">导出</el-button>
        <template #right>
          <span class="mgmt-total-count">
            共 <span class="mgmt-total-num">{{ formatInteger(data.length) }}</span> 条
          </span>
        </template>
      </ListActionBar>

      <el-table v-loading="loading" border stripe :data="data" empty-text="暂无结算台账" style="width: 100%">
        <el-table-column prop="storeName" label="店铺" min-width="180" show-overflow-tooltip>
          <template #default="{ row }">
            <span class="mgmt-cell-primary">{{ row.storeName || "-" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="待结算流水" min-width="140" align="right">
          <template #default="{ row }">
            <span :class="amountClass(row.pendingFlowAmount, 'num')">
              ¥{{ formatMoney(row.pendingFlowAmount) }}
            </span>
          </template>
        </el-table-column>
        <el-table-column label="已出账未付" min-width="140" align="right">
          <template #default="{ row }">
            <span :class="amountClass(row.outUnpaidAmount, 'out')">
              ¥{{ formatMoney(row.outUnpaidAmount) }}
            </span>
          </template>
        </el-table-column>
        <el-table-column label="已对账未付" min-width="140" align="right">
          <template #default="{ row }">
            <span :class="amountClass(row.checkUnpaidAmount, 'out')">
              ¥{{ formatMoney(row.checkUnpaidAmount) }}
            </span>
          </template>
        </el-table-column>
        <el-table-column label="已付款累计" min-width="140" align="right">
          <template #default="{ row }">
            <span :class="amountClass(row.paidAmount, 'in')">
              ¥{{ formatMoney(row.paidAmount) }}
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
import { formatInteger, formatMoney } from "@/utils/formatters";
import ListActionBar from "@/components/list-action-bar.vue";

defineOptions({ name: "finance-settlement-ledger" });

const loading = ref(false);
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

function loadData() {
  loading.value = true;
  API_Finance.getSettlementLedger({})
    .then((res) => {
      if (res && res.success) data.value = res.result || [];
    })
    .finally(() => {
      loading.value = false;
    });
}

function handleExport() {
  API_Finance.exportSettlementLedger({}).then((blob) => {
    downloadBlob(blob, "结算台账.xlsx");
  });
}
</script>
