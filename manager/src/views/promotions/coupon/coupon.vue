<template>
  <div class="search coupon-list-page">
    <el-card shadow="never" class="mgmt-filter-card">
      <el-form
        ref="searchFormRef"
        :model="searchForm"
        label-width="84px"
        class="search-form"
        @submit.prevent
        @keyup.enter="handleSearch"
      >
        <el-row :gutter="16">
          <el-col :xs="24" :sm="12" :md="8" :lg="8">
            <el-form-item label="优惠券名称" prop="couponName">
              <el-input
                v-model="searchForm.couponName"
                placeholder="请输入优惠券名称"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="8">
            <el-form-item label="获取方式" prop="getType">
              <el-select
                v-model="searchForm.getType"
                placeholder="全部方式"
                :clearable="!isGetTypeFilterLocked"
                :disabled="isGetTypeFilterLocked"
                teleported
                popper-class="coupon-filter-popper"
                style="width: 100%"
              >
                <el-option
                  v-for="item in getTypeFilterOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="8">
            <el-form-item label="活动状态" prop="promotionStatus">
              <el-select
                v-model="searchForm.promotionStatus"
                placeholder="全部状态"
                :clearable="!isPromotionStatusFilterLocked"
                :disabled="isPromotionStatusFilterLocked"
                teleported
                popper-class="coupon-filter-popper"
                style="width: 100%"
              >
                <el-option
                  v-for="item in promotionStatusFilterOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="12" :lg="12">
            <el-form-item label="活动时间">
              <el-date-picker
                v-model="selectDate"
                type="daterange"
                clearable
                teleported
                popper-class="coupon-filter-popper"
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :md="12" :lg="12" class="mgmt-filter-actions">
            <el-button type="primary" class="search-btn" @click="handleSearch">搜索</el-button>
            <el-button @click="handleReset">重置</el-button>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <el-card shadow="never" class="mt_10">
      <list-action-bar v-if="getType !== 'ACTIVITY'">
        <el-button type="primary" @click="add">添加优惠券</el-button>
        <el-button plain @click="addActivityCoupon">添加活动优惠券</el-button>
        <el-button plain :disabled="selectCount === 0" @click="delAll">批量关闭</el-button>
        <el-button plain @click="receivePage()">优惠券领取记录</el-button>
        <template #right>
          <span class="mgmt-total-count">
            <template v-if="selectCount > 0">
              已选 <span class="mgmt-total-num">{{ selectCount }}</span> 张 ·
            </template>
            共 <span class="mgmt-total-num">{{ formatInteger(total) }}</span> 张优惠券
          </span>
        </template>
      </list-action-bar>
      <div v-else class="coupon-picker-summary">
        <span class="mgmt-total-count">
          <template v-if="selectCount > 0">
            已选 <span class="mgmt-total-num">{{ selectCount }}</span> 张 ·
          </template>
          共 <span class="mgmt-total-num">{{ formatInteger(total) }}</span> 张优惠券
        </span>
      </div>

      <el-table
        ref="table"
        v-loading="loading"
        border
        stripe
        :data="data"
        empty-text="暂无优惠券数据"
        style="width: 100%"
        row-key="id"
        @selection-change="changeSelect"
      >
        <el-table-column type="selection" width="46" align="center" />
        <el-table-column label="优惠券信息" min-width="200">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-cell-stack">
              <span class="mgmt-cell-primary coupon-name-text" :title="row.couponName">
                {{ row.couponName || "—" }}
              </span>
              <div class="coupon-meta-tags">
                <el-tag size="small" effect="plain" :type="getTypeTagType(row.getType)">
                  {{ getTypeText(row.getType) }}
                </el-tag>
                <el-tag size="small" effect="plain" :type="scopeTypeTagType(row.scopeType)">
                  {{ scopeTypeText(row.scopeType) }}
                </el-tag>
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="面额 / 类型" width="116" align="right">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-cell-stack coupon-value-cell">
              <span
                v-if="row.couponType === 'PRICE'"
                class="coupon-amount mgmt-tabular"
                :style="{ color: $mainColor }"
              >
                ¥{{ formatMoney(row.price) }}
              </span>
              <span v-else class="coupon-amount mgmt-tabular" :style="{ color: $mainColor }">
                {{ row.couponDiscount }}折
              </span>
              <span class="mgmt-cell-secondary">{{ couponTypeText(row) }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="领用数据" width="142">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-time-stack">
              <span class="mgmt-time-line mgmt-tabular">
                <span class="mgmt-time-label">领取</span>
                {{ formatInteger(row.receivedNum ?? 0) }} / {{ row.publishNum === 0 ? "不限" : formatInteger(row.publishNum) }}
              </span>
              <span class="mgmt-time-line is-sub mgmt-tabular">
                <span class="mgmt-time-label">使用</span>
                {{ formatInteger(row.usedNum ?? 0) }} / {{ formatInteger(row.receivedNum ?? 0) }}
              </span>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="活动时间" width="176">
          <template #default="{ row }">
            <div v-if="row" class="activity-time mgmt-tabular" v-html="formatActivityTime(row)"></div>
          </template>
        </el-table-column>
        <el-table-column
          v-if="showStatusColumn"
          label="状态"
          width="84"
          align="center"
        >
          <template #default="{ row }">
            <el-tag
              v-if="row"
              size="small"
              effect="light"
              :type="promotionStatusTagType(row.promotionStatus)"
            >
              {{ promotionStatusText(row.promotionStatus) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column
          v-if="showActionColumn"
          label="操作"
          width="174"
          align="right"
          fixed="right"
        >
          <template #default="{ row }">
            <div v-if="row" class="mgmt-row-actions">
              <el-button
                v-if="row.promotionStatus === 'CLOSE' || row.promotionStatus === 'NEW'"
                link
                type="primary"
                class="mgmt-action-link"
                @click="see(row)"
              >
                编辑
              </el-button>
              <el-button
                v-else
                link
                type="primary"
                class="mgmt-action-link"
                @click="see(row, 'onlyView')"
              >
                查看
              </el-button>
              <template v-if="row.promotionStatus === 'START' || row.promotionStatus === 'NEW'">
                <span class="mgmt-op-split" aria-hidden="true">|</span>
                <el-button link type="warning" class="mgmt-action-link" @click="close(row)">
                  关闭
                </el-button>
              </template>
              <span class="mgmt-op-split" aria-hidden="true">|</span>
              <el-button link type="primary" class="mgmt-action-link" @click="receivePage(row.id)">
                领取记录
              </el-button>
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
import ListActionBar from "@/components/list-action-bar.vue";
import { ref, computed, watch, nextTick, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import {
  getPlatformCouponList,
  updatePlatformCouponStatus,
  deletePlatformCoupon,
} from "@/api/promotion";
import { formatPromotionCouponValidityHtml } from "@/utils/promotions";
import { formatInteger, formatMoney } from "@/utils/formatters";
import { Message, Modal } from "@/utils/message";

defineOptions({ name: "coupon" });

const props = defineProps({
  getType: {
    type: String,
    default: "",
  },
  promotionStatus: {
    type: String,
    default: "",
  },
  selectedList: {
    type: Array,
    default: () => [],
  },
  manualConfirm: {
    type: Boolean,
    default: false,
  },
});
const emit = defineEmits(["selected"]);

const route = useRoute();
const router = useRouter();

// 模板 el-form 的 ref（原 ref="searchForm"，与 data 同名会互相覆盖，改名为 searchFormRef）
const searchFormRef = ref(null);
const table = ref(null);

const loading = ref(true);
const searchForm = ref({
  pageNumber: 1,
  pageSize: 20,
  sort: "create_time",
  order: "desc",
  getType: "",
  promotionStatus: "",
  couponName: "",
});
const selectList = ref([]);
const selectCount = ref(0);
const data = ref([]);
const total = ref(0);
const selectDate = ref([]);
const showActionColumn = ref(true);
const showStatusColumn = ref(true);
const isSyncingSelection = ref(false);

const getTypeFilterOptions = computed(() => {
  const all = [
    { label: "免费获取", value: "FREE" },
    { label: "活动获取", value: "ACTIVITY" },
  ];
  if (props.getType) {
    return all.filter((item) => item.value === props.getType);
  }
  return all;
});
const promotionStatusFilterOptions = computed(() => {
  const all = [
    { label: "未开始", value: "NEW" },
    { label: "已开始/上架", value: "START" },
    { label: "已结束/下架", value: "END" },
    { label: "紧急关闭/作废", value: "CLOSE" },
  ];
  if (props.promotionStatus) {
    return all.filter((item) => item.value === props.promotionStatus);
  }
  return all;
});
const isGetTypeFilterLocked = computed(() => !!props.getType);
const isPromotionStatusFilterLocked = computed(() => !!props.promotionStatus);

watch(
  () => route.fullPath,
  (fullPath) => {
    if (fullPath == "/promotions/manager-coupon") {
      init();
    }
  }
);
watch(
  () => props.selectedList,
  (val) => {
    if (isSyncingSelection.value) return;
    if (isSameSelection(val, selectList.value)) return;
    nextTick(() => {
      syncTableSelection(val);
    });
  },
  { deep: true }
);

function formatActivityTime(row) {
  return formatPromotionCouponValidityHtml(row);
}
function promotionStatusText(status) {
  const map = {
    NEW: "未开始",
    START: "已开始",
    END: "已结束",
    CLOSE: "已关闭",
  };
  return map[status] || "未知";
}
function promotionStatusTagType(status) {
  const map = {
    NEW: "info",
    START: "success",
    END: "danger",
    CLOSE: "danger",
  };
  return map[status] || "danger";
}
function scopeTypeText(type) {
  const map = {
    ALL: "全品类",
    PORTION_GOODS_CATEGORY: "商品分类",
    PORTION_SHOP_CATEGORY: "店铺分类",
    PORTION_GOODS: "指定商品",
  };
  return map[type] || "未知";
}
function scopeTypeTagType(type) {
  const map = {
    ALL: "info",
    PORTION_GOODS_CATEGORY: "warning",
    PORTION_SHOP_CATEGORY: "warning",
    PORTION_GOODS: "primary",
  };
  return map[type] || "danger";
}
function getTypeText(type) {
  const map = {
    FREE: "免费获取",
    ACTIVITY: "活动获取",
    INSIDE: "内购",
    IGAME: "游戏人生",
  };
  return map[type] || "未知";
}
function getTypeTagType(type) {
  const map = {
    FREE: "danger",
    ACTIVITY: "warning",
    INSIDE: "success",
    IGAME: "success",
  };
  return map[type] || "info";
}
function couponTypeText(row) {
  if (row.couponType === "DISCOUNT") return "满折优惠券";
  if (row.couponType === "PRICE") return Number(row.consumeThreshold) === 0 ? "立减优惠券" : "满减优惠券";
  return "未知";
}
function isSameSelection(next, current) {
  const a = next || [];
  const b = current || [];
  if (a.length !== b.length) return false;
  const nextIds = a.map((item) => item.id).sort().join(",");
  const currentIds = b.map((item) => item.id).sort().join(",");
  return nextIds === currentIds;
}
function syncTableSelection(selected) {
  const tableEl = table.value;
  if (!tableEl) return;
  const nextList = selected ? [...selected] : [];
  isSyncingSelection.value = true;
  tableEl.clearSelection();
  if (nextList.length) {
    data.value.forEach((row) => {
      if (nextList.some((item) => item.id === row.id)) {
        tableEl.toggleRowSelection(row, true);
      }
    });
  }
  selectList.value = nextList;
  selectCount.value = nextList.length;
  nextTick(() => {
    nextTick(() => {
      isSyncingSelection.value = false;
    });
  });
}
function check() {
  emit("selected", selectList.value);
}
function getSelection() {
  return [...selectList.value];
}
function receivePage(id) {
  if (id) {
    router.push({ name: "coupon-receive", query: { couponId: id } });
  } else {
    router.push({ name: "coupon-receive" });
  }
}
function init() {
  getDataList();
}
function add() {
  router.push({ name: "add-platform-coupon" });
}
function addActivityCoupon() {
  router.push({ name: "add-platform-coupon", query: { getType: "ACTIVITY" } });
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
  searchForm.value.couponName = "";
  searchForm.value.getType = props.getType || "";
  searchForm.value.promotionStatus = props.promotionStatus || "";
  selectDate.value = [];
  searchForm.value.pageNumber = 1;
  getDataList();
}
function clearSelectAll() {
  table.value?.clearSelection();
}
function changeSelect(e) {
  if (isSyncingSelection.value) return;
  selectList.value = e;
  selectCount.value = e.length;
  if (props.getType === "ACTIVITY" && !props.manualConfirm) check();
}
function getDataList() {
  loading.value = true;
  if (selectDate.value && selectDate.value[0] && selectDate.value[1]) {
    searchForm.value.startTime = new Date(selectDate.value[0]).getTime();
    searchForm.value.endTime = new Date(selectDate.value[1]).getTime();
  } else {
    searchForm.value.startTime = null;
    searchForm.value.endTime = null;
  }
  getPlatformCouponList(searchForm.value)
    .then((res) => {
      if (res && res.success && res.result) {
        data.value = res.result.records || [];
        total.value = res.result.total || 0;
        nextTick(() => {
          if (props.selectedList.length) {
            syncTableSelection(props.selectedList);
          }
        });
      }
    })
    .finally(() => {
      loading.value = false;
    });
}
function see(v, only) {
  const data = only ? { onlyView: true, id: v.id } : { id: v.id };
  router.push({ name: "edit-platform-coupon", query: data });
}
function close(v) {
  Modal.confirm({
    title: "确认关闭",
    content: "确认要关闭此优惠券么?",
    loading: true,
    onOk: () => {
      updatePlatformCouponStatus({
        couponIds: v.id,
        effectiveDays: 0,
      })
        .then((res) => {
          Modal.remove();
          if (res.success) {
            Message.success("优惠券已关闭");
            getDataList();
          }
        })
        .catch(() => {
          Modal.remove();
        });
    },
  });
}
function remove(v) {
  Modal.confirm({
    title: "确认删除",
    content: "确认要删除此优惠券么?",
    loading: true,
    onOk: () => {
      deletePlatformCoupon(v.id)
        .then((res) => {
          Modal.remove();
          if (res.success) {
            Message.success("优惠券已删除");
            getDataList();
          }
        })
        .catch(() => {
          Modal.remove();
        });
    },
  });
}
function delAll() {
  if (selectCount.value <= 0) {
    Message.warning("您还未选择要下架的优惠券");
    return;
  }
  Modal.confirm({
    title: "确认下架",
    content: "您确认要下架所选的 " + selectCount.value + " 条数据?",
    loading: true,
    onOk: () => {
      const ids = selectList.value.map((e) => e.id);
      updatePlatformCouponStatus({
        couponIds: ids.toString(),
        promotionStatus: "CLOSE",
      }).then((res) => {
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
  if (props.getType) {
    searchForm.value.getType = props.getType;
    showActionColumn.value = false;
  }
  if (props.promotionStatus) {
    searchForm.value.promotionStatus = props.promotionStatus;
    showStatusColumn.value = false;
  }
  init();
});

// 外部通过 ref 调用（member/benefit/index.vue、coupon-activity/coupon-publish.vue）
defineExpose({ check, getSelection, clearSelectAll });
</script>

<style lang="scss" scoped>
.coupon-picker-summary {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 10px;
}

.coupon-name-text {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.coupon-meta-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.coupon-value-cell {
  align-items: flex-end;
}

.coupon-amount {
  font-weight: 600;
  font-size: 14px;
}

.activity-time {
  font-size: 12px;
  line-height: 1.5;
  color: var(--el-text-color-regular);
  word-break: break-all;
}
</style>

<style lang="scss">
.coupon-filter-popper {
  z-index: 4000 !important;
}
</style>
