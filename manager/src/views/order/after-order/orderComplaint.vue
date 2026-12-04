<template>
  <div class="search order-complaint-page">
    <!-- 顶部筛选表单 -->
    <el-card shadow="never" class="mgmt-filter-card">
      <el-form
        ref="searchFormRef"
        :model="searchForm"
        label-width="72px"
        class="complaint-filter-form"
        @submit.prevent
        @keyup.enter="handleSearch"
      >
        <el-row :gutter="16">
          <el-col :xs="24" :sm="12" :md="8" :lg="6" :xl="5">
            <el-form-item label="订单编号" prop="orderSn">
              <el-input v-model="searchForm.orderSn" placeholder="请输入订单编号" clearable />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="6" :xl="5">
            <el-form-item label="售后编号" prop="afterSaleSn">
              <el-input v-model="searchForm.afterSaleSn" placeholder="请输入完整售后编号" clearable />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="6" :xl="5">
            <el-form-item label="会员名称" prop="memberName">
              <el-input v-model="searchForm.memberName" placeholder="请输入会员名称" clearable />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="6" :xl="5">
            <el-form-item label="状态" prop="status">
              <el-select v-model="searchForm.status" placeholder="全部状态" clearable>
                <el-option label="新投诉" value="NEW" />
                <el-option label="已撤销" value="CANCEL" />
                <el-option label="待申诉" value="WAIT_APPEAL" />
                <el-option label="对话中" value="COMMUNICATION" />
                <el-option label="等待仲裁" value="WAIT_ARBITRATION" />
                <el-option label="已完成" value="COMPLETE" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="4">
            <el-form-item class="form-actions">
              <el-button type="primary" class="search-btn" @click="handleSearch">搜索</el-button>
              <el-button @click="resetSearch">重置</el-button>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <!-- 投诉记录表格 -->
    <el-card shadow="never" class="table-card mt_10">
      <list-action-bar>
        <span class="mgmt-total-count" aria-live="polite">共 <strong class="mgmt-total-num">{{ total }}</strong> 条投诉记录</span>
      </list-action-bar>

      <el-table
        ref="table"
        v-loading="loading"
        border
        stripe
        :data="data"
        row-key="id"
        empty-text="暂无交易投诉记录"
        style="width: 100%"
      >
        <el-table-column label="单号信息" min-width="196">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-cell-stack">
              <span class="mgmt-sn-primary mgmt-tabular" :title="row.orderSn || '-'">
                订单：{{ row.orderSn || "-" }}
              </span>
              <span
                class="mgmt-cell-secondary mgmt-tabular"
                :title="row.afterSaleSn || '历史订单投诉'"
              >
                售后：{{ row.afterSaleSn || "历史订单投诉" }}
              </span>
            </div>
          </template>
        </el-table-column>

        <el-table-column label="店铺 / 会员" min-width="160">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-cell-stack">
              <span class="mgmt-cell-primary" :title="row.storeName || '-'">
                {{ row.storeName || "-" }}
              </span>
              <span class="mgmt-cell-secondary" :title="row.memberName || '-'">
                会员：{{ row.memberName || "-" }}
              </span>
            </div>
          </template>
        </el-table-column>

        <el-table-column prop="complainTopic" label="投诉主题" min-width="160" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row">{{ row.complainTopic || "-" }}</span>
          </template>
        </el-table-column>

        <el-table-column prop="complainStatus" label="投诉状态" width="104" align="center">
          <template #default="{ row }">
            <el-tag
              v-if="row && row.complainStatus"
              :type="complainStatusTagType(row.complainStatus)"
              size="small"
              effect="light"
            >
              {{ complainStatusText(row.complainStatus) }}
            </el-tag>
            <span v-else class="mgmt-empty-dash">-</span>
          </template>
        </el-table-column>

        <el-table-column prop="createTime" label="投诉时间" width="160" align="center">
          <template #default="{ row }">
            <span class="mgmt-time-text mgmt-tabular">{{ (row && row.createTime) || "-" }}</span>
          </template>
        </el-table-column>

        <el-table-column label="操作" width="84" align="center" fixed="right">
          <template #default="{ row }">
            <el-button
              v-if="row"
              link
              type="primary"
              class="mgmt-action-link"
              @click="detail(row)"
            >
              {{ row.complainStatus === "COMPLETE" ? "详情" : "处理" }}
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 底部分页 -->
      <div class="mgmt-pagination-wrap mt_10">
        <el-pagination
          v-model:current-page="searchForm.pageNumber"
          v-model:page-size="searchForm.pageSize"
          :page-sizes="[20, 50, 100]"
          :total="total"
          layout="total, sizes, prev, pager, next, jumper"
          size="small"
          @current-change="getDataList"
          @size-change="handleSizeChange"
        />
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { onMounted, ref, watch } from "vue";
import { useRoute } from "vue-router";
import ListActionBar from "@/components/list-action-bar.vue";
import { useTable } from "@/utils/useTable";
import * as API_Order from "@/api/order";
import { customRouterPush } from "@/utils/filters";

defineOptions({ name: "orderComplaint" });

const route = useRoute();
const searchFormRef = ref(null);
const table = ref(null);

const { loading, data, total, searchForm, getDataList, handleSearch, resetSearch } = useTable(
  API_Order.getOrderComplain,
  {
    pageSize: 20,
    immediate: false,
    form: {
      sort: "createTime",
      order: "desc",
      orderSn: "",
      afterSaleSn: "",
      memberName: "",
      status: "",
    },
    beforeRequest: (p) => {
      const params = { ...p };
      if (route.query.orderSn && !params.orderSn) params.orderSn = route.query.orderSn;
      if (route.query.status && !params.status) params.status = route.query.status;
      return params;
    },
  }
);

watch(
  () => route.query,
  () => {
    getDataList();
  }
);

function handleSizeChange() {
  searchForm.pageNumber = 1;
  getDataList();
}

function complainStatusText(v) {
  const map = {
    NEW: "新投诉",
    CANCEL: "已撤销",
    WAIT_APPEAL: "待申诉",
    COMMUNICATION: "对话中",
    WAIT_ARBITRATION: "等待仲裁",
    COMPLETE: "已完成",
  };
  return map[v] || v || "-";
}

function complainStatusTagType(v) {
  const map = {
    NEW: "primary",
    CANCEL: "info",
    WAIT_APPEAL: "warning",
    COMMUNICATION: "warning",
    WAIT_ARBITRATION: "danger",
    COMPLETE: "success",
  };
  return map[v] || "info";
}

function detail(v) {
  customRouterPush({
    name: "order-complaint-detail",
    query: { id: v.id },
  });
}

onMounted(() => {
  if (route.query.orderSn) searchForm.orderSn = route.query.orderSn;
  if (route.query.status) searchForm.status = route.query.status;
  getDataList();
});
</script>
