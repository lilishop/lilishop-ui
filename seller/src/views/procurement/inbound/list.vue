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
        <el-form-item label="入库单号">
          <el-input v-model="searchForm.inboundSn" placeholder="入库单号" clearable style="width: 200px" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button @click="resetSearch">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-card class="mt_10">
      <div class="operation padding-row">
        <el-button type="primary" @click="goCreate">新建入库单</el-button>
      </div>
      <el-table v-loading="loading" :data="data" border class="mt_10" style="width: 100%">
        <el-table-column prop="inboundSn" label="入库单号" width="220" show-overflow-tooltip class-name="numeric-cell" />
        <el-table-column prop="procurementOrderId" label="采购单ID" width="180" show-overflow-tooltip class-name="numeric-cell" />
        <el-table-column prop="confirmedQuantity" label="已入库量" width="90" align="center" class-name="numeric-cell" />
        <el-table-column prop="pendingQuantity" label="待入库量" width="90" align="center" class-name="numeric-cell" />
        <el-table-column label="入库成本" width="110" align="right" class-name="numeric-cell">
          <template #default="{ row }">￥{{ formatMoney(row.totalCost) }}</template>
        </el-table-column>
        <el-table-column prop="operatorName" label="操作人" width="120" show-overflow-tooltip />
        <el-table-column prop="inboundTime" label="入库时间" width="170" class-name="numeric-cell" />
        <el-table-column label="操作" width="100" align="right" fixed="right">
          <template #default="{ row }">
            <a
              class="link-text"
              :href="detailHref(row)"
              @click="handleDetailClick($event, row)"
            >
              查看
            </a>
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
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useTable } from "@/utils/useTable";
import { getProcurementInboundPage } from "@/api/procurement";
import { formatMoney } from "../constants";
import { customRouterPush } from "@/utils/filters";

defineOptions({ name: "procurement-inbound-list" });

const router = useRouter();

const {
  loading,
  data,
  total,
  searchForm,
  getDataList,
  handleSearch,
  resetSearch,
} = useTable(getProcurementInboundPage, { form: { inboundSn: "" }, sort: "createTime", order: "desc" });

// searchFormRef：模板 ref 改名避免与顶层变量互相覆盖
const searchFormRef = ref(null);

function goCreate() {
  customRouterPush({ name: "procurement-inbound-operation" });
}

/**
 * 解析入库单详情页链接地址，支持新标签页打开与右键复制
 * @param {object} row 入库单行数据
 * @returns {string} 解析后的路由 href
 */
function detailHref(row) {
  return router.resolve({
    name: "procurement-inbound-operation",
    query: { id: row.id, readonly: 1 },
  }).href;
}

/**
 * 拦截普通左键点击沿用系统跳转逻辑，保留 Cmd/Ctrl 或中键新标签打开行为
 * @param {MouseEvent} event 点击事件对象
 * @param {object} row 入库单行数据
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
    name: "procurement-inbound-operation",
    query: { id: row.id, readonly: 1 },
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
:deep(.numeric-cell .cell) {
  font-variant-numeric: tabular-nums;
}
</style>
