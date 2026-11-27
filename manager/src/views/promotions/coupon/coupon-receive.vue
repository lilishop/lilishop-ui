<template>
  <div class="search">
    <el-card shadow="never" class="subpage-header-card">
      <div class="subpage-header-row">
        <div class="subpage-header-left">
          <span class="subpage-header-title">优惠券领取记录</span>
          <span v-if="searchForm.couponId" class="subpage-header-id mgmt-tabular">
            优惠券ID: {{ searchForm.couponId }}
          </span>
        </div>
        <el-button @click="back()">返回</el-button>
      </div>
    </el-card>

    <el-card shadow="never" class="mgmt-filter-card mt_10">
      <el-form ref="searchFormRef" :model="searchForm" label-width="84px">
        <el-row :gutter="12">
          <el-col :span="8">
            <el-form-item label="优惠券名称" prop="couponName">
              <el-input
                v-model="searchForm.couponName"
                placeholder="请输入优惠券名称"
                clearable
                @keyup.enter="handleSearch"
              />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="会员名称" prop="memberName">
              <el-input
                v-model="searchForm.memberName"
                placeholder="请输入会员名称"
                clearable
                @keyup.enter="handleSearch"
              />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="获取方式" prop="getType">
              <el-select v-model="searchForm.getType" placeholder="全部方式" clearable>
                <el-option label="免费获取" value="FREE" />
                <el-option label="活动获取" value="ACTIVITY" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="12" class="mt_10">
          <el-col :span="8">
            <el-form-item label="优惠券状态" prop="memberCouponStatus">
              <el-select v-model="searchForm.memberCouponStatus" placeholder="全部状态" clearable>
                <el-option label="已领取" value="NEW" />
                <el-option label="已使用" value="USED" />
                <el-option label="已过期" value="EXPIRE" />
                <el-option label="已作废" value="CLOSED" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="10">
            <el-form-item label="活动时间">
              <el-date-picker
                v-model="selectDate"
                type="daterange"
                clearable
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
          <el-col :span="6" class="mgmt-filter-actions">
            <el-button type="primary" @click="handleSearch">搜索</el-button>
            <el-button @click="handleReset">重置</el-button>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <el-card shadow="never" class="mt_10">
      <div class="receive-table-bar">
        <span class="mgmt-total-count">
          共 <span class="mgmt-total-num">{{ formatInteger(total) }}</span> 条领取记录
        </span>
      </div>

      <el-table
        v-if="refreshTable"
        ref="tableRef"
        v-loading="loading"
        border
        stripe
        row-key="id"
        :data="data"
        empty-text="暂无领取记录"
        style="width: 100%"
        @selection-change="changeSelect"
      >
        <el-table-column prop="memberName" label="会员名称" min-width="130" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row" class="mgmt-cell-primary">{{ row.memberName || "—" }}</span>
          </template>
        </el-table-column>

        <el-table-column label="优惠券信息" min-width="210">
          <template #default="{ row }">
            <div v-if="row" class="coupon-info-cell">
              <div class="mgmt-cell-primary coupon-info-name" :title="row.couponName">
                {{ row.couponName || "—" }}
              </div>
              <div class="coupon-info-tags">
                <el-tag size="small" effect="plain" type="info">
                  {{ row.storeName === "platform" ? "平台" : row.storeName || "—" }}
                </el-tag>
                <el-tag size="small" effect="plain" :type="getTypeTag(row.getType)">
                  {{ getTypeLabel(row.getType) }}
                </el-tag>
                <el-tag size="small" effect="plain" type="info">
                  {{ scopeTypeLabel(row.scopeType) }}
                </el-tag>
              </div>
            </div>
          </template>
        </el-table-column>

        <el-table-column label="面额 / 门槛" width="180" align="right">
          <template #default="{ row }">
            <div v-if="row" class="coupon-amount-cell">
              <div class="mgmt-amount-strong mgmt-tabular">
                <template v-if="row.couponType === 'PRICE'">¥{{ formatMoney(row.price) }}</template>
                <template v-else-if="row.couponType === 'DISCOUNT'">{{ row.discount }} 折</template>
                <template v-else>—</template>
              </div>
              <div class="mgmt-cell-sub mgmt-tabular">
                {{ Number(row.consumeThreshold) > 0 ? `满 ¥${formatMoney(row.consumeThreshold)}` : "无门槛" }}
                · {{ couponTypeLabel(row.couponType) }}
              </div>
            </div>
          </template>
        </el-table-column>

        <el-table-column label="有效时间" width="206">
          <template #default="{ row }">
            <template v-if="row">
              <span
                v-if="row.getType === 'ACTIVITY' && row.rangeDayType === 'DYNAMICTIME'"
                class="mgmt-cell-sub"
              >
                长期有效
              </span>
              <div v-else-if="row.startTime || row.endTime" class="mgmt-time-stack">
                <span class="mgmt-time-line mgmt-tabular">
                  <span class="mgmt-time-label">起</span>{{ row.startTime || "—" }}
                </span>
                <span class="mgmt-time-line is-sub mgmt-tabular">
                  <span class="mgmt-time-label">止</span>{{ row.endTime || "—" }}
                </span>
              </div>
              <span v-else class="mgmt-empty-dash">—</span>
            </template>
          </template>
        </el-table-column>

        <el-table-column label="状态" width="94" align="center">
          <template #default="{ row }">
            <el-tag
              v-if="row"
              size="small"
              effect="light"
              :type="memberStatusTag(row.memberCouponStatus)"
            >
              {{ memberStatusLabel(row.memberCouponStatus) }}
            </el-tag>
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
import { onMounted, reactive, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { getCouponReceiveList } from "@/api/promotion";
import { useAppStore } from "@/stores/app";
import { formatInteger, formatMoney } from "@/utils/formatters";

defineOptions({ name: "coupon-recevie" });

const props = defineProps({
  promotionStatus: {
    type: String,
    default: "",
  },
});
const emit = defineEmits(["selected"]);

const route = useRoute();
const router = useRouter();
const appStore = useAppStore();

const loading = ref(true);
const searchForm = reactive({
  pageNumber: 1,
  pageSize: 20,
  sort: "create_time",
  order: "desc",
  couponName: "",
  memberName: "",
  getType: "",
  memberCouponStatus: "",
  couponId: route.query.couponId,
});
const selectList = ref([]);
const selectCount = ref(0);
const data = ref([]);
const total = ref(0);
const refreshTable = ref(true);
const selectDate = ref([]);

// 历史遗留：原代码读取未定义属性 this.couponId，恒为 falsy，原样保留
let couponId;
// 历史遗留：原代码读取未定义属性 this.getType，恒为 falsy，原样保留
let getType;

const searchFormRef = ref(null);
const tableRef = ref(null);

watch(
  () => route.query,
  (e) => {
    searchForm.couponId = e.couponId;
    if (couponId) {
      getDataList();
    } else {
      searchFormRef.value?.resetFields();
    }
  }
);

function getTypeLabel(type) {
  if (type === "FREE") return "免费获取";
  if (type === "ACTIVITY") return "活动获取";
  if (type === "INSIDE") return "内购";
  return "未知";
}

function getTypeTag(type) {
  if (type === "FREE") return "primary";
  if (type === "ACTIVITY") return "warning";
  if (type === "INSIDE") return "success";
  return "info";
}

function couponTypeLabel(type) {
  if (type === "DISCOUNT") return "打折";
  if (type === "PRICE") return "减免现金";
  return "未知";
}

function scopeTypeLabel(scope) {
  if (scope === "ALL") return "全品类";
  if (scope === "PORTION_GOODS_CATEGORY") return "商品分类";
  if (scope === "PORTION_SHOP_CATEGORY") return "店铺分类";
  if (scope === "PORTION_GOODS") return "指定商品";
  return "未知";
}

function memberStatusLabel(status) {
  if (status === "NEW") return "已领取";
  if (status === "USED") return "已使用";
  if (status === "EXPIRE") return "已过期";
  if (status === "CLOSED") return "已作废";
  return "未知";
}

function memberStatusTag(status) {
  if (status === "NEW") return "primary";
  if (status === "USED") return "success";
  if (status === "EXPIRE") return "warning";
  if (status === "CLOSED") return "info";
  return "danger";
}

function back() {
  appStore.removeTag("coupon-receive");
  router.go(-1);
}

function check() {
  emit("selected", selectList.value);
}

function init() {
  getDataList();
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

/** 重置筛选条件并重新查询（保留当前优惠券 ID 上下文）。 */
function handleReset() {
  searchForm.couponName = "";
  searchForm.memberName = "";
  searchForm.getType = "";
  searchForm.memberCouponStatus = "";
  searchForm.startTime = null;
  searchForm.endTime = null;
  searchForm.pageNumber = 1;
  searchForm.couponId = route.query.couponId;
  selectDate.value = [];
  getDataList();
}

function changeSelect(e) {
  selectList.value = e;
  selectCount.value = e.length;
  if (getType === "ACTIVITY") check();
}

function getDataList() {
  loading.value = true;
  if (selectDate.value && selectDate.value[0] && selectDate.value[1]) {
    searchForm.startTime = selectDate.value[0].getTime();
    searchForm.endTime = selectDate.value[1].getTime();
  } else {
    searchForm.startTime = null;
    searchForm.endTime = null;
  }
  getCouponReceiveList(searchForm)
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

onMounted(() => {
  init();
});
</script>

<style lang="scss" scoped>
.subpage-header-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.subpage-header-left {
  display: flex;
  align-items: center;
  gap: 10px;
}

.subpage-header-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--el-text-color-primary);
}

.subpage-header-id {
  font-size: 12px;
  color: var(--el-text-color-secondary);
}

.receive-table-bar {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  margin-bottom: 12px;
}

.coupon-info-cell {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.coupon-info-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.coupon-info-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.coupon-amount-cell {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
}
</style>
