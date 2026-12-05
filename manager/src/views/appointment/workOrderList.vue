<template>
  <div class="search">
    <el-card shadow="never" class="mgmt-filter-card">
      <el-form :model="searchForm" label-width="76px" @submit.prevent @keyup.enter="handleSearch">
        <el-row :gutter="16">
          <el-col :xs="24" :sm="12" :lg="6" :xl="6">
            <el-form-item label="订单编号">
              <el-input v-model="searchForm.orderSn" clearable placeholder="请输入订单编号" />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :lg="6" :xl="6">
            <el-form-item label="工单编号">
              <el-input v-model="searchForm.workOrderSn" clearable placeholder="请输入工单编号" />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :lg="6" :xl="6">
            <el-form-item label="状态">
              <el-select v-model="searchForm.serviceStatus" clearable placeholder="全部状态">
                <el-option v-for="item in statusOptions" :key="item.value" :label="item.label" :value="item.value" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :lg="6" :xl="6">
            <el-form-item class="form-actions">
              <el-button type="primary" class="search-btn" :loading="loading" @click="handleSearch">搜索</el-button>
              <el-button @click="resetSearch">重置</el-button>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <el-card shadow="never" class="mt_10">
      <ListActionBar>
        <template #right>
          <span class="mgmt-total-count">
            共 <span class="mgmt-total-num">{{ formatInteger(total) }}</span> 条
          </span>
        </template>
      </ListActionBar>

      <el-table v-loading="loading" :data="data" border stripe empty-text="暂无预约工单" style="width: 100%">
        <el-table-column label="工单编号" min-width="185" show-overflow-tooltip>
          <template #default="{ row }">
            <span class="mgmt-sn-primary mgmt-tabular">{{ row.workOrderSn || "-" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="订单编号" min-width="185" show-overflow-tooltip>
          <template #default="{ row }">
            <span class="mgmt-sn-primary mgmt-tabular">{{ row.orderSn || "-" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="店铺" min-width="150" show-overflow-tooltip>
          <template #default="{ row }">
            <span class="mgmt-cell-primary">{{ row.storeName || "-" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="服务方式" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="row.serviceMode === 'ON_SITE' ? 'primary' : 'info'" size="small">
              {{ row.serviceMode === "ON_SITE" ? "上门" : "到店" }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="预约时间" min-width="175" align="center">
          <template #default="{ row }">
            <span class="mgmt-time-text">{{ row.appointmentTime || "-" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="状态" width="120" align="center">
          <template #default="{ row }">
            <el-tag :type="statusTagType(row.serviceStatus)" size="small">
              {{ statusText(row.serviceStatus) }}
            </el-tag>
          </template>
        </el-table-column>
      </el-table>

      <div class="mgmt-pagination-wrap mt_10">
        <el-pagination
          v-model:current-page="searchForm.pageNumber"
          v-model:page-size="searchForm.pageSize"
          :page-sizes="[10, 20, 50, 100]"
          :total="total"
          layout="total, sizes, prev, pager, next, jumper"
          size="small"
          @current-change="getData"
          @size-change="handleSearch"
        />
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { useTable } from "@/utils/useTable";
import { useRoute } from "vue-router";
import { getManagerWorkOrderPage } from "@/api/appointment";
import { formatInteger } from "@/utils/formatters";
import ListActionBar from "@/components/list-action-bar.vue";

defineOptions({ name: "managerAppointmentWorkOrders" });

const route = useRoute();

const STATUS_OPTIONS = [
  { label: "未完成", value: "OPEN" },
  { label: "待领取", value: "PENDING_CLAIM" },
  { label: "已领取", value: "CLAIMED" },
  { label: "待核销", value: "WAIT_VERIFY" },
  { label: "服务中", value: "IN_SERVICE" },
  { label: "服务结束", value: "SERVICE_ENDED" },
  { label: "已退款", value: "REFUNDED" },
  { label: "逾期未到店", value: "NO_SHOW" },
];

const statusOptions = ref(STATUS_OPTIONS);

const { loading, data, total, searchForm, getDataList: getData, handleSearch, resetSearch } = useTable(
  getManagerWorkOrderPage,
  {
    pageSize: 10,
    immediate: false,
    form: {
      orderSn: "",
      workOrderSn: "",
      serviceStatus: "",
    },
  }
);

onMounted(() => {
  const status = route.query.serviceStatus;
  if (status) {
    searchForm.serviceStatus = status;
  }
  getData();
});

function statusText(value) {
  const found = STATUS_OPTIONS.find((item) => item.value === value);
  return found ? found.label : value || "—";
}

function statusTagType(value) {
  const map = {
    OPEN: "warning",
    PENDING_CLAIM: "warning",
    CLAIMED: "primary",
    WAIT_VERIFY: "primary",
    IN_SERVICE: "primary",
    SERVICE_ENDED: "success",
    REFUNDED: "info",
    NO_SHOW: "danger",
  };
  return map[value] || "info";
}
</script>
