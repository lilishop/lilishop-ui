<template>
  <div class="search">
    <el-card shadow="never" class="mgmt-filter-card">
      <el-form
        ref="searchFormRef"
        :model="searchForm"
        label-width="72px"
        @keyup.enter="handleSearch"
      >
        <el-row :gutter="12">
          <el-col :span="7">
            <el-form-item label="账单编号" prop="sn">
              <el-input
                v-model="searchForm.sn"
                placeholder="请输入账单编号"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :span="10">
            <el-form-item label="出账时间" prop="createTime">
              <el-date-picker
                v-model="selectDate"
                type="daterange"
                value-format="YYYY-MM-DD HH:mm:ss"
                clearable
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                style="width: 100%"
                @change="selectDateRange"
              />
            </el-form-item>
          </el-col>
          <el-col :span="7" class="mgmt-filter-actions">
            <el-button type="primary" @click="handleSearch">搜索</el-button>
            <el-button @click="handleReset">重置</el-button>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <el-card shadow="never" class="mt_10">
      <ListActionBar>
        <el-button type="primary" @click="handleExportList">导出列表</el-button>
        <el-button :disabled="selectCount === 0" @click="handleBatchDownload">
          批量下载{{ selectCount > 0 ? ` (${selectCount})` : "" }}
        </el-button>
        <template #right>
          <span class="mgmt-total-count">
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
              <el-button link type="primary" class="mgmt-action-link" @click="detail(row)">详细</el-button>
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
import { useRouter } from "vue-router";
import * as API_Shop from "@/api/shops";
import * as API_Finance from "@/api/finance";
import { downloadBlob } from "@/utils/downloadBlob";
import { Message } from "@/utils/message";
import { unixToDate } from "@/utils/filters";
import ListActionBar from "@/components/list-action-bar.vue";
import { formatInteger, formatMoney } from "@/utils/formatters";

defineOptions({ name: "bill" });

const router = useRouter();

const searchFormRef = ref(null);
const table = ref(null);

const loading = ref(true);
const searchForm = reactive({
  pageNumber: 1,
  pageSize: 20,
  sort: "createTime",
  order: "desc",
  sn: "",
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
  return map[v] || "已付款";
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
  if (searchForm.startTime) {
    searchForm.startTime = unixToDate(searchForm.startTime / 1000);
  }
  if (searchForm.endTime) {
    searchForm.endTime = unixToDate(searchForm.endTime / 1000);
  }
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

function detail(v) {
  router.push({
    name: "bill-detail",
    query: { id: v.id },
  });
}

function handleExportList() {
  const params = { ...searchForm };
  delete params.billStatus;
  API_Finance.exportBillList(params).then((blob) => {
    downloadBlob(blob, "结算单列表.xlsx");
  });
}

function handleBatchDownload() {
  if (selectCount.value <= 0) {
    Message.warning("请先选择结算单");
    return;
  }
  const billIds = selectList.value.map((item) => item.id);
  API_Finance.batchDownloadBills(billIds).then((blob) => {
    downloadBlob(blob, "结算单批量下载.zip");
  });
}

onMounted(() => {
  init();
});
</script>
