<template>
  <div class="search">
    <el-card>
      <el-form
        ref="searchFormRef"
        :model="searchForm"
        inline
        label-width="80px"
        @keyup.enter="handleSearch"
      >
        <el-form-item label="创建时间">
          <el-date-picker
            v-model="dateRange"
            type="datetimerange"
            value-format="YYYY-MM-DD HH:mm:ss"
            start-placeholder="开始"
            end-placeholder="结束"
            style="width: 360px"
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button @click="resetSearch">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-card class="mt_10">
      <div class="order-tab">
        <el-tabs v-model="currentStatus" @tab-click="onStatusTabClick">
          <el-tab-pane
            v-for="item in statusTabs"
            :key="item.value"
            :label="item.title"
            :name="item.value"
          />
        </el-tabs>
      </div>
      <div class="operation padding-row">
        <el-button type="primary" @click="goCreate">新建报损单</el-button>
      </div>
      <el-table v-loading="loading" :data="data" border class="mt_10" style="width: 100%">
        <el-table-column prop="sn" label="报损单号" width="220" show-overflow-tooltip class-name="numeric-cell" />
        <el-table-column prop="totalQuantity" label="报损数量" width="90" align="center" class-name="numeric-cell" />
        <el-table-column label="报损金额" width="110" align="right" class-name="numeric-cell">
          <template #default="{ row }">￥{{ formatMoney(row.totalAmount) }}</template>
        </el-table-column>
        <el-table-column prop="damageDate" label="报损日期" width="120" class-name="numeric-cell" />
        <el-table-column label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="damageStatusTag(row.status)">{{ damageStatusText(row.status) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="170" class-name="numeric-cell" />
        <el-table-column label="操作" width="260" align="right" fixed="right">
          <template #default="{ row }">
            <a
              class="link-text"
              :href="detailHref(row)"
              @click="handleDetailClick($event, row)"
            >
              查看
            </a>
            <template v-if="row.status === 'DRAFT'">
              <span class="op-split" aria-hidden="true">|</span>
              <button type="button" class="link-text link-btn" @click="handleSubmit(row)">提交</button>
            </template>
            <template v-if="row.status === 'SUBMITTED'">
              <span class="op-split" aria-hidden="true">|</span>
              <button type="button" class="link-text link-btn" @click="handleApprove(row)">通过</button>
              <span class="op-split" aria-hidden="true">|</span>
              <button type="button" class="link-text link-btn" @click="handleReject(row)">驳回</button>
            </template>
            <template v-if="row.status === 'APPROVED'">
              <span class="op-split" aria-hidden="true">|</span>
              <button type="button" class="link-text link-btn" @click="handleComplete(row)">完成报损</button>
            </template>
            <template v-if="['DRAFT', 'SUBMITTED', 'APPROVED', 'REJECTED'].includes(row.status)">
              <span class="op-split" aria-hidden="true">|</span>
              <button type="button" class="link-text link-btn" @click="handleCancel(row)">作废</button>
            </template>
          </template>
        </el-table-column>
      </el-table>
      <div class="mt_10" style="display: flex; justify-content: flex-end">
        <el-pagination
          v-model:current-page="searchForm.pageNumber"
          v-model:page-size="searchForm.pageSize"
          :page-sizes="[10, 20, 50]"
          :total="total"
          layout="total, sizes, prev, pager, next, jumper"
          size="small"
          @current-change="getDataList"
          @size-change="getDataList"
        />
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useTable } from "@/utils/useTable";
import { ElMessageBox } from "element-plus";
import {
  getDamageReportPage,
  getDamageReportStatusCount,
  submitDamageReport,
  approveDamageReport,
  rejectDamageReport,
  cancelDamageReport,
  completeDamageReport,
} from "@/api/procurement";
import {
  DAMAGE_STATUS,
  damageStatusText,
  damageStatusTag,
  formatMoney,
} from "../constants";
import { Message, Modal } from "@/utils/message";
import { customRouterPush } from "@/utils/filters";

defineOptions({ name: "procurement-damage-report-list" });

const route = useRoute();
const router = useRouter();

// searchFormRef：模板 ref 改名避免与顶层变量互相覆盖
const searchFormRef = ref(null);

const dateRange = ref([]);
const currentStatus = ref("ALL");
const statusCountData = ref({});
const {
  loading,
  data,
  total,
  searchForm,
  getDataList,
  handleSearch: search,
  resetSearch: reset,
} = useTable(getDamageReportPage, {
  form: { status: "" },
  immediate: false,
  beforeRequest: (p) => buildSearchParams(true, p),
});

const statusTabs = computed(() => {
  const tabs = [{ title: "全部", value: "ALL" }];
  Object.keys(DAMAGE_STATUS).forEach((key) => {
    const count = statusCountData.value[key];
    const label = DAMAGE_STATUS[key];
    tabs.push({
      title: count ? `${label}（${count}）` : label,
      value: key,
    });
  });
  return tabs;
});

onMounted(() => {
  const statusFromQuery = typeof route.query.status === "string" ? route.query.status : "";
  if (statusFromQuery && DAMAGE_STATUS[statusFromQuery]) {
    currentStatus.value = statusFromQuery;
    searchForm.status = statusFromQuery;
  }
  init();
});

function init() {
  getStatusCount();
  getDataList();
}

function buildSearchParams(includeStatus = true, base = searchForm) {
  const params = { ...base };
  if (!includeStatus) {
    delete params.status;
  }
  if (dateRange.value && dateRange.value.length === 2) {
    params.startDate = dateRange.value[0];
    params.endDate = dateRange.value[1];
  }
  return params;
}

function handleSearch() {
  getStatusCount();
  search();
}

function resetSearch() {
  dateRange.value = [];
  currentStatus.value = "ALL";
  const nextQuery = { ...route.query };
  delete nextQuery.status;
  router.replace({ query: nextQuery });
  getStatusCount();
  reset();
}

function onStatusTabClick(tab) {
  statusClick(tab.paneName);
}

function statusClick(name) {
  const nextQuery = { ...route.query };
  if (name === "ALL" || name === "" || name === undefined) {
    searchForm.status = "";
    delete nextQuery.status;
    currentStatus.value = "ALL";
  } else {
    searchForm.status = name;
    nextQuery.status = name;
    currentStatus.value = name;
  }
  router.replace({ query: nextQuery });
  searchForm.pageNumber = 1;
  getDataList();
}

function getStatusCount() {
  getDamageReportStatusCount(buildSearchParams(false)).then((res) => {
    if (res.success) {
      statusCountData.value = res.result || {};
    }
  });
}

function refreshList() {
  getStatusCount();
  getDataList();
}

function goCreate() {
  customRouterPush({ name: "procurement-damage-report-operation" });
}

/**
 * 解析报损单详情页链接地址，支持新标签页打开与右键复制
 * @param {object} row 报损单行数据
 * @returns {string} 解析后的路由 href
 */
function detailHref(row) {
  return router.resolve({
    name: "procurement-damage-report-operation",
    query: { id: row.id, readonly: 1 },
  }).href;
}

/**
 * 拦截普通左键点击沿用系统跳转逻辑，保留 Cmd/Ctrl 或中键新标签打开行为
 * @param {MouseEvent} event 点击事件对象
 * @param {object} row 报损单行数据
 */
function handleDetailClick(event, row) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
    return;
  }
  event.preventDefault();
  goDetail(row);
}

function goDetail(row) {
  customRouterPush({
    name: "procurement-damage-report-operation",
    query: { id: row.id, readonly: 1 },
  });
}

function handleSubmit(row) {
  Modal.confirm({
    title: "提交报损单",
    content: "确认提交该报损单？",
    onOk: () => {
      submitDamageReport(row.id).then((res) => {
        if (res.success) {
          Message.success("提交成功");
          refreshList();
        }
      });
    },
  });
}

function handleApprove(row) {
  Modal.confirm({
    title: "审核通过",
    content: "确认通过该报损单？",
    onOk: () => {
      approveDamageReport(row.id).then((res) => {
        if (res.success) {
          Message.success("审核通过");
          refreshList();
        }
      });
    },
  });
}

function handleReject(row) {
  ElMessageBox.prompt("请输入驳回原因", "驳回报损单", {
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    inputPlaceholder: "驳回原因",
  })
    .then(({ value }) => {
      rejectDamageReport(row.id, value || "驳回").then((res) => {
        if (res.success) {
          Message.success("已驳回");
          refreshList();
        }
      });
    })
    .catch(() => {});
}

function handleCancel(row) {
  Modal.confirm({
    title: "作废报损单",
    content: "确认作废该报损单？",
    onOk: () => {
      cancelDamageReport(row.id).then((res) => {
        if (res.success) {
          Message.success("已作废");
          refreshList();
        }
      });
    },
  });
}

function handleComplete(row) {
  Modal.confirm({
    title: "完成报损",
    content: "完成后将扣减库存，是否继续？",
    onOk: () => {
      completeDamageReport(row.id).then((res) => {
        if (res.success) {
          Message.success("报损完成，库存已扣减");
          refreshList();
        }
      });
    },
  });
}
</script>

<style scoped>
.link-text {
  color: #409eff;
  cursor: pointer;
  text-decoration: none;
}
.link-text:hover {
  text-decoration: underline;
}
.link-text:focus-visible {
  outline: 2px solid #409eff;
  outline-offset: 2px;
  border-radius: 2px;
}
.link-btn {
  background: transparent;
  border: 0;
  padding: 0;
  font: inherit;
}
.op-split {
  margin: 0 6px;
  color: #dcdfe6;
}
:deep(.numeric-cell .cell) {
  font-variant-numeric: tabular-nums;
}
.order-tab :deep(.el-tabs__item) {
  font-size: 14px;
}
</style>
