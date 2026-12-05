<template>
  <div class="search seckill">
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
        empty-text="暂无秒杀活动"
        style="width: 100%"
      >
        <el-table-column
          prop="promotionName"
          label="活动名称"
          min-width="160"
          show-overflow-tooltip
        />
        <el-table-column prop="startTime" label="开始时间" width="175">
          <template #default="{ row }">
            <span class="mgmt-time-text">{{ row?.startTime || "-" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="applyEndTime" label="申请截止时间" width="175">
          <template #default="{ row }">
            <span class="mgmt-time-text">{{ row?.applyEndTime || "-" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="活动状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag v-if="row" :type="promotionStatusTagType(row.promotionStatus)">
              {{ promotionStatusText(row.promotionStatus) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column
          prop="seckillRule"
          label="申请规则"
          min-width="160"
          show-overflow-tooltip
        />
        <el-table-column label="操作" width="100" align="center" fixed="right">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-row-actions">
              <router-link
                v-if="row.promotionStatus === 'NEW'"
                class="link-text mgmt-action-link"
                :to="manageRoute(row)"
              >
                管理
              </router-link>
              <router-link v-else class="link-text mgmt-action-link" :to="viewRoute(row)">查看</router-link>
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
import { onMounted, reactive, ref } from "vue";
import ListActionBar from "@lilishop/shared/components/ListActionBar.vue";
import { seckillList } from "@/api/promotion";

defineOptions({ name: "seckill" });

const selectDate = ref([]);
const loading = ref(true);
const searchForm = reactive({
  pageNumber: 1,
  pageSize: 20,
  sort: "createTime",
  order: "desc",
});
const data = ref([]);
const total = ref(0);

// searchFormRef：模板 ref 改名避免与顶层变量互相覆盖
const searchFormRef = ref(null);

onMounted(() => {
  init();
});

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
  searchForm.pageSize = 20;
  getDataList();
}

/**
 * 重置秒杀活动筛选条件
 */
function handleReset() {
  searchForm.promotionName = "";
  searchForm.promotionStatus = "";
  selectDate.value = [];
  searchForm.pageNumber = 1;
  getDataList();
}

/**
 * 生成秒杀活动只读查看页路由位置
 * @param {object} v 秒杀活动行数据
 * @returns {object} 路由定位对象
 */
function viewRoute(v) {
  return { name: "seckill-goods", query: { id: v.id, mode: "view" } };
}

/**
 * 生成秒杀商品管理页路由位置
 * @param {object} v 秒杀活动行数据
 * @returns {object} 路由定位对象
 */
function manageRoute(v) {
  return { name: "seckill-goods", query: { id: v.id } };
}

function getDataList() {
  loading.value = true;
  if (selectDate.value && selectDate.value[0] && selectDate.value[1]) {
    searchForm.startTime = new Date(selectDate.value[0]).getTime();
    searchForm.endTime = new Date(selectDate.value[1]).getTime();
  } else {
    searchForm.startTime = null;
    searchForm.endTime = null;
  }
  seckillList(searchForm)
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
</script>

<style lang="scss" scoped>
.link-text {
  color: #409eff;
  cursor: pointer;
  text-decoration: none;
  margin-right: 5px;

  &:hover {
    text-decoration: underline;
  }

  &:focus-visible {
    outline: 2px solid #409eff;
    outline-offset: 2px;
    border-radius: 2px;
  }
}
:deep(.numeric-cell .cell) {
  font-variant-numeric: tabular-nums;
}
.op-split {
  margin: 0 8px;
  color: #dcdee2;
}
.mt_10 {
  margin-top: 10px;
}
</style>
