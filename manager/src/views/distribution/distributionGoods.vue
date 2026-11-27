<template>
  <div class="search">
    <el-card shadow="never" class="mgmt-filter-card">
      <el-form
        ref="searchFormRef"
        :model="searchForm"
        label-width="72px"
        @keyup.enter.prevent="handleSearch"
      >
        <el-row :gutter="12">
          <el-col :span="6">
            <el-form-item label="商品名称" prop="goodsName">
              <el-input v-model="searchForm.goodsName" placeholder="请输入商品名称" clearable />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="店铺名称" prop="storeName">
              <el-input v-model="searchForm.storeName" placeholder="请输入店铺名称" clearable />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="平台类目" prop="categoryId">
              <el-cascader
                v-model="searchForm.categoryId"
                :options="categoryList"
                :props="categoryProps"
                clearable
                filterable
                placeholder="全部类目"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="商品品牌" prop="brandId">
              <el-select v-model="searchForm.brandId" clearable filterable placeholder="全部品牌">
                <el-option
                  v-for="item in brandList"
                  :key="item.id"
                  :label="item.name"
                  :value="item.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="12" class="mt_10">
          <el-col :span="24" class="mgmt-filter-actions filter-actions-right">
            <el-button type="primary" @click="handleSearch">搜索</el-button>
            <el-button @click="handleReset">重置</el-button>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <el-card shadow="never" class="mt_10">
      <div class="goods-tab-bar">
        <el-tabs v-model="currentAuthStatus" class="auth-tabs" @tab-change="onAuthStatusChange">
          <el-tab-pane label="全部" name="ALL" />
          <el-tab-pane label="待审核" name="TOBEAUDITED" />
          <el-tab-pane label="已审核" name="PASS" />
          <el-tab-pane label="审核未通过" name="REFUSE" />
        </el-tabs>
        <span class="mgmt-total-count">
          共 <span class="mgmt-total-num">{{ formatInteger(total) }}</span> 件商品
        </span>
      </div>

      <ListActionBar>
        <el-button type="primary" :disabled="!hasPendingAuditSelection" @click="openBatchAudit">
          批量审核
        </el-button>
        <el-button :disabled="selectCount === 0" @click="delAll">
          批量下架{{ selectCount > 0 ? ` (${selectCount})` : "" }}
        </el-button>
      </ListActionBar>

      <el-table
        ref="table"
        v-loading="loading"
        border
        stripe
        row-key="id"
        :data="data"
        empty-text="暂无分销商品"
        style="width: 100%"
        @selection-change="changeSelect"
      >
        <el-table-column type="selection" width="48" align="center" />
        <el-table-column label="商品信息" min-width="260">
          <template #default="{ row }">
            <div v-if="row" class="goods-info-cell">
              <el-image
                v-if="row.thumbnail"
                :src="row.thumbnail"
                :preview-src-list="[row.thumbnail]"
                fit="cover"
                preview-teleported
                class="goods-thumb"
              />
              <div v-else class="goods-thumb-empty">无图</div>
              <div class="goods-info-body">
                <div class="mgmt-cell-primary goods-title" :title="row.goodsName">
                  {{ row.goodsName || "—" }}
                </div>
                <div class="goods-meta-row">
                  <el-tag size="small" effect="plain" type="info">{{ goodsTypeText(row.goodsType) }}</el-tag>
                  <el-tag v-if="row.brandName" size="small" effect="plain" type="info">{{ row.brandName }}</el-tag>
                </div>
                <div class="mgmt-cell-sub mgmt-tabular goods-sn" :title="row.goodsId">
                  编号：{{ row.goodsId || "—" }}
                </div>
              </div>
            </div>
          </template>
        </el-table-column>

        <el-table-column label="类目 / 店铺" min-width="160">
          <template #default="{ row }">
            <div v-if="row" class="meta-stack">
              <span class="mgmt-cell-primary text-ellipsis" :title="row.storeName">
                {{ row.storeName || "—" }}
              </span>
              <span class="mgmt-cell-sub text-ellipsis" :title="row.platformCategoryName">
                {{ row.platformCategoryName || "—" }}
              </span>
            </div>
          </template>
        </el-table-column>

        <el-table-column label="售价 / 佣金" width="140" align="right">
          <template #default="{ row }">
            <div v-if="row" class="price-stack mgmt-tabular">
              <div class="mgmt-amount-strong">¥{{ formatMoney(row.price) }}</div>
              <div class="commission-sub">佣金 ¥{{ formatMoney(row.commission) }}</div>
            </div>
          </template>
        </el-table-column>

        <el-table-column label="审核状态" width="102" align="center">
          <template #default="{ row }">
            <el-tag v-if="row" :type="authStatusTagType(row.authStatus)" size="small" effect="light">
              {{ authStatusText(row.authStatus) }}
            </el-tag>
          </template>
        </el-table-column>

        <el-table-column label="操作" width="120" align="right" fixed="right">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-row-actions">
              <template v-if="row.authStatus === 'TOBEAUDITED'">
                <el-button link type="primary" class="mgmt-action-link" @click="openAudit(row)">审核</el-button>
                <span class="mgmt-action-divider">|</span>
              </template>
              <el-button link type="danger" class="mgmt-action-link" @click="remove(row)">下架</el-button>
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

    <el-dialog
      v-model="auditModalVisible"
      :title="auditTargetIds.length > 1 ? '批量审核分销商品' : '审核分销商品'"
      width="500px"
      append-to-body
      align-center
      :close-on-click-modal="false"
      destroy-on-close
    >
      <el-form :model="auditForm" label-width="90px">
        <el-form-item label="审核结果">
          <el-radio-group v-model="auditForm.authStatus">
            <el-radio value="PASS">通过</el-radio>
            <el-radio value="REFUSE">驳回</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item v-if="auditForm.authStatus === 'REFUSE'" label="审核备注">
          <el-input
            v-model="auditForm.authRemark"
            type="textarea"
            :rows="3"
            maxlength="255"
            show-word-limit
            placeholder="请输入驳回原因"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="auditModalVisible = false">取消</el-button>
        <el-button type="primary" :loading="auditLoading" @click="submitAudit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from "vue";
import { auditDistributionGoods, delDistributionGoods, getDistributionGoods } from "@/api/distribution";
import { getBrandListData, getCategoryTree } from "@/api/goods";
import { Message, Modal } from "@/utils/message";
import ListActionBar from "@/components/list-action-bar.vue";
import { formatInteger, formatMoney } from "@/utils/formatters";

defineOptions({ name: "distributionGoods" });

const searchFormRef = ref(null);
const table = ref(null);

const loading = ref(true);
const currentAuthStatus = ref("ALL");
const auditModalVisible = ref(false);
const auditLoading = ref(false);
const auditTargetIds = ref([]);
const auditForm = ref({
  authStatus: "PASS",
  authRemark: "",
});
const searchForm = reactive({
  pageNumber: 1,
  pageSize: 20,
  sort: "createTime",
  order: "desc",
  goodsName: "",
  storeName: "",
  categoryId: "",
  brandId: "",
  authStatus: "",
});
const categoryList = ref([]);
const categoryProps = reactive({
  value: "id",
  label: "name",
  children: "children",
  checkStrictly: true,
  emitPath: false,
});
const brandList = ref([]);
const selectList = ref([]);
const selectCount = ref(0);
const data = ref([]);
const total = ref(0);

const hasPendingAuditSelection = computed(() =>
  selectList.value.some((item) => item.authStatus === "TOBEAUDITED")
);

function authStatusText(value) {
  if (value === "TOBEAUDITED") return "待审核";
  if (value === "REFUSE") return "审核未通过";
  return "已审核";
}
function authStatusTagType(value) {
  if (value === "TOBEAUDITED") return "warning";
  if (value === "REFUSE") return "danger";
  return "success";
}
function onAuthStatusChange(name) {
  searchForm.authStatus = name === "ALL" ? "" : name;
  searchForm.pageNumber = 1;
  getDataList();
  clearSelectAll();
}
function openAudit(row) {
  auditTargetIds.value = [row.id];
  auditForm.value = { authStatus: "PASS", authRemark: "" };
  auditModalVisible.value = true;
}
function openBatchAudit() {
  const pendingRows = selectList.value.filter((item) => item.authStatus === "TOBEAUDITED");
  if (!pendingRows.length) {
    Message.warning("请选择待审核的分销商品");
    return;
  }
  auditTargetIds.value = pendingRows.map((item) => item.id);
  auditForm.value = { authStatus: "PASS", authRemark: "" };
  auditModalVisible.value = true;
}
function submitAudit() {
  if (auditForm.value.authStatus === "REFUSE" && !auditForm.value.authRemark.trim()) {
    Message.warning("请填写驳回原因");
    return;
  }
  auditLoading.value = true;
  auditDistributionGoods({
    ids: auditTargetIds.value,
    authStatus: auditForm.value.authStatus,
    authRemark: auditForm.value.authRemark.trim(),
  })
    .then((res) => {
      if (res.success) {
        Message.success("审核成功");
        auditModalVisible.value = false;
        clearSelectAll();
        getDataList();
      }
    })
    .finally(() => {
      auditLoading.value = false;
    });
}
function goodsTypeText(value) {
  if (value === "PHYSICAL_GOODS") return "实物商品";
  if (value === "VIRTUAL_GOODS") return "虚拟商品";
  if (value === "E_COUPON") return "电子卡券";
  return "—";
}
function init() {
  loadFilterOptions();
  getDataList();
}
function loadFilterOptions() {
  getCategoryTree().then((res) => {
    if (res && res.success) {
      categoryList.value = res.result || [];
    }
  });
  getBrandListData().then((res) => {
    brandList.value = Array.isArray(res) ? res : res?.result || [];
  });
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
/** 重置筛选条件并重新查询第 1 页（保持当前审核状态 Tab）。 */
function handleReset() {
  searchForm.goodsName = "";
  searchForm.storeName = "";
  searchForm.categoryId = "";
  searchForm.brandId = "";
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
function getDataList() {
  loading.value = true;
  getDistributionGoods(searchForm)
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
function remove(v) {
  Modal.confirm({
    title: "确认下架",
    content: "您确认要下架么?",
    loading: true,
    onOk: () => {
      delDistributionGoods(v.id).then((res) => {
        Modal.remove();
        if (res.success) {
          Message.success("下架成功");
          getDataList();
        }
      });
    },
  });
}
function delAll() {
  if (selectCount.value <= 0) {
    Message.warning("您还未选择要下架的数据");
    return;
  }
  Modal.confirm({
    title: "确认下架",
    content: "您确认要下架所选的 " + selectCount.value + " 条数据?",
    loading: true,
    onOk: () => {
      const ids = selectList.value.map((item) => item.id);
      delDistributionGoods(ids.toString()).then((res) => {
        Modal.remove();
        if (res.success) {
          Message.success("下架成功");
          clearSelectAll();
          getDataList();
        }
      });
    },
  });
}

onMounted(() => {
  init();
});
</script>

<style lang="scss" scoped>
.filter-actions-right {
  justify-content: flex-end;
}

.goods-tab-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--el-border-color-lighter);
  margin-bottom: 12px;
}

.auth-tabs {
  flex: 1;

  :deep(.el-tabs__header) {
    margin-bottom: 0;
  }

  :deep(.el-tabs__nav-wrap::after) {
    display: none;
  }

  :deep(.el-tabs__item:focus),
  :deep(.el-tabs__item:focus-visible) {
    outline: none !important;
    box-shadow: none !important;
  }
}

.goods-info-cell {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.goods-thumb,
.goods-thumb-empty {
  width: 48px;
  height: 48px;
  border-radius: 4px;
  flex-shrink: 0;
  border: 1px solid var(--el-border-color-lighter);
}

.goods-thumb-empty {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: #f5f7fa;
  color: var(--el-text-color-placeholder);
  font-size: 11px;
}

.goods-info-body {
  min-width: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.goods-title,
.goods-sn,
.text-ellipsis {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.goods-meta-row {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-wrap: wrap;
}

.meta-stack,
.price-stack {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.commission-sub {
  font-size: 12px;
  color: var(--el-color-danger);
}
</style>
