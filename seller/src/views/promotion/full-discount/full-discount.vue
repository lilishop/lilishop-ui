<!--
  满额活动列表页（支持满减活动 FULL_MINUS、满折活动 FULL_RATE、满赠活动 FULL_GIFT、多件优惠 FULL_COUNT_MINUS）
  @author Bulbasaur
  @since 2026-11-09
-->
<template>
  <div class="search full-cut">
    <el-card shadow="never" class="mgmt-filter-card">
      <el-form
        ref="searchFormRef"
        :model="searchForm"
        label-width="76px"
        @submit.prevent="handleSearch"
      >
        <el-row :gutter="16">
          <el-col :xs="24" :sm="12" :md="8" :lg="6">
            <el-form-item label="活动名称" prop="promotionName">
              <el-input
                v-model="searchForm.promotionName"
                placeholder="请输入活动名称"
                clearable
                @keyup.enter="handleSearch"
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="6">
            <el-form-item label="活动状态" prop="promotionStatus">
              <el-select v-model="searchForm.promotionStatus" placeholder="请选择" clearable>
                <el-option label="未开始" value="NEW" />
                <el-option label="已开始/上架" value="START" />
                <el-option label="已结束/下架" value="END" />
                <el-option label="紧急关闭/作废" value="CLOSE" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="6">
            <el-form-item label="活动时间">
              <el-date-picker
                v-model="selectDate"
                type="daterange"
                clearable
                start-placeholder="开始日期"
                end-placeholder="结束日期"
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="24" :lg="6">
            <el-form-item class="form-actions">
              <el-button type="primary" class="search-btn" @click="handleSearch">搜索</el-button>
              <el-button @click="handleReset">重置</el-button>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <el-card shadow="never" class="mt_10">
      <ListActionBar>
        <el-button type="primary" @click="add">{{ addBtnText }}</el-button>
        <template #right>
          <span class="mgmt-total-count">共 <span class="mgmt-total-num">{{ total }}</span> 条记录</span>
        </template>
      </ListActionBar>

      <el-table
        ref="table"
        v-loading="loading"
        border
        stripe
        :data="data"
        empty-text="暂无活动数据"
        style="width: 100%"
      >
        <el-table-column prop="promotionName" label="活动名称" min-width="160" show-overflow-tooltip />
        <el-table-column label="优惠规则" min-width="240" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row" class="mgmt-num-text is-muted">{{ formatRowRules(row) }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="startTime" label="开始时间" width="175">
          <template #default="{ row }">
            <span class="mgmt-time-text">{{ row?.startTime || "-" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="endTime" label="结束时间" width="175">
          <template #default="{ row }">
            <span class="mgmt-time-text">{{ row?.endTime || "-" }}</span>
          </template>
        </el-table-column>
        <el-table-column v-if="currentActivityType !== 'SINGLE_REDUCTION'" label="适用范围" width="100" align="center">
          <template #default="{ row }">
            <span v-if="row">{{ row.scopeType === "ALL" ? "全品类" : "指定商品" }}</span>
          </template>
        </el-table-column>
        <el-table-column v-if="currentActivityType !== 'SINGLE_REDUCTION'" label="活动类型" width="95" align="center">
          <template #default="{ row }">
            <el-tag v-if="row" size="small" effect="plain" :type="activityTagType(row)">
              {{ activityTypeText(row) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="活动状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag v-if="row" :type="promotionStatusTagType(row.promotionStatus)">
              {{ promotionStatusText(row.promotionStatus) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" align="center" width="150" fixed="right">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-row-actions">
              <router-link class="link-text mgmt-action-link" :to="detailRoute(row)">
                {{ row.promotionStatus === "NEW" ? "编辑" : "查看" }}
              </router-link>
              <template v-if="row.promotionStatus === 'NEW' || row.promotionStatus === 'START'">
                <span class="mgmt-op-split" aria-hidden="true">|</span>
                <button type="button" class="link-text link-btn mgmt-action-link" @click="openOrClose(row)">
                  关闭
                </button>
              </template>
              <template v-if="row.promotionStatus === 'CLOSE' || row.promotionStatus === 'END'">
                <span class="mgmt-op-split" aria-hidden="true">|</span>
                <router-link class="link-text mgmt-action-link" :to="copyRoute(row)">复制</router-link>
              </template>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <div class="mt_10 mgmt-pagination-wrap">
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
import ListActionBar from "@lilishop/shared/components/ListActionBar.vue";
import { getFullDiscountList, updateFullDiscount } from "@/api/promotion.js";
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

const addBtnText = computed(() => {
  if (currentActivityType.value === "SINGLE_REDUCTION") return "新增单品立减";
  if (currentActivityType.value === "FULL_COUNT_MINUS") return "新增多件优惠";
  if (currentActivityType.value === "FULL_RATE") return "新增满折活动";
  if (currentActivityType.value === "FULL_GIFT") return "新增满赠活动";
  return "新增满减活动";
});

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
const searchFormRef = ref(null);

watch(currentActivityType, () => {
  searchForm.pageNumber = 1;
  getDataList();
});

onMounted(() => {
  init();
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
  searchForm.pageSize = 20;
  getDataList();
}

/**
 * 重置满额活动筛选条件并重新拉取当前活动子类型列表
 */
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

function add() {
  router.push({
    name: "full-discount-detail",
    query: { activityType: currentActivityType.value },
  });
}

/**
 * 生成满额活动编辑或查看详情的路由位置
 * @param {object} row 活动行数据
 * @returns {object} 路由定位对象
 */
function detailRoute(row) {
  return {
    name: "full-discount-detail",
    query: { id: row.id, activityType: resolveRowType(row) },
  };
}

/**
 * 生成复制满额活动的路由位置
 * @param {object} row 活动行数据
 * @returns {object} 路由定位对象
 */
function copyRoute(row) {
  return {
    name: "full-discount-detail",
    query: { copyId: row.id, activityType: resolveRowType(row) },
  };
}
</script>

<style lang="scss" scoped>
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

.op-split {
  margin: 0 8px;
  color: #dcdfe6;
}

.numeric-value,
:deep(.numeric-cell .cell) {
  font-variant-numeric: tabular-nums;
}

.mt_10 {
  margin-top: 10px;
}

.operation {
  margin-bottom: 10px;
}

.padding-row {
  padding: 0 0 10px;
}
</style>
