<template>
  <div class="search">
    <el-card shadow="never" class="mgmt-filter-card">
      <el-form
        ref="searchFormRef"
        :model="searchForm"
        label-width="70px"
        @keyup.enter="handleSearch"
      >
        <el-row :gutter="12">
          <el-col :span="5">
            <el-form-item label="店铺名称" prop="storeName">
              <el-input
                v-model="searchForm.storeName"
                placeholder="请输入店铺名称"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <el-form-item label="会员名称" prop="memberName">
              <el-input
                v-model="searchForm.memberName"
                placeholder="请输入会员名称"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :span="9">
            <el-form-item label="创建时间" prop="createTime">
              <el-date-picker
                v-model="selectDate"
                type="datetimerange"
                value-format="YYYY-MM-DD HH:mm:ss"
                clearable
                start-placeholder="开始时间"
                end-placeholder="结束时间"
                style="width: 100%"
                @change="selectDateRange"
              />
            </el-form-item>
          </el-col>
          <el-col :span="5" class="mgmt-filter-actions filter-actions-right">
            <el-button type="primary" @click="handleSearch">搜索</el-button>
            <el-button @click="handleReset">重置</el-button>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <el-card shadow="never" class="mt_10">
      <div class="shop-tab-bar">
        <el-tabs v-model="activeStatus" class="shop-tabs" @tab-change="handleStatusChange">
          <el-tab-pane label="全部" name="" />
          <el-tab-pane label="开启中" name="OPEN" />
          <el-tab-pane label="已关闭" name="CLOSED" />
          <el-tab-pane label="审核中" name="APPLYING" />
          <el-tab-pane label="审核拒绝" name="REFUSED" />
        </el-tabs>
        <span class="mgmt-total-count">
          共 <span class="mgmt-total-num">{{ formatInteger(total) }}</span> 家店铺
        </span>
      </div>

      <ListActionBar>
        <el-button type="primary" @click="add">添加店铺</el-button>
      </ListActionBar>

      <el-table
        ref="tableRef"
        v-loading="loading"
        border
        stripe
        row-key="id"
        :data="data"
        empty-text="暂无店铺数据"
        style="width: 100%"
      >
        <el-table-column label="店铺信息" min-width="250">
          <template #default="{ row }">
            <div v-if="row" class="shop-identity-cell">
              <el-avatar
                shape="square"
                :size="38"
                :src="row.storeLogo"
                class="shop-avatar"
              >
                {{ (row.storeName || "店").slice(0, 1) }}
              </el-avatar>
              <div class="shop-info-body">
                <div class="shop-name-row">
                  <el-button
                    link
                    type="primary"
                    class="shop-name-link"
                    :title="row.storeName"
                    @click="detail(row)"
                  >
                    {{ row.storeName || "—" }}
                  </el-button>
                  <el-tag
                    v-if="row.selfOperated"
                    size="small"
                    effect="light"
                    type="success"
                  >
                    自营
                  </el-tag>
                </div>
                <div class="mgmt-cell-sub shop-address" :title="row.storeAddressPath">
                  {{ formatAddress(row.storeAddressPath) }}
                </div>
              </div>
            </div>
          </template>
        </el-table-column>

        <el-table-column prop="memberName" label="会员账号" min-width="140" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row" class="mgmt-tabular">{{ row.memberName || "—" }}</span>
          </template>
        </el-table-column>

        <el-table-column label="上架商品" width="96" align="right">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-tabular" :class="(row.goodsNum || 0) > 0 ? 'mgmt-cell-primary' : 'mgmt-cell-sub'">
              {{ formatInteger(row.goodsNum ?? 0) }}
            </span>
          </template>
        </el-table-column>

        <el-table-column label="订单总数" width="96" align="right">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-tabular" :class="(row.orderNum || 0) > 0 ? 'mgmt-cell-primary' : 'mgmt-cell-sub'">
              {{ formatInteger(row.orderNum ?? 0) }}
            </span>
          </template>
        </el-table-column>

        <el-table-column label="店铺状态" width="96" align="center">
          <template #default="{ row }">
            <el-tag
              v-if="row"
              size="small"
              effect="light"
              :type="storeDisableTagType(row.storeDisable)"
            >
              {{ storeDisableText(row.storeDisable) }}
            </el-tag>
          </template>
        </el-table-column>

        <el-table-column prop="createTime" label="创建时间" width="168" align="center">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-tabular mgmt-cell-sub">{{ row.createTime || "—" }}</span>
          </template>
        </el-table-column>

        <el-table-column label="操作" width="168" align="right" fixed="right">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-row-actions">
              <template v-if="row.storeDisable === 'APPLYING'">
                <el-button link type="primary" class="mgmt-action-link" @click="audit(row)">审核</el-button>
                <span class="mgmt-action-divider">|</span>
                <el-button link type="primary" class="mgmt-action-link" @click="edit(row)">修改</el-button>
              </template>
              <template v-else>
                <template v-if="selectedShop">
                  <el-button link type="primary" class="mgmt-action-link" @click="callback(row)">选择</el-button>
                  <span class="mgmt-action-divider">|</span>
                </template>
                <el-button link type="primary" class="mgmt-action-link" @click="detail(row)">查看</el-button>
                <span class="mgmt-action-divider">|</span>
                <el-button link type="primary" class="mgmt-action-link" @click="edit(row)">修改</el-button>
                <template v-if="row.storeDisable === 'OPEN' || row.storeDisable === 'CLOSED'">
                  <span class="mgmt-action-divider">|</span>
                  <el-button
                    v-if="row.storeDisable === 'OPEN'"
                    link
                    type="danger"
                    class="mgmt-action-link"
                    @click="disable(row)"
                  >
                    关闭
                  </el-button>
                  <el-button
                    v-else-if="row.storeDisable === 'CLOSED'"
                    link
                    type="success"
                    class="mgmt-action-link"
                    @click="enable(row)"
                  >
                    开启
                  </el-button>
                </template>
              </template>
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
import { ref, reactive, onMounted } from "vue";
import { useRouter } from "vue-router";
import { getShopListData, disableShop, enableBrand, shopAudit } from "@/api/shops";
import { Message, Modal } from "@/utils/message";
import ListActionBar from "@/components/list-action-bar.vue";
import { formatInteger } from "@/utils/formatters";

defineOptions({ name: "shop" });

const emit = defineEmits(["callback"]);

const router = useRouter();

const loading = ref(true);
const activeStatus = ref("");
const searchForm = reactive({
  pageNumber: 1,
  pageSize: 20,
  sort: "createTime",
  order: "desc",
  memberName: "",
  storeName: "",
  storeDisable: "",
  startDate: "",
  endDate: "",
});
const selectDate = ref(null);
const data = ref([]);
const total = ref(0);
const selectedShop = ref(false);

const searchFormRef = ref(null);
const tableRef = ref(null);

function formatAddress(path) {
  if (!path) return "暂未填写地址";
  return String(path)
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .join(" · ");
}

function storeDisableText(v) {
  const map = {
    OPEN: "开启中",
    CLOSED: "已关闭",
    APPLY: "申请中",
    APPLYING: "审核中",
    REFUSED: "审核拒绝",
  };
  return map[v] || v || "—";
}

function storeDisableTagType(v) {
  if (v === "OPEN") return "success";
  if (v === "CLOSED") return "info";
  if (v === "APPLYING" || v === "APPLY") return "warning";
  if (v === "REFUSED") return "danger";
  return "info";
}

function callback(val) {
  emit("callback", val);
}

function init() {
  getDataList();
}

function handleStatusChange(status) {
  searchForm.storeDisable = status;
  searchForm.pageNumber = 1;
  getDataList();
}

function changePage(v) {
  searchForm.pageNumber = v;
  getDataList();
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

/** 重置筛选条件并回到第 1 页重新查询（保持当前状态 Tab）。 */
function handleReset() {
  searchForm.memberName = "";
  searchForm.storeName = "";
  searchForm.startDate = "";
  searchForm.endDate = "";
  selectDate.value = null;
  searchForm.pageNumber = 1;
  getDataList();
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
  getShopListData(searchForm)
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

function add() {
  router.push({ path: "/shop-operation" });
}

function edit(v) {
  router.push({ path: "/shop-operation", query: { shopId: v.id } });
}

function disable(v) {
  Modal.confirm({
    title: "确认关闭",
    content: "您确认要关闭店铺 " + v.storeName + " ?",
    loading: true,
    onOk: () => {
      disableShop(v.id).then((res) => {
        Modal.remove();
        if (res.success) {
          Message.success("操作成功");
          getDataList();
        }
      });
    },
  });
}

function detail(row) {
  router.push({ name: "shop-detail", query: { id: row.id } });
}

function audit(v) {
  Modal.confirm({
    title: "审核店铺",
    content: "您确认要审核通过店铺 " + v.storeName + " ?",
    okText: "通过",
    cancelText: "驳回",
    loading: true,
    onOk: () => {
      shopAudit(v.id, 0).then((res) => {
        Modal.remove();
        if (res.success) {
          Message.success("操作成功");
          getDataList();
        }
      });
    },
    onCancel: () => {
      shopAudit(v.id, 1).then((res) => {
        Modal.remove();
        if (res.success) {
          Message.success("操作成功");
          getDataList();
        }
      });
    },
  });
}

function enable(v) {
  Modal.confirm({
    title: "确认开启",
    content: "您确认要开启店铺 " + v.storeName + " ?",
    loading: true,
    onOk: () => {
      enableBrand(v.id).then((res) => {
        Modal.remove();
        if (res.success) {
          Message.success("操作成功");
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

.shop-tab-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--el-border-color-lighter);
  margin-bottom: 12px;
}

.shop-tabs {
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

.shop-identity-cell {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

.shop-avatar {
  flex-shrink: 0;
  border-radius: 6px;
  background: var(--el-color-primary-light-9);
  color: var(--el-color-primary);
  font-weight: 600;
  font-size: 14px;
  border: 1px solid var(--el-border-color-lighter);
}

.shop-info-body {
  min-width: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.shop-name-row {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.shop-name-link {
  padding: 0;
  height: auto;
  font-weight: 600;
  color: var(--el-text-color-primary);
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  &:hover {
    color: var(--el-color-primary);
  }
}

.shop-address {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
