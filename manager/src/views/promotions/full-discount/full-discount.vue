<!--
  管理端-满额活动列表页（支持满减活动 FULL_MINUS、满折活动 FULL_RATE、满赠活动 FULL_GIFT、多件优惠 FULL_COUNT_MINUS）
  @author Bulbasaur
  @since 2026-11-09
-->
<template>
  <div class="search full-cut">
    <el-card shadow="never" class="mgmt-filter-card">
      <el-form
        ref="searchFormRef"
        :model="searchForm"
        label-width="72px"
        class="search-form"
        @submit.prevent
        @keyup.enter="handleSearch"
      >
        <el-row :gutter="16">
          <el-col :xs="24" :sm="12" :md="6" :lg="6">
            <el-form-item label="活动名称" prop="promotionName">
              <el-input
                v-model="searchForm.promotionName"
                placeholder="请输入活动名称"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="6" :lg="5">
            <el-form-item label="活动状态" prop="promotionStatus">
              <el-select
                v-model="searchForm.promotionStatus"
                placeholder="全部状态"
                clearable
                style="width: 100%"
              >
                <el-option label="未开始" value="NEW" />
                <el-option label="已开始/上架" value="START" />
                <el-option label="已结束/下架" value="END" />
                <el-option label="紧急关闭/作废" value="CLOSE" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="7" :lg="8">
            <el-form-item label="活动时间">
              <el-date-picker
                v-model="selectDate"
                type="daterange"
                clearable
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="5" :lg="5" class="mgmt-filter-actions">
            <el-button type="primary" class="search-btn" @click="handleSearch">搜索</el-button>
            <el-button @click="handleReset">重置</el-button>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <el-card shadow="never" class="mt_10">
      <div class="table-summary-bar">
        <span class="mgmt-total-count">
          共 <span class="mgmt-total-num">{{ formatInteger(total) }}</span> 个活动
        </span>
      </div>

      <el-table
        ref="tableRef"
        v-loading="loading"
        border
        stripe
        row-key="id"
        empty-text="暂无活动数据"
        :data="data"
        style="width: 100%"
      >
        <el-table-column prop="promotionName" label="活动名称" min-width="150" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row" class="mgmt-cell-primary">{{ row.promotionName || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="storeName" label="店铺名称" width="120" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row && row.storeName">{{ row.storeName }}</span>
            <span v-else class="mgmt-empty-dash">—</span>
          </template>
        </el-table-column>
        <el-table-column label="优惠规则" min-width="210" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row">{{ formatRowRules(row) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="活动时间" width="204">
          <template #default="{ row }">
            <div v-if="row && (row.startTime || row.endTime)" class="mgmt-time-stack">
              <span class="mgmt-time-line mgmt-tabular">
                <span class="mgmt-time-label">起</span>{{ row.startTime || "—" }}
              </span>
              <span class="mgmt-time-line is-sub mgmt-tabular">
                <span class="mgmt-time-label">止</span>{{ row.endTime || "—" }}
              </span>
            </div>
            <span v-else class="mgmt-empty-dash">—</span>
          </template>
        </el-table-column>
        <el-table-column label="活动类型" width="86" align="center">
          <template #default="{ row }">
            <el-tag v-if="row" size="small" effect="plain" :type="activityTagType(row)">
              {{ activityTypeText(row) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="活动状态" width="86" align="center">
          <template #default="{ row }">
            <el-tag v-if="row" size="small" effect="light" :type="promotionStatusTagType(row.promotionStatus)">
              {{ promotionStatusText(row.promotionStatus) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" align="right" width="112" fixed="right">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-row-actions">
              <el-button link type="primary" class="mgmt-action-link" @click="view(row)">查看</el-button>
              <template v-if="row.promotionStatus === 'NEW' || row.promotionStatus === 'START'">
                <span class="mgmt-op-split" aria-hidden="true">|</span>
                <el-button link type="warning" class="mgmt-action-link" @click="openOrClose(row)">关闭</el-button>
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
import { computed, onMounted, reactive, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { getFullDiscountList, updateFullDiscount } from "@/api/promotion.js";
import { formatInteger } from "@/utils/formatters";
import { Message, Modal } from "@/utils/message";

const props = defineProps({
  /**
   * 固定活动子类型（FULL_MINUS-满减，FULL_RATE-满折，FULL_GIFT-满赠，FULL_COUNT_MINUS-满件减钱）
   */
  defaultActivityType: {
    type: String,
    default: "",
  },
});

const route = useRoute();
const router = useRouter();

const currentActivityType = computed(() => {
  if (props.defaultActivityType) {
    return props.defaultActivityType;
  }
  const routePath = String(route.path || "");
  const routeName = String(route.name || "");
  if (routePath.includes("single-reduction") || routeName.includes("single-reduction")) return "SINGLE_REDUCTION";
  if (routePath.includes("full-count-minus") || routeName.includes("full-count-minus")) return "FULL_COUNT_MINUS";
  if (routePath.includes("full-rate") || routeName.includes("full-rate")) {
    return "FULL_RATE";
  }
  if (routePath.includes("full-gift") || routeName.includes("full-gift")) {
    return "FULL_GIFT";
  }
  return "FULL_MINUS";
});

const searchFormRef = ref(null);
const tableRef = ref(null);

const selectDate = ref([]);
const total = ref(0);
const loading = ref(false);
let queryVersion = 0;
const searchForm = reactive({
  pageNumber: 1,
  pageSize: 20,
  sort: "createTime",
  order: "desc",
  promotionName: "",
  promotionStatus: "",
});
const data = ref([]);

watch(currentActivityType, () => {
  searchForm.pageNumber = 1;
  getDataList();
});

function resolveRowType(row) {
  if (row?.activityType) return row.activityType;
  if (row?.fullRateFlag) return "FULL_RATE";
  if (!row?.fullMinusFlag && row?.giftFlag) return "FULL_GIFT";
  return "FULL_MINUS";
}

function activityTypeText(row) {
  const type = resolveRowType(row);
  if (type === "SINGLE_REDUCTION") return "单品立减";
  if (type === "FULL_COUNT_MINUS") return "多件优惠";
  if (type === "FULL_RATE") return "满折";
  if (type === "FULL_GIFT") return "满赠";
  return "满减";
}

function activityTagType(row) {
  const type = resolveRowType(row);
  if (type === "FULL_RATE") return "warning";
  if (type === "FULL_GIFT") return "success";
  return "danger";
}

function formatRowRules(row) {
  if (row?.title) return row.title;
  if (row?.rulesJson) {
    try {
      const rules = JSON.parse(row.rulesJson);
      if (Array.isArray(rules) && rules.length) {
        const type = resolveRowType(row);
        return rules
          .map((r) => {
            if (type === "SINGLE_REDUCTION") return `每件立减${r.fullMinus}元`;
            if (type === "FULL_COUNT_MINUS") return `满${r.fullNum}件减${r.fullMinus}元`;
            if (type === "FULL_RATE") return `满${r.fullMoney}元打${r.fullRate}折`;
            if (type === "FULL_GIFT") {
              const count = Array.isArray(r.giftItems) ? r.giftItems.length : 1;
              return `满${r.fullMoney}元赠${count}种商品`;
            }
            return `满${r.fullMoney}元减${r.fullMinus}元`;
          })
          .join("；");
      }
    } catch (e) {
      // ignore
    }
  }
  if (row?.fullMoney != null) {
    if (row.fullRateFlag) return `满${row.fullMoney}元打${row.fullRate}折`;
    if (row.giftFlag) return `满${row.fullMoney}元享赠品`;
    return `满${row.fullMoney}元减${row.fullMinus}元`;
  }
  return "-";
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
function init() {
  getDataList();
}
function openOrClose(row) {
  if (row.promotionStatus === "NEW" || row.promotionStatus === "START") {
    Modal.confirm({
      title: "提示",
      content: "确认关闭此活动吗？需要一定时间才能生效，请耐心等待",
      loading: true,
      onOk: () => {
        updateFullDiscount(row.id).then((res) => {
          Modal.remove();
          if (res.success) {
            Message.success("关闭成功");
            getDataList();
          }
        });
      },
    });
  }
}
function changePage() {
  getDataList();
}
function changePageSize() {
  searchForm.pageNumber = 1;
  getDataList();
}
function handleSearch() {
  searchForm.pageNumber = 1;
  getDataList();
}
function handleReset() {
  searchForm.promotionName = "";
  searchForm.promotionStatus = "";
  selectDate.value = [];
  searchForm.pageNumber = 1;
  getDataList();
}
function getDataList() {
  const version = ++queryVersion;
  loading.value = true;
  if (selectDate.value && selectDate.value[0] && selectDate.value[1]) {
    searchForm.startTime = selectDate.value[0].getTime();
    searchForm.endTime = selectDate.value[1].getTime();
  } else {
    searchForm.startTime = null;
    searchForm.endTime = null;
  }
  const query = {
    ...searchForm,
    activityType: currentActivityType.value,
  };
  getFullDiscountList(query).then((res) => {
    if (version !== queryVersion) return;
    if (res.success) {
      data.value = res.result.records;
      total.value = res.result.total;
    }
  }).catch(() => {
    if (version === queryVersion) Message.error("活动列表加载失败，请点击搜索重试");
  }).finally(() => {
    if (version === queryVersion) loading.value = false;
  });
}
function view(row) {
  router.push({
    name: "full-discount-detail",
    query: { id: row.id, activityType: resolveRowType(row) },
  });
}

onMounted(() => {
  init();
});
</script>

<style lang="scss" scoped>
.table-summary-bar {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 10px;
}
</style>
