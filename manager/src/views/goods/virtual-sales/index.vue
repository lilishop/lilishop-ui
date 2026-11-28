<template>
  <div class="search">
    <el-card shadow="never" class="mgmt-filter-card">
      <el-form
        ref="searchFormRef"
        :model="searchForm"
        label-width="70px"
        class="search-form"
        @submit.prevent="handleSearch"
        @keyup.enter="handleSearch"
      >
        <el-row :gutter="16">
          <el-col :xs="24" :sm="12" :md="8" :lg="8">
            <el-form-item label="商品名称" prop="goodsName">
              <el-input
                v-model="searchForm.goodsName"
                name="vs-goods-name"
                autocomplete="off"
                placeholder="请输入商品名称"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="8">
            <el-form-item label="SPU编码" prop="goodsId">
              <el-input
                v-model="searchForm.goodsId"
                name="vs-spu-id"
                autocomplete="off"
                :spellcheck="false"
                placeholder="请输入SPU编码"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="8">
            <el-form-item label="SKU编码" prop="sn">
              <el-input
                v-model="searchForm.sn"
                name="vs-sku-sn"
                autocomplete="off"
                :spellcheck="false"
                placeholder="请输入SKU编码"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="8">
            <el-form-item label="店铺名称" prop="storeName">
              <el-input
                v-model="searchForm.storeName"
                name="vs-store-name"
                autocomplete="off"
                placeholder="请输入店铺名称"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="16" :lg="16" class="mgmt-filter-actions">
            <el-button type="primary" :loading="loading" @click="handleSearch">搜索</el-button>
            <el-button @click="handleReset">重置</el-button>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <el-card shadow="never" class="mt_10">
      <el-tabs v-model="salesTab" @tab-change="handleSalesTabChange">
        <el-tab-pane label="全部" name="all" />
        <el-tab-pane label="已设置" name="configured" />
        <el-tab-pane label="未设置" name="unconfigured" />
      </el-tabs>
      <el-alert
        type="info"
        :closable="false"
        title="支持按规格逐条设置虚拟销量，列表总销量 = 真实销量 + 虚拟销量。"
        style="margin-bottom: 12px"
      />

      <list-action-bar>
        <el-button
          type="primary"
          :disabled="selectedRows.length === 0"
          @click="openBatchVirtualSalesModal"
        >
          批量设置虚拟销量
        </el-button>
        <template #right>
          <span class="mgmt-total-count" aria-live="polite">
            <template v-if="selectedRows.length > 0">
              已选 <span class="mgmt-total-num">{{ selectedRows.length }}</span> 条 ·
            </template>
            共 <span class="mgmt-total-num">{{ formatInteger(total) }}</span> 条规格
          </span>
        </template>
      </list-action-bar>

      <el-table
        ref="tableRef"
        v-loading="loading"
        :data="data"
        row-key="id"
        border
        stripe
        empty-text="暂无商品规格"
        style="width: 100%"
        @sort-change="changeSort"
        @selection-change="handleSelectionChange"
      >
        <el-table-column type="selection" width="48" align="center" />
        <el-table-column label="商品信息" min-width="250">
          <template #default="{ row }">
            <div v-if="row" class="goods-info">
              <div class="goods-thumb-box">
                <el-image
                  v-if="row.thumbnail"
                  :src="row.thumbnail"
                  :alt="row.goodsName || '商品缩略图'"
                  lazy
                  fit="cover"
                  preview-teleported
                  :preview-src-list="[row.thumbnail]"
                  class="goods-thumbnail"
                >
                  <template #error>
                    <div class="thumb-slot">无图</div>
                  </template>
                </el-image>
                <div v-else class="thumb-slot">无图</div>
              </div>
              <div class="goods-text">
                <div class="goods-title mgmt-cell-primary" :title="row.goodsName">{{ row.goodsName || "—" }}</div>
                <div v-if="row.simpleSpecs" class="goods-specs mgmt-cell-secondary" :title="row.simpleSpecs">
                  规格：{{ row.simpleSpecs.trim() || "—" }}
                </div>
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="商品编码" width="195">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-cell-stack">
              <div class="code-line mgmt-tabular" :title="`SPU：${row.goodsId || ''}`">
                <span class="mgmt-time-label">SPU</span>
                <span class="code-val">{{ row.goodsId || "—" }}</span>
              </div>
              <div class="code-line mgmt-tabular" :title="`SKU：${row.id || ''}`">
                <span class="mgmt-time-label">SKU</span>
                <span class="code-val">{{ row.id || "—" }}</span>
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="真实销量" width="92" align="right">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-num-text">{{ formatInteger(row.buyCount || 0) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="虚拟销量" width="92" align="right">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-num-text">{{ formatInteger(row.virtualSalesInput || 0) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="总销量" width="92" align="right">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-tabular total-sales-val">{{ formatInteger(getTotalSales(row)) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="状态" width="76" align="center">
          <template #default="{ row }">
            <el-tag
              v-if="row"
              size="small"
              effect="light"
              :type="row.marketEnable === 'UPPER' ? 'success' : 'info'"
            >
              {{ row.marketEnable === "UPPER" ? "上架" : "下架" }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="76" align="center" fixed="right">
          <template #default="{ row, $index }">
            <div v-if="row" class="mgmt-row-actions">
              <el-button
                link
                type="primary"
                class="mgmt-action-link"
                :loading="row.saving"
                @click="openVirtualSalesModal(row, $index)"
              >
                设置
              </el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <div class="mgmt-pagination-wrap">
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

    <el-drawer
      v-model="editModalVisible"
      :title="modalMode === 'batch' ? '批量设置虚拟销量' : '设置虚拟销量'"
      class="mgmt-form-drawer virtual-sales-drawer"
      direction="rtl"
      size="min(480px, 100vw)"
      append-to-body
      :before-close="handleBeforeCloseVirtualSales"
      :close-on-click-modal="false"
      :close-on-press-escape="!modalSubmitting"
      :show-close="!modalSubmitting"
      destroy-on-close
      @closed="resetVirtualSalesModal"
    >
      <div v-if="modalMode === 'single' && currentSku" class="virtual-sales-modal">
        <div class="sku-summary-card">
          <div class="sku-info-item">
            <span class="sku-info-label">商品名称</span>
            <span class="sku-info-val mgmt-cell-primary">{{ currentSku.goodsName || "—" }}</span>
          </div>
          <div class="sku-info-item">
            <span class="sku-info-label">规格信息</span>
            <span class="sku-info-val">{{ currentSku.simpleSpecs || "—" }}</span>
          </div>
          <div class="sku-info-item">
            <span class="sku-info-label">SKU ID</span>
            <span class="sku-info-val mgmt-tabular">{{ currentSku.id || "—" }}</span>
          </div>
          <div class="sku-info-item">
            <span class="sku-info-label">真实销量</span>
            <span class="sku-info-val mgmt-tabular">{{ formatInteger(currentSku.buyCount || 0) }}</span>
          </div>
        </div>

        <el-form label-width="90px" class="mt_10" @submit.prevent>
          <el-form-item label="虚拟销量">
            <div class="sales-input-row">
              <el-input-number
                v-model="editForm.virtualSales"
                :min="0"
                :max="99999999"
                :precision="0"
                style="width: 200px"
              />
              <el-button
                link
                type="primary"
                size="small"
                :disabled="!editForm.virtualSales"
                @click="editForm.virtualSales = 0"
              >
                清零
              </el-button>
            </div>
            <div class="sales-input-tip">
              支持 0 ~ 99,999,999 的整数；预计总销量：<strong class="mgmt-tabular">{{ formatInteger((Number(currentSku.buyCount) || 0) + (Number(editForm.virtualSales) || 0)) }}</strong>
            </div>
          </el-form-item>
        </el-form>
      </div>
      <div v-else-if="modalMode === 'batch'" class="virtual-sales-modal">
        <el-alert
          type="warning"
          :closable="false"
          :title="`提交后将把下方 ${selectedRows.length} 个规格的虚拟销量统一覆盖为目标值；设为 0 可清空虚拟销量。`"
          class="batch-warning-alert"
        />

        <el-form label-width="90px" class="mt_10" @submit.prevent>
          <el-form-item label="虚拟销量">
            <div class="sales-input-row">
              <el-input-number
                v-model="editForm.virtualSales"
                :min="0"
                :max="99999999"
                :precision="0"
                style="width: 200px"
              />
              <el-button
                link
                type="primary"
                size="small"
                :disabled="!editForm.virtualSales"
                @click="editForm.virtualSales = 0"
              >
                清零
              </el-button>
            </div>
            <div class="sales-input-tip">支持 0 ~ 99,999,999 的整数</div>
          </el-form-item>
        </el-form>

        <div class="batch-sku-section">
          <div class="batch-sku-header">
            <span class="batch-sku-title">已选规格清单</span>
            <span class="mgmt-total-count" aria-live="polite">
              共 <span class="mgmt-total-num">{{ selectedRows.length }}</span> 个
            </span>
          </div>
          <div v-if="selectedRows.length > 0" class="batch-sku-list">
            <div v-for="item in selectedRows" :key="item.id" class="batch-sku-item">
              <div class="batch-sku-main">
                <div class="batch-sku-name" :title="item.goodsName">{{ item.goodsName || "—" }}</div>
                <div class="batch-sku-meta">
                  <span v-if="item.simpleSpecs" class="batch-sku-specs" :title="item.simpleSpecs">
                    {{ item.simpleSpecs.trim() }}
                  </span>
                  <span class="mgmt-tabular">
                    真实 {{ formatInteger(item.buyCount || 0) }} · 当前虚拟 {{ formatInteger(item.virtualSalesInput || 0) }}
                  </span>
                </div>
              </div>
              <el-button
                link
                type="danger"
                size="small"
                :disabled="modalSubmitting"
                @click="removeBatchSelectedSku(item)"
              >
                移出
              </el-button>
            </div>
          </div>
          <div v-else class="batch-sku-empty">暂无已选规格，请先在列表勾选后再操作</div>
        </div>
      </div>
      <template #footer>
        <div class="mgmt-drawer-footer">
          <el-button :disabled="modalSubmitting" @click="handleCancelVirtualSales">取消</el-button>
          <el-button
            type="primary"
            :loading="modalSubmitting"
            :disabled="modalMode === 'batch' && selectedRows.length === 0"
            @click="handleSubmitVirtualSales"
          >
            提交
          </el-button>
        </div>
      </template>
    </el-drawer>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from "vue";
import ListActionBar from "@/components/list-action-bar.vue";
import {
  batchUpdateGoodsSkuVirtualSales,
  getGoodsSkuData,
  updateGoodsSkuVirtualSales,
} from "@/api/goods";
import { ElMessage, ElMessageBox } from "element-plus";
import { formatInteger } from "@/utils/formatters";

const VIRTUAL_SALES_FIELDS = [
  "virtualSales",
  "fictitiousSales",
  "fakeBuyCount",
  "fictitiousBuyCount",
  "mockBuyCount",
  "salesVolume",
];

defineOptions({ name: "goodsVirtualSales" });

// 模板 ref（避免与同名数据字段冲突而改名）
const searchFormRef = ref(null);
const tableRef = ref(null);

const loading = ref(true);
const editModalVisible = ref(false);
const modalSubmitting = ref(false);
const modalMode = ref("single");
const currentSku = ref(null);
const currentIndex = ref(-1);
const selectedRows = ref([]);
const salesTab = ref("all");
const editForm = reactive({
  virtualSales: 0,
});
const initialVirtualSales = ref(0);
const searchForm = ref({
  pageNumber: 1,
  pageSize: 20,
  sort: "create_time",
  order: "desc",
  goodsName: "",
  goodsId: "",
  sn: "",
  storeName: "",
});
const data = ref([]);
const total = ref(0);
let dataRequestId = 0;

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
function handleSalesTabChange() {
  searchForm.value.pageNumber = 1;
  selectedRows.value = [];
  tableRef.value?.clearSelection();
  getDataList();
}
function handleReset() {
  searchForm.value = {
    pageNumber: 1,
    pageSize: 20,
    sort: "create_time",
    order: "desc",
    goodsName: "",
    goodsId: "",
    sn: "",
    storeName: "",
  };
  getDataList();
}
function changeSort({ prop, order }) {
  if (!order) {
    searchForm.value.sort = "create_time";
    searchForm.value.order = "desc";
  } else {
    searchForm.value.sort = prop;
    searchForm.value.order = order === "ascending" ? "asc" : "desc";
  }
  getDataList();
}
function handleSelectionChange(selection) {
  selectedRows.value = selection;
}
function removeBatchSelectedSku(row) {
  if (!row) return;
  selectedRows.value = selectedRows.value.filter((item) => item.id !== row.id);
  const tableRow = data.value.find((item) => item.id === row.id);
  if (tableRow) {
    tableRef.value?.toggleRowSelection?.(tableRow, false);
  }
}
function getDataList() {
  const requestId = ++dataRequestId;
  loading.value = true;
  const params = { ...searchForm.value };
  if (salesTab.value !== "all") {
    params.virtualSalesSet = salesTab.value === "configured";
  }
  getGoodsSkuData(params)
    .then((res) => {
      if (requestId !== dataRequestId) return;
      if (res && res.success && res.result) {
        data.value = (res.result.records || []).map((item) => ({
          ...item,
          virtualSalesInput: getVirtualSalesValue(item),
          saving: false,
        }));
        total.value = res.result.total || 0;
        if (data.value.length === 0 && total.value > 0 && searchForm.value.pageNumber > 1) {
          searchForm.value.pageNumber = Math.max(1, Math.ceil(total.value / searchForm.value.pageSize));
          getDataList();
        }
        selectedRows.value = [];
      } else {
        data.value = [];
        total.value = 0;
        selectedRows.value = [];
        ElMessage.error((res && res.message) || "加载规格列表失败");
      }
    })
    .catch(() => {
      if (requestId !== dataRequestId) return;
      data.value = [];
      total.value = 0;
      selectedRows.value = [];
      ElMessage.error("加载规格列表失败");
    })
    .finally(() => {
      if (requestId === dataRequestId) loading.value = false;
    });
}
function getVirtualSalesValue(row) {
  const field = VIRTUAL_SALES_FIELDS.find(
    (item) => row[item] !== undefined && row[item] !== null && row[item] !== ""
  );
  return field ? Number(row[field]) || 0 : 0;
}
function openVirtualSalesModal(row, index) {
  modalMode.value = "single";
  currentSku.value = { ...row };
  currentIndex.value = index;
  const initialVal = getVirtualSalesValue(row);
  editForm.virtualSales = initialVal;
  initialVirtualSales.value = initialVal;
  editModalVisible.value = true;
}
function openBatchVirtualSalesModal() {
  if (!selectedRows.value.length) {
    ElMessage.warning("请先选择要设置的商品规格");
    return;
  }
  modalMode.value = "batch";
  currentSku.value = null;
  currentIndex.value = -1;
  editForm.virtualSales = 0;
  initialVirtualSales.value = 0;
  editModalVisible.value = true;
}
function handleCancelVirtualSales() {
  handleBeforeCloseVirtualSales(() => {
    resetVirtualSalesModal();
  });
}
function handleBeforeCloseVirtualSales(done) {
  if (modalSubmitting.value) return;
  if (Number(editForm.virtualSales) === Number(initialVirtualSales.value)) {
    done();
    return;
  }
  ElMessageBox.confirm("当前虚拟销量尚未保存，确定关闭吗？", "提示", {
    type: "warning",
    confirmButtonText: "确定关闭",
    cancelButtonText: "继续编辑",
  })
    .then(() => done())
    .catch(() => {});
}
function resetVirtualSalesModal() {
  editModalVisible.value = false;
  modalMode.value = "single";
  currentSku.value = null;
  currentIndex.value = -1;
  editForm.virtualSales = 0;
}
function handleSubmitVirtualSales() {
  const virtualSales = Number(editForm.virtualSales);
  if (!Number.isInteger(virtualSales) || virtualSales < 0) {
    ElMessage.warning("请输入大于等于 0 的整数虚拟销量");
    return;
  }
  if (modalMode.value === "batch") {
    handleBatchSubmitVirtualSales(virtualSales);
    return;
  }
  if (!currentSku.value || currentIndex.value < 0) return;

  const curIndex = currentIndex.value;
  const currentSkuId = currentSku.value.id;
  modalSubmitting.value = true;
  if (data.value[curIndex]) {
    data.value[curIndex].saving = true;
  }
  updateGoodsSkuVirtualSales(currentSkuId, { virtualSales })
    .then((res) => {
      if (res && res.success) {
        if (data.value[curIndex]) {
          data.value[curIndex].virtualSales = virtualSales;
          data.value[curIndex].virtualSalesInput = virtualSales;
        }
        ElMessage.success("虚拟销量设置成功");
        resetVirtualSalesModal();
        getDataList();
      } else {
        ElMessage.error((res && res.message) || "规格虚拟销量设置失败");
      }
    })
    .catch(() => {
      ElMessage.error("规格虚拟销量设置失败");
    })
    .finally(() => {
      if (data.value[curIndex]) {
        data.value[curIndex].saving = false;
      }
      modalSubmitting.value = false;
    });
}
function handleBatchSubmitVirtualSales(virtualSales) {
  const skuIds = selectedRows.value.map((item) => item.id).filter(Boolean);
  if (!skuIds.length) {
    ElMessage.warning("请先选择要设置的商品规格");
    return;
  }
  modalSubmitting.value = true;
  batchUpdateGoodsSkuVirtualSales({ skuIds, virtualSales })
    .then((res) => {
      if (res && res.success) {
        data.value = data.value.map((item) => {
          if (!skuIds.includes(item.id)) return item;
          return {
            ...item,
            virtualSales,
            virtualSalesInput: virtualSales,
          };
        });
        selectedRows.value = [];
        tableRef.value?.clearSelection();
        ElMessage.success("虚拟销量设置成功");
        resetVirtualSalesModal();
        getDataList();
      } else {
        ElMessage.error((res && res.message) || "虚拟销量设置失败");
      }
    })
    .catch(() => {
      ElMessage.error("虚拟销量设置失败");
    })
    .finally(() => {
      modalSubmitting.value = false;
    });
}
function getTotalSales(row) {
  return (Number(row.buyCount) || 0) + (Number(row.virtualSalesInput) || 0);
}

onMounted(() => {
  init();
});
</script>

<style lang="scss" scoped>
.goods-info {
  display: flex;
  align-items: center;
  padding: 2px 0;
}

.goods-thumb-box {
  width: 44px;
  height: 44px;
  min-width: 44px;
  margin-right: 12px;
  border-radius: 4px;
  overflow: hidden;
  border: 1px solid var(--el-border-color-lighter);
  background-color: var(--el-fill-color-light);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.goods-thumbnail {
  width: 44px;
  height: 44px;
  display: block;
}

.thumb-slot {
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  color: var(--el-text-color-secondary);
  background-color: var(--el-fill-color-light);
}

.goods-text {
  min-width: 0;
  flex: 1;
}

.goods-title {
  line-height: 1.4;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  word-break: break-all;
}

.goods-specs {
  margin-top: 4px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.code-line {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  line-height: 1.5;
  color: var(--el-text-color-regular);
  min-width: 0;
}

.code-val {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.total-sales-val {
  font-weight: 600;
  color: var(--el-text-color-primary);
}

.virtual-sales-modal {
  padding-top: 2px;
}

.sku-summary-card {
  padding: 12px 14px;
  border-radius: 6px;
  background-color: var(--el-fill-color-lighter);
  border: 1px solid var(--el-border-color-lighter);
  margin-bottom: 16px;
}

.sku-info-item {
  display: flex;
  line-height: 22px;
  margin-bottom: 6px;
  word-break: break-all;

  &:last-child {
    margin-bottom: 0;
  }
}

.sku-info-label {
  width: 76px;
  flex-shrink: 0;
  color: var(--el-text-color-secondary);
}

.sku-info-val {
  flex: 1;
  min-width: 0;
  color: var(--el-text-color-regular);
}

.batch-warning-alert {
  margin-bottom: 14px;
}

.sales-input-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.sales-input-tip {
  width: 100%;
  margin-top: 6px;
  font-size: 12px;
  line-height: 1.5;
  color: var(--el-text-color-secondary);
}

.batch-sku-section {
  margin-top: 16px;
}

.batch-sku-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
}

.batch-sku-title {
  font-size: 13px;
  font-weight: 600;
  color: var(--el-text-color-primary);
}

.batch-sku-list {
  max-height: 360px;
  overflow-y: auto;
  overscroll-behavior: contain;
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 6px;
}

.batch-sku-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 12px;
  border-bottom: 1px solid var(--el-border-color-lighter);

  &:last-child {
    border-bottom: none;
  }
}

.batch-sku-main {
  min-width: 0;
  flex: 1;
}

.batch-sku-name {
  font-size: 13px;
  font-weight: 500;
  color: var(--el-text-color-primary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.batch-sku-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 3px;
  font-size: 12px;
  color: var(--el-text-color-secondary);
}

.batch-sku-specs {
  max-width: 180px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.batch-sku-empty {
  padding: 20px 12px;
  text-align: center;
  font-size: 13px;
  color: var(--el-text-color-secondary);
  border: 1px dashed var(--el-border-color);
  border-radius: 6px;
}

.mt_10 {
  margin-top: 10px;
}
</style>

<style lang="scss">
.virtual-sales-drawer .el-drawer__body {
  overscroll-behavior: contain;
}
</style>
