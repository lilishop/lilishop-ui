<template>
  <div class="search">
    <el-card shadow="never" class="mgmt-filter-card">
      <el-form
        ref="searchFormRef"
        :model="searchForm"
        label-width="68px"
        @submit.prevent="handleSearch"
      >
        <el-row :gutter="12">
          <el-col :xs="24" :sm="12" :md="6" :lg="6">
            <el-form-item label="店铺名称" prop="storeName">
              <el-input
                v-model="searchForm.storeName"
                name="storeName"
                autocomplete="off"
                placeholder="请输入店铺名称"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="6" :lg="6">
            <el-form-item label="会员名称" prop="memberName">
              <el-input
                v-model="searchForm.memberName"
                name="memberName"
                autocomplete="off"
                spellcheck="false"
                placeholder="请输入会员名称"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :md="12" :lg="8">
            <el-form-item label="创建时间">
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
          <el-col :xs="24" :sm="24" :md="24" :lg="4" class="mgmt-filter-actions filter-actions-right">
            <el-button type="primary" native-type="submit">搜索</el-button>
            <el-button @click="handleReset">重置</el-button>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <el-card shadow="never" class="mt_10">
      <div class="mgmt-tab-bar">
        <el-tabs v-model="activeStatus" class="mgmt-tabs" @tab-change="handleStatusChange">
          <el-tab-pane label="全部" name="" />
          <el-tab-pane label="开启中" name="OPEN" />
          <el-tab-pane label="已关闭" name="CLOSED" />
          <el-tab-pane label="审核中" name="APPLYING" />
          <el-tab-pane label="审核拒绝" name="REFUSED" />
        </el-tabs>
        <span class="mgmt-total-count" aria-live="polite">
          共 <span class="mgmt-total-num">{{ formatInteger(total) }}</span> 家店铺
        </span>
      </div>

      <ListActionBar>
        <router-link :to="{ path: '/shop-operation' }" class="el-button el-button--primary shop-add-link">
          添加店铺
        </router-link>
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
                :alt="row.storeName ? `${row.storeName} Logo` : '店铺 Logo'"
                class="shop-avatar"
              >
                {{ (row.storeName || "店").slice(0, 1) }}
              </el-avatar>
              <div class="shop-info-body">
                <div class="shop-name-row">
                  <router-link
                    :to="{ name: 'shop-detail', query: { id: row.id } }"
                    class="shop-name-link"
                    :title="row.storeName"
                  >
                    {{ row.storeName || "—" }}
                  </router-link>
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

        <el-table-column label="佣金规则" width="132" align="center">
          <template #default="{ row }">
            <template v-if="row">
              <span v-if="row.commissionMode === 'STORE'" class="mgmt-tabular mgmt-cell-primary">
                按店铺 {{ formatCommissionRate(row.commissionRate) }}%
              </span>
              <span v-else class="mgmt-cell-sub">按商品分类</span>
            </template>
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
                <span class="mgmt-action-divider" aria-hidden="true">|</span>
                <router-link
                  :to="{ path: '/shop-operation', query: { shopId: row.id } }"
                  class="el-link el-link--primary mgmt-action-link"
                >
                  修改
                </router-link>
              </template>
              <template v-else>
                <template v-if="selectedShop">
                  <el-button link type="primary" class="mgmt-action-link" @click="callback(row)">选择</el-button>
                  <span class="mgmt-action-divider" aria-hidden="true">|</span>
                </template>
                <router-link
                  :to="{ name: 'shop-detail', query: { id: row.id } }"
                  class="el-link el-link--primary mgmt-action-link"
                >
                  查看
                </router-link>
                <span class="mgmt-action-divider" aria-hidden="true">|</span>
                <router-link
                  :to="{ path: '/shop-operation', query: { shopId: row.id } }"
                  class="el-link el-link--primary mgmt-action-link"
                >
                  修改
                </router-link>
                <template v-if="row.storeDisable === 'OPEN' || row.storeDisable === 'CLOSED'">
                  <span class="mgmt-action-divider" aria-hidden="true">|</span>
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

    <el-dialog
      v-model="auditDialogVisible"
      title="审核店铺"
      width="420px"
      class="shop-audit-dialog"
      :close-on-click-modal="!auditSubmitting"
      :close-on-press-escape="!auditSubmitting"
    >
      <p class="audit-confirm-text">
        请选择对店铺 <strong>{{ auditShopRow?.storeName || "—" }}</strong> 的审核结果：
      </p>
      <template #footer>
        <el-button :disabled="auditSubmitting" @click="auditDialogVisible = false">取消</el-button>
        <el-button type="danger" :loading="auditSubmitting" @click="submitAudit(1)">驳回</el-button>
        <el-button type="primary" :loading="auditSubmitting" @click="submitAudit(0)">通过</el-button>
      </template>
    </el-dialog>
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
const auditDialogVisible = ref(false);
const auditShopRow = ref(null);
const auditSubmitting = ref(false);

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

function formatCommissionRate(v) {
  if (v === null || v === undefined || v === "") return "0";
  const num = Number(v);
  if (Number.isNaN(num)) return "0";
  return Number.isInteger(num) ? String(num) : num.toFixed(2).replace(/\.?0+$/, "");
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
    content: "您确认要关闭店铺 " + v.storeName + " ？",
    loading: true,
    onOk: () => {
      disableShop(v.id)
        .then((res) => {
          if (res && res.success) {
            Message.success("操作成功");
            getDataList();
          }
        })
        .catch(() => {})
        .finally(() => {
          Modal.remove();
        });
    },
  });
}

function detail(row) {
  router.push({ name: "shop-detail", query: { id: row.id } });
}

function audit(v) {
  auditShopRow.value = v;
  auditDialogVisible.value = true;
}

/**
 * 提交店铺入驻审核结果（0 通过、1 驳回），独立弹窗避免取消/Esc 误触发驳回。
 */
function submitAudit(passed) {
  if (auditSubmitting.value || !auditShopRow.value) return;
  auditSubmitting.value = true;
  shopAudit(auditShopRow.value.id, passed)
    .then((res) => {
      if (res && res.success) {
        Message.success("操作成功");
        auditDialogVisible.value = false;
        getDataList();
      }
    })
    .catch(() => {})
    .finally(() => {
      auditSubmitting.value = false;
    });
}

function enable(v) {
  Modal.confirm({
    title: "确认开启",
    content: "您确认要开启店铺 " + v.storeName + " ？",
    loading: true,
    onOk: () => {
      enableBrand(v.id)
        .then((res) => {
          if (res && res.success) {
            Message.success("操作成功");
            getDataList();
          }
        })
        .catch(() => {})
        .finally(() => {
          Modal.remove();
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

.shop-add-link {
  text-decoration: none;
}

.audit-confirm-text {
  margin: 0;
  line-height: 1.6;
  color: var(--el-text-color-regular);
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
  display: inline-block;
  padding: 0;
  height: auto;
  font-weight: 600;
  color: var(--el-text-color-primary);
  text-decoration: none;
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

<style lang="scss">
.shop-audit-dialog .el-dialog__body {
  overscroll-behavior: contain;
}
</style>
