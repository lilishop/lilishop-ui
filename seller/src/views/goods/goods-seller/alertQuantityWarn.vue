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
          <el-col :xs="24" :sm="12" :md="8" :lg="6">
            <el-form-item label="商品名称" prop="goodsName">
              <el-input
                v-model="searchForm.goodsName"
                placeholder="请输入商品名称"
                clearable
                @keyup.enter="handleSearch"
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="6">
            <el-form-item label="商品编号" prop="goodsId">
              <el-input
                v-model="searchForm.goodsId"
                placeholder="请输入商品编号"
                clearable
                @keyup.enter="handleSearch"
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="6">
            <el-form-item label="状态" prop="marketEnable">
              <el-select v-model="searchForm.marketEnable" placeholder="请选择" clearable>
                <el-option label="下架" value="DOWN" />
                <el-option label="上架" value="UPPER" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="6">
            <el-form-item label="商品分类">
              <el-cascader
                v-model="category"
                :options="categoryList"
                placeholder="请选择商品分类"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="6">
            <el-form-item label="SKU编码" prop="sn">
              <el-input
                v-model="searchForm.sn"
                placeholder="请输入SKU编码"
                clearable
                @keyup.enter="handleSearch"
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="16" :lg="18">
            <el-form-item class="form-actions">
              <el-button type="primary" class="search-btn" @click="handleSearch">搜索</el-button>
              <el-button @click="handleReset">重置</el-button>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <el-card shadow="never" class="mt_10">
      <div class="mgmt-tab-bar">
        <el-tabs v-model="activeTab" class="mgmt-tabs" @tab-click="switchTabs">
          <el-tab-pane label="预警商品" name="warnList" />
          <el-tab-pane label="设置预警" name="warnSetting" />
        </el-tabs>
        <span class="mgmt-total-count">共 <span class="mgmt-total-num">{{ total }}</span> 条记录</span>
      </div>

      <el-table
        v-if="activeTab === 'warnList'"
        v-loading="loading"
        border
        stripe
        :data="data"
        empty-text="暂无预警商品"
        style="width: 100%"
      >
        <el-table-column prop="goodsId" label="商品编号" min-width="175" show-overflow-tooltip>
          <template #default="{ row }">
            <span class="mgmt-sn-primary mgmt-tabular">{{ row.goodsId || "-" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="goodsName" label="商品名称" min-width="220" show-overflow-tooltip />
        <el-table-column prop="sn" label="SKU编码" min-width="150" show-overflow-tooltip>
          <template #default="{ row }">
            <span class="mgmt-num-text is-muted">{{ row.sn || "-" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="SKU信息" min-width="140" show-overflow-tooltip>
          <template #default="{ row }">{{ row.simpleSpecs || "-" }}</template>
        </el-table-column>
        <el-table-column label="库存" width="110" align="right">
          <template #default="{ row }">
            <span :class="Number(row.quantity || 0) <= Number(row.alertQuantity || 0) ? 'mgmt-money-out' : 'mgmt-num-text'">
              {{ formatInteger(row.quantity || 0) }}
            </span>
          </template>
        </el-table-column>
        <el-table-column label="预警值" width="110" align="right">
          <template #default="{ row }">
            <span class="mgmt-num-text is-muted">{{ formatInteger(row.alertQuantity || 0) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="110" align="center" fixed="right">
          <template #default="{ row }">
            <div class="mgmt-row-actions">
              <button
                type="button"
                class="link-text link-btn mgmt-action-link"
                @click="openUpdataStockModal(row)"
              >
                修改库存
              </button>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <el-table
        v-else
        v-loading="loading"
        border
        stripe
        :data="data"
        empty-text="暂无商品数据"
        style="width: 100%"
      >
        <el-table-column prop="goodsId" label="商品编号" min-width="175" show-overflow-tooltip>
          <template #default="{ row }">
            <span class="mgmt-sn-primary mgmt-tabular">{{ row.goodsId || "-" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="goodsName" label="商品名称" min-width="220" show-overflow-tooltip />
        <el-table-column prop="sn" label="SKU编码" min-width="150" show-overflow-tooltip>
          <template #default="{ row }">
            <span class="mgmt-num-text is-muted">{{ row.sn || "-" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="SKU信息" min-width="140" show-overflow-tooltip>
          <template #default="{ row }">{{ row.simpleSpecs || "-" }}</template>
        </el-table-column>
        <el-table-column label="库存" width="120" align="right">
          <template #default="{ row }">
            <span class="mgmt-num-text">{{ formatInteger(row.quantity || 0) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="预警值" width="200">
          <template #default="{ row }">
            <el-input
              v-model="row.alertQuantity"
              type="number"
              clearable
              placeholder="请输入预警库存"
              @blur="updateWarnStock(row)"
              @change="checkVal(row)"
            />
          </template>
        </el-table-column>
      </el-table>

      <div class="mt_10 mgmt-pagination-wrap">
        <el-pagination
          v-model:current-page="searchForm.pageNumber"
          v-model:page-size="searchForm.pageSize"
          :page-sizes="[20, 50]"
          :total="total"
          layout="total, sizes, prev, pager, next, jumper"
          size="small"
          @current-change="getDataList"
          @size-change="() => { searchForm.pageNumber = 1; getDataList(); }"
        />
      </div>
    </el-card>

    <el-dialog v-model="updateStockModalVisible" title="更新库存" width="610px" :close-on-click-modal="false">
      <el-table :data="stockList" border stripe style="width: 100%">
        <el-table-column label="sku规格" min-width="120">
          <template #default="{ row }">{{ row.simpleSpecs }}</template>
        </el-table-column>
        <el-table-column label="审核状态" width="130" align="center">
          <template #default="{ row }">
            <el-tag
              :type="
                row.authFlag === 'PASS' ? 'success' : row.authFlag === 'TOBEAUDITED' ? 'primary' : 'danger'
              "
            >
              {{
                row.authFlag === "TOBEAUDITED" ? "待审核" : row.authFlag === "PASS" ? "通过" : "审核拒绝"
              }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" align="center">
          <template #default="{ row }">
            <el-input-number v-model="row.quantity" :min="0" />
          </template>
        </el-table-column>
      </el-table>
      <template #footer>
        <el-button @click="updateStockModalVisible = false">取消</el-button>
        <el-button type="primary" @click="updateStock">更新</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { onMounted, ref, watch } from "vue";
import { useRoute } from "vue-router";
import { formatInteger } from "@lilishop/shared/utils/formatters";
import { useTable } from "@/utils/useTable";
import {
  getGoodsCategoryAll,
  getGoodsListDataByStockSeller,
  getGoodsSkuListDataSeller,
  updateGoodsAlertStocks,
  updateGoodsSkuStocks,
} from "@/api/goods";
import { Message } from "@/utils/message";

defineOptions({ name: "alertQuantityWarn" });

const ROUTE_TAB_MAP = {
  alertQuantityWarn: "warnList",
  alertQuantityWarnList: "warnList",
  alertQuantityWarnSetting: "warnSetting",
};

const route = useRoute();

const updateStockModalVisible = ref(false);
const activeTab = ref("warnList");
const checkFlag = ref(false);
const stockList = ref([]);
const categoryList = ref([]);
const category = ref([]);
const selectedSku = ref({});
const searchFormRef = ref(null);

const { loading, data, total, searchForm, getDataList, handleSearch, resetSearch } = useTable(
  (params) => {
    return activeTab.value === "warnList"
      ? getGoodsListDataByStockSeller(params)
      : getGoodsSkuListDataSeller(params);
  },
  {
    pageSize: 20,
    sort: "create_time",
    order: "desc",
    form: {
      goodsName: "",
      goodsId: "",
      marketEnable: "",
      sn: "",
    },
    beforeRequest: (p) => {
      const params = { ...p };
      params.categoryPath = category.value?.length ? category.value.join(",") : null;
      return params;
    },
  }
);

watch(
  () => route.name,
  (name) => {
    applyRouteTab(name);
    handleReset();
  }
);

onMounted(() => {
  applyRouteTab();
  deepGroup();
});

function applyRouteTab(name = route.name) {
  activeTab.value = ROUTE_TAB_MAP[name] || "warnList";
}

function openUpdataStockModal(row) {
  stockList.value = [];
  selectedSku.value = JSON.parse(JSON.stringify(row));
  stockList.value.push(selectedSku.value);
  updateStockModalVisible.value = true;
}

function updateStock() {
  const updateStockList = stockList.value.map((i) => ({
    skuId: i.id,
    quantity: i.quantity,
  }));
  updateGoodsSkuStocks(updateStockList).then((res) => {
    if (res.success) {
      updateStockModalVisible.value = false;
      Message.success("更新库存成功");
      getDataList();
    }
  });
}

function updateWarnStock(row) {
  if (checkFlag.value) {
    updateGoodsAlertStocks({ skuId: row.id, alertQuantity: row.alertQuantity }).then((res) => {
      if (res.success) {
        Message.success("更新成功");
      }
    });
  }
}

function checkVal(row) {
  if (
    !/^[+]{0,1}(\d+)$|^[+]{0,1}(\d+\.\d+)$/.test(row.alertQuantity) ||
    parseInt(row.alertQuantity) < 0 ||
    parseInt(row.alertQuantity) > 99999999
  ) {
    Message.error("请输入0~99999999之间的数字值");
    row.alertQuantity = 0;
    checkFlag.value = false;
    return;
  }
  checkFlag.value = true;
}

function switchTabs(tab) {
  if (tab?.paneName) {
    activeTab.value = tab.paneName;
  }
  handleReset();
}

function handleReset() {
  category.value = [];
  resetSearch();
}

function deepGroup() {
  getGoodsCategoryAll().then((res) => {
    if (res.success) {
      categoryList.value = res.result.map((item) => ({
        value: item.id,
        label: item.name,
        children: (item.children || []).map((child) => ({
          value: child.id,
          label: child.name,
          children: (child.children || []).map((grandson) => ({
            value: grandson.id,
            label: grandson.name,
          })),
        })),
      }));
    }
  });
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
.link-btn {
  background: transparent;
  border: 0;
  padding: 0;
  font: inherit;
}
</style>
