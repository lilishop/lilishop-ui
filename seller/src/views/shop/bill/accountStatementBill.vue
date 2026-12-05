<template>
  <div class="search">
    <el-card shadow="never" class="mgmt-filter-card">
      <el-form
        ref="searchFormRef"
        :model="searchForm"
        label-width="76px"
        @submit.prevent="handleSearch"
      >
        <el-row :gutter="16">
          <el-col :xs="24" :sm="12" :md="8" :lg="7">
            <el-form-item label="开始时间" prop="startDate">
              <el-date-picker
                v-model="searchForm.startDate"
                type="date"
                value-format="YYYY-MM-DD HH:mm:ss"
                placeholder="请选择开始时间"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="7">
            <el-form-item label="结束时间" prop="endDate">
              <el-date-picker
                v-model="searchForm.endDate"
                type="date"
                value-format="YYYY-MM-DD HH:mm:ss"
                placeholder="请选择结束时间"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :md="8" :lg="10">
            <el-form-item class="form-actions">
              <el-button type="primary" class="search-btn" @click="handleSearch">搜索</el-button>
              <el-button @click="handleReset">重置</el-button>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <el-card shadow="never" class="mt_10">
      <ListActionBar>
        <template #right>
          <span class="mgmt-total-count">共 <span class="mgmt-total-num">{{ total }}</span> 条记录</span>
        </template>
      </ListActionBar>

      <el-table
        ref="tableRef"
        v-loading="loading"
        border
        stripe
        :data="data"
        empty-text="暂无待对账单"
        style="width: 100%"
      >
        <el-table-column prop="sn" label="账单号" min-width="220" show-overflow-tooltip>
          <template #default="{ row }">
            <span class="mgmt-sn-primary mgmt-tabular">{{ row?.sn || "-" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="生成时间" width="175">
          <template #default="{ row }">
            <span class="mgmt-time-text">{{ row?.createTime || "-" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="结算时间段" min-width="220" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row" class="mgmt-time-text">{{ row.startTime }} ~ {{ row.endTime }}</span>
          </template>
        </el-table-column>
        <el-table-column label="结算金额" min-width="120" align="right">
          <template #default="{ row }">
            <span v-if="row" :class="billPriceClass(row.billPrice)">{{ formatBillPrice(row.billPrice) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag v-if="row" :type="billStatusTagType(row.billStatus)">
              {{ billStatusText(row.billStatus) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="100" align="center" fixed="right">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-row-actions">
              <router-link class="link-text mgmt-action-link" :to="detailRoute(row)">查看</router-link>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <div class="mt_10 mgmt-pagination-wrap">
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
import { onMounted, ref } from "vue";
import { onBeforeRouteLeave } from "vue-router";
import * as API_Shop from "@/api/shops";
import ListActionBar from "@lilishop/shared/components/ListActionBar.vue";
import { formatMoney } from "@lilishop/shared/utils/formatters";

defineOptions({ name: "accountStatementBill" });

const loading = ref(true);
const searchForm = ref({
  pageNumber: 1,
  pageSize: 20,
  sort: "createTime",
  order: "desc",
  startDate: "",
  endDate: "",
});
const data = ref([]);
const total = ref(0);

// searchFormRef / tableRef：模板 ref 改名避免与顶层变量互相覆盖
const searchFormRef = ref(null);
const tableRef = ref(null);

onMounted(() => {
  init();
});

onBeforeRouteLeave((to, from) => {
  from.meta.keepAlive = false;
});

/**
 * 格式化账单结算金额，负数时将负号置于货币符号前
 * @param {number|string|null|undefined} val 结算金额（元）
 * @returns {string} 格式化后的金额文案
 */
function formatBillPrice(val) {
  const num = Number(val || 0);
  if (Number.isNaN(num)) return "¥0.00";
  return num < 0 ? `-¥${formatMoney(Math.abs(num))}` : `¥${formatMoney(num)}`;
}

/**
 * 根据结算金额正负返回语义颜色样式类
 * @param {number|string|null|undefined} val 结算金额（元）
 * @returns {string} 金额语义样式类
 */
function billPriceClass(val) {
  const num = Number(val || 0);
  if (Number.isNaN(num) || num === 0) return "mgmt-money-muted";
  return num > 0 ? "mgmt-money-in" : "mgmt-money-out";
}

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
  searchForm.value.pageNumber = v;
  getDataList();
}
function changePageSize(v) {
  searchForm.value.pageNumber = 1;
  searchForm.value.pageSize = v;
  getDataList();
}
function handleSearch() {
  searchForm.value.pageNumber = 1;
  getDataList();
}
function handleReset() {
  searchForm.value = {
    pageNumber: 1,
    pageSize: 20,
    sort: "createTime",
    order: "desc",
    startDate: "",
    endDate: "",
  };
  getDataList();
}
function getDataList() {
  loading.value = true;
  searchForm.value.billStatus = "OUT";
  API_Shop.getBillPage(searchForm.value)
    .then((res) => {
      if (res.success) {
        data.value = res.result.records;
        total.value = res.result.total;
      }
    })
    .finally(() => {
      loading.value = false;
    });
}
/**
 * 生成结算单详情页路由位置
 * @param {object} v 结算单行数据
 * @returns {object} 路由定位对象
 */
function detailRoute(v) {
  return {
    name: "bill-detail",
    query: { id: v.id },
  };
}
</script>
<style lang="scss" scoped>
@import "@/styles/table-common.scss";
.link-text {
  color: #409eff;
  cursor: pointer;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }

  &:focus-visible {
    outline: 2px solid #409eff;
    outline-offset: 2px;
    border-radius: 2px;
  }
}
</style>
