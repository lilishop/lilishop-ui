<template>
  <div class="search">
    <div class="mb_10">
      <el-button @click="back()">返回</el-button>
    </div>

    <el-card shadow="never" class="mgmt-filter-card">
      <el-form
        ref="searchFormRef"
        :model="searchForm"
        label-width="86px"
        @submit.prevent="handleSearch"
      >
        <el-row :gutter="16">
          <el-col :xs="24" :sm="12" :md="8" :lg="6">
            <el-form-item label="优惠券名称" prop="couponName">
              <el-input
                v-model="searchForm.couponName"
                placeholder="请输入优惠券名称"
                clearable
                @keyup.enter="handleSearch"
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="6">
            <el-form-item label="会员名称" prop="memberName">
              <el-input
                v-model="searchForm.memberName"
                placeholder="请输入会员名称"
                clearable
                @keyup.enter="handleSearch"
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="6">
            <el-form-item label="获取方式" prop="getType">
              <el-select v-model="searchForm.getType" placeholder="请选择" clearable>
                <el-option label="免费获取" value="FREE" />
                <el-option label="活动获取" value="ACTIVITY" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="6">
            <el-form-item label="优惠券状态" prop="memberCouponStatus">
              <el-select v-model="searchForm.memberCouponStatus" placeholder="请选择" clearable>
                <el-option label="已领取" value="NEW" />
                <el-option label="已使用" value="USED" />
                <el-option label="已过期" value="EXPIRE" />
                <el-option label="已作废" value="CLOSED" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="8">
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
          <el-col :xs="24" :sm="12" :md="8" :lg="16">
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
        <template #right>
          <span class="mgmt-total-count">共 <span class="mgmt-total-num">{{ total }}</span> 条记录</span>
        </template>
      </ListActionBar>

      <el-table
        v-if="refreshTable"
        ref="table"
        v-loading="loading"
        border
        stripe
        :data="data"
        empty-text="暂无领取记录"
        style="width: 100%"
        @selection-change="changeSelect"
      >
        <el-table-column prop="memberName" label="会员名称" min-width="130" fixed="left" show-overflow-tooltip />
        <el-table-column prop="couponName" label="优惠券名称" min-width="140" show-overflow-tooltip />
        <el-table-column label="面额/折扣" width="110" align="right">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-num-text">
              <span v-if="row.couponType === 'PRICE'">¥{{ formatMoney(row.price) }}</span>
              <span v-else>{{ row.discount }}折</span>
            </span>
          </template>
        </el-table-column>
        <el-table-column prop="consumeThreshold" label="使用门槛" width="120" align="right">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-num-text is-muted">
              {{ row.consumeThreshold != null ? `¥${formatMoney(row.consumeThreshold)}` : "-" }}
            </span>
          </template>
        </el-table-column>
        <el-table-column label="获取方式" width="110" align="center">
          <template #default="{ row }">
            <template v-if="row">
              <el-tag v-if="row.getType === 'FREE'" type="danger">免费获取</el-tag>
              <el-tag v-else-if="row.getType === 'ACTIVITY'" type="warning">活动获取</el-tag>
              <el-tag v-else-if="row.getType === 'INSIDE'" type="success">内购</el-tag>
              <el-tag v-else type="info">未知</el-tag>
            </template>
          </template>
        </el-table-column>
        <el-table-column label="会员优惠券状态" width="130" align="center">
          <template #default="{ row }">
            <template v-if="row">
              <el-tag v-if="row.memberCouponStatus == 'NEW'" type="primary">已领取</el-tag>
              <el-tag v-else-if="row.memberCouponStatus == 'USED'" type="success">已使用</el-tag>
              <el-tag v-else-if="row.memberCouponStatus == 'EXPIRE'" type="danger">已过期</el-tag>
              <el-tag v-else-if="row.memberCouponStatus == 'CLOSED'" type="info">已作废</el-tag>
              <el-tag v-else type="danger">未知</el-tag>
            </template>
          </template>
        </el-table-column>
        <el-table-column label="优惠券类型" width="115" align="center">
          <template #default="{ row }">
            <template v-if="row">
              <el-tag v-if="row.couponType === 'DISCOUNT'" type="warning">打折</el-tag>
              <el-tag v-else-if="row.couponType === 'PRICE'" type="danger">减免现金</el-tag>
              <el-tag v-else type="info">未知</el-tag>
            </template>
          </template>
        </el-table-column>
        <el-table-column label="品类描述" width="115" align="center">
          <template #default="{ row }">
            <template v-if="row">
              <el-tag v-if="row.scopeType == 'ALL'" type="primary">全品类</el-tag>
              <el-tag v-else-if="row.scopeType == 'PORTION_GOODS_CATEGORY'" type="warning">商品分类</el-tag>
              <el-tag v-else-if="row.scopeType == 'PORTION_SHOP_CATEGORY'" type="danger">店铺分类</el-tag>
              <el-tag v-else-if="row.scopeType == 'PORTION_GOODS'" type="danger">指定商品</el-tag>
              <el-tag v-else type="danger">未知</el-tag>
            </template>
          </template>
        </el-table-column>
        <el-table-column label="有效时间" width="195">
          <template #default="{ row }">
            <template v-if="row">
              <span v-if="row.getType === 'ACTIVITY' && row.rangeDayType === 'DYNAMICTIME'" class="mgmt-time-text">长期有效</span>
              <div v-else-if="row.startTime && row.endTime" class="mgmt-time-stack">
                <span class="mgmt-time-line mgmt-tabular">{{ row.startTime }}</span>
                <span class="mgmt-time-line is-sub mgmt-tabular">{{ row.endTime }}</span>
              </div>
            </template>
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
import { ref, reactive, watch, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import ListActionBar from "@lilishop/shared/components/ListActionBar.vue";
import { formatMoney } from "@lilishop/shared/utils/formatters";
import { getCouponReceiveList } from "@/api/promotion";
import { useAppStore } from "@/stores/app";

defineOptions({ name: "coupon-recevie" });

defineProps({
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
  getType: "",
  couponId: route.query.couponId,
});
const selectList = ref([]);
const selectCount = ref(0);
const data = ref([]);
const total = ref(0);
const refreshTable = ref(true);
const selectDate = ref([]);

const searchFormRef = ref(null);

watch(
  () => route.query,
  (query) => {
    searchForm.couponId = query.couponId;
    if (query.couponId) {
      getDataList();
    } else {
      searchFormRef.value?.resetFields();
    }
  }
);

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
  searchForm.pageSize = 20;
  getDataList();
}

/**
 * 重置领取记录筛选条件并保留路由传入的优惠券 ID
 */
function handleReset() {
  searchForm.couponName = "";
  searchForm.memberName = "";
  searchForm.getType = "";
  searchForm.memberCouponStatus = "";
  selectDate.value = [];
  searchForm.pageNumber = 1;
  getDataList();
}

function changeSelect(e) {
  selectList.value = e;
  selectCount.value = e.length;
  if (searchForm.getType === "ACTIVITY") check();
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
      if (res.success) {
        data.value = res.result.records;
        total.value = res.result.total;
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

<style scoped>
:deep(.numeric-cell .cell) {
  font-variant-numeric: tabular-nums;
}
</style>
