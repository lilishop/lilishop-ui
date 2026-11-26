<template>
  <div class="search">
    <el-card shadow="never" class="mgmt-filter-card">
      <el-form
        :model="searchForm"
        label-width="64px"
        @submit.prevent
        @keyup.enter="handleSearch"
      >
        <el-row :gutter="16">
          <el-col :xs="24" :sm="12" :md="8" :lg="8">
            <el-form-item label="店铺ID">
              <el-input
                v-model="searchForm.storeId"
                placeholder="请输入店铺ID"
                clearable
                @clear="handleSearch"
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="8">
            <el-form-item label="状态">
              <el-select
                v-model="searchForm.status"
                placeholder="全部状态"
                clearable
                style="width: 100%"
              >
                <el-option v-for="(label, value) in DAMAGE_STATUS" :key="value" :label="label" :value="value" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :md="8" :lg="8" class="mgmt-filter-actions">
            <el-button type="primary" @click="handleSearch">搜索</el-button>
            <el-button @click="resetSearch">重置</el-button>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <el-card shadow="never" class="mt_10">
      <div class="table-summary-bar">
        <span class="mgmt-total-count">
          共 <span class="mgmt-total-num">{{ formatInteger(total) }}</span> 条报损单
        </span>
      </div>

      <el-table
        v-loading="loading"
        :data="data"
        row-key="id"
        border
        stripe
        empty-text="暂无报损单数据"
        style="width: 100%"
      >
        <el-table-column prop="sn" label="报损单号" min-width="200" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row" class="mgmt-sn-primary">{{ row.sn || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="storeId" label="店铺ID" min-width="175" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row && row.storeId" class="mgmt-num-text is-muted">{{ row.storeId }}</span>
            <span v-else class="mgmt-empty-dash">—</span>
          </template>
        </el-table-column>
        <el-table-column label="数量" width="88" align="right">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-num-text">{{ formatInteger(row.totalQuantity ?? 0) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="金额" width="112" align="right">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-tabular">¥{{ formatMoney(row.totalAmount) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="状态" width="96" align="center">
          <template #default="{ row }">
            <el-tag
              v-if="row"
              size="small"
              effect="light"
              :type="damageStatusTag(row.status)"
            >
              {{ damageStatusText(row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="创建时间" width="172" align="center">
          <template #default="{ row }">
            <span v-if="row && row.createTime" class="mgmt-time-text">{{ row.createTime }}</span>
            <span v-else class="mgmt-empty-dash">—</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="80" align="center" fixed="right">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-row-actions">
              <el-button link type="primary" class="mgmt-action-link" @click="goDetail(row)">详情</el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <div class="mgmt-pagination-wrap">
        <el-pagination
          v-model:current-page="searchForm.pageNumber"
          v-model:page-size="searchForm.pageSize"
          :page-sizes="[10, 20, 50, 100]"
          :total="total"
          layout="total, sizes, prev, pager, next, jumper"
          size="small"
          @current-change="getDataList"
          @size-change="() => { searchForm.pageNumber = 1; getDataList(); }"
        />
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { useTable } from "@/utils/useTable";
import { useRouter } from "vue-router";
import { getDamageReportPage } from "@/api/procurement";
import { DAMAGE_STATUS, damageStatusText, damageStatusTag, formatMoney } from "../constants";
import { formatInteger } from "@/utils/formatters";

defineOptions({ name: "manager-damage-report-list" });

const router = useRouter();

const { loading, data, total, searchForm, getDataList, handleSearch, resetSearch } = useTable(
  getDamageReportPage,
  { pageSize: 10, form: { storeId: "", status: "" } }
);

function goDetail(row) {
  router.push({ name: "manager-damage-report-detail", query: { id: row.id } });
}
</script>

<style lang="scss" scoped>
.table-summary-bar {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 10px;
}
</style>
