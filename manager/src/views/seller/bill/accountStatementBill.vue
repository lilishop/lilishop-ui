<template>
  <div class="search">
    <el-card shadow="never" class="mgmt-filter-card">
      <el-form
        ref="searchFormRef"
        :model="searchForm"
        label-width="72px"
        @submit.prevent="handleSearch"
      >
        <el-row :gutter="12">
          <el-col :xs="24" :sm="12" :md="7">
            <el-form-item label="账单编号" prop="sn">
              <el-input
                v-model="searchForm.sn"
                name="sn"
                autocomplete="off"
                spellcheck="false"
                placeholder="请输入账单编号"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="10">
            <el-form-item label="出账时间">
              <el-date-picker
                v-model="selectDate"
                type="daterange"
                value-format="YYYY-MM-DD HH:mm:ss"
                :default-time="defaultTime"
                clearable
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                style="width: 100%"
                @change="selectDateRange"
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :md="7" class="mgmt-filter-actions">
            <el-button type="primary" native-type="submit">搜索</el-button>
            <el-button @click="handleReset">重置</el-button>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <el-card shadow="never" class="mt_10">
      <ListActionBar>
        <el-button type="primary" :loading="exportLoading" @click="handleExportList">导出列表</el-button>
        <el-button
          :disabled="selectCount === 0"
          :loading="batchDownloadLoading"
          @click="handleBatchDownload"
        >
          批量下载{{ selectCount > 0 ? ` (${selectCount})` : "" }}
        </el-button>
        <template #right>
          <span class="mgmt-total-count" aria-live="polite">
            共 <span class="mgmt-total-num">{{ formatInteger(total) }}</span> 张对账单
          </span>
        </template>
      </ListActionBar>

      <el-table
        ref="table"
        v-loading="loading"
        border
        stripe
        row-key="id"
        :data="data"
        empty-text="暂无对账单数据"
        style="width: 100%"
        @selection-change="changeSelect"
      >
        <el-table-column type="selection" width="48" align="center" />
        <el-table-column prop="sn" label="账单号" min-width="170" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row" class="mgmt-cell-primary mgmt-tabular">{{ row.sn || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="storeName" label="店铺名称" min-width="120" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row">{{ row.storeName || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="结算时间段" width="196">
          <template #default="{ row }">
            <div v-if="row && (row.startTime || row.endTime)" class="mgmt-time-stack">
              <span class="mgmt-time-line mgmt-tabular">
                <span class="mgmt-time-label">起</span>{{ row.startTime || "—" }}
              </span>
              <span class="mgmt-time-line is-sub mgmt-tabular">
                <span class="mgmt-time-label">止</span>{{ row.endTime || "—" }}
              </span>
            </div>
            <span v-else class="mgmt-empty-dash">—</span>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="生成时间" width="160">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-tabular">{{ row.createTime || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="结算金额" width="116" align="right">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-amount-strong mgmt-tabular">
              ¥{{ formatMoney(row.billPrice) }}
            </span>
          </template>
        </el-table-column>
        <el-table-column label="状态" width="86" align="center">
          <template #default="{ row }">
            <el-tag v-if="row" size="small" effect="light" :type="billStatusTagType(row.billStatus)">
              {{ billStatusText(row.billStatus) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="74" align="right" fixed="right">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-row-actions">
              <router-link
                :to="{ name: 'bill-detail', query: { id: row.id } }"
                class="el-link el-link--primary mgmt-action-link"
              >
                详细
              </router-link>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <div class="mgmt-pagination-wrap mt_10">
        <el-pagination
          v-model:current-page="searchForm.pageNumber"
          v-model:page-size="searchForm.pageSize"
          :page-sizes="[20, 50, 100]"
          :total="total"
          layout="total, sizes, prev, pager, next, jumper"
          size="small"
          @current-change="changePage"
          @size-change="changePageSize"
        />
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from "vue";
import * as API_Shop from "@/api/shops";
import * as API_Finance from "@/api/finance";
import { downloadBlob } from "@/utils/downloadBlob";
import { Message } from "@/utils/message";
import ListActionBar from "@/components/list-action-bar.vue";
import { formatInteger, formatMoney } from "@/utils/formatters";

defineOptions({ name: "account-statement-bill" });

const searchFormRef = ref(null);
const table = ref(null);

const loading = ref(true);
const exportLoading = ref(false);
const batchDownloadLoading = ref(false);
const defaultTime = ref([new Date(2000, 0, 1, 0, 0, 0), new Date(2000, 0, 1, 23, 59, 59)]);
const searchForm = reactive({
  pageNumber: 1,
  pageSize: 20,
  sort: "createTime",
  order: "desc",
  sn: "",
  billStatus: "CHECK",
  startDate: "",
  endDate: "",
});
const selectDate = ref(null);
const selectList = ref([]);
const selectCount = ref(0);
const data = ref([]);
const total = ref(0);

function billStatusText(v) {
  const map = { OUT: "已出账", CHECK: "已对账", COMPLETE: "已付款" };
  return map[v] || v || "—";
}

function billStatusTagType(v) {
  const map = { OUT: "primary", CHECK: "warning", COMPLETE: "success" };
  return map[v] || "success";
}

function init() {
  getDataList();
}

function changePage(v) {
  searchForm.pageNumber = v;
  getDataList();
  clearSelectAll();
}

function changePageSize(v) {
  searchForm.pageNumber = 1;
  searchForm.pageSize = v;
  getDataList();
}

function handleSearch() {
  searchForm.pageNumber = 1;
  getDataList();
}

/** 重置筛选条件并重新查询第 1 页。 */
function handleReset() {
  searchForm.sn = "";
  searchForm.startDate = "";
  searchForm.endDate = "";
  selectDate.value = null;
  searchForm.pageNumber = 1;
  getDataList();
}

function clearSelectAll() {
  table.value?.clearSelection();
}

function changeSelect(e) {
  selectList.value = e;
  selectCount.value = e.length;
}

function selectDateRange(v) {
  if (v && v.length === 2) {
    searchForm.startDate = v[0];
    searchForm.endDate = v[1];
  } else {
    searchForm.startDate = "";
    searchForm.endDate = "";
  }
}

function getDataList() {
  loading.value = true;
  searchForm.billStatus = "CHECK";
  API_Shop.getBuyBillPage(searchForm)
    .then((res) => {
      if (res && res.success) {
        data.value = res.result.records || [];
        total.value = res.result.total || 0;
      }
    })
    .finally(() => {
      loading.value = false;
    });
}

function handleExportList() {
  if (exportLoading.value) return;
  exportLoading.value = true;
  const params = { ...searchForm, billStatus: "CHECK" };
  API_Finance.exportBillList(params)
    .then((blob) => {
      downloadBlob(blob, "对账单列表.xlsx");
    })
    .catch(() => {
      Message.error("导出对账单失败，请稍后重试");
    })
    .finally(() => {
      exportLoading.value = false;
    });
}

function handleBatchDownload() {
  if (batchDownloadLoading.value) return;
  if (selectCount.value <= 0) {
    Message.warning("请先选择结算单");
    return;
  }
  batchDownloadLoading.value = true;
  const billIds = selectList.value.map((item) => item.id);
  API_Finance.batchDownloadBills(billIds)
    .then((blob) => {
      downloadBlob(blob, "对账单批量下载.zip");
    })
    .catch(() => {
      Message.error("批量下载对账单失败，请稍后重试");
    })
    .finally(() => {
      batchDownloadLoading.value = false;
    });
}

onMounted(() => {
  init();
});
</script>
