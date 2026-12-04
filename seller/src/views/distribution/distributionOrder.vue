<template>
  <div class="distribution-order">
    <el-card>
      <el-form
        ref="searchFormRef"
        :model="searchForm"
        inline
        label-width="70px"
        class="search-form"
        @keyup.enter="handleSearch"
      >
        <el-form-item label="订单编号" prop="orderSn">
          <el-input
            v-model="searchForm.orderSn"
            placeholder="请输入订单编号"
            clearable
            style="width: 240px"
          />
        </el-form-item>
        <el-form-item label="分销员" prop="distributionName">
          <el-input
            v-model="searchForm.distributionName"
            placeholder="请输入分销员名称"
            clearable
            style="width: 240px"
          />
        </el-form-item>
        <el-form-item label="订单时间">
          <el-date-picker
            v-model="timeRange"
            type="daterange"
            value-format="YYYY-MM-DD"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            placeholder="选择时间"
            style="width: 240px"
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" class="search-btn" @click="handleSearch">搜索</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-card>
      <el-tabs v-model="activeStatus" class="status-tabs" @tab-change="handleStatusChange">
        <el-tab-pane label="全部" name="" />
        <el-tab-pane label="未完成" name="NO_COMPLETED" />
        <el-tab-pane label="完成" name="COMPLETE" />
        <el-tab-pane label="退款" name="REFUND" />
      </el-tabs>
      <el-table
        ref="table"
        v-loading="loading"
        border
        :data="data"
        class="mt_10"
        style="width: 100%"
      >
        <el-table-column
          prop="orderSn"
          label="订单编号"
          min-width="180"
          fixed="left"
          show-overflow-tooltip
          class-name="numeric-cell"
        />
        <el-table-column label="商品信息" min-width="200">
          <template #default="{ row }">
            <div v-if="row" class="goods-msg">
              <img
                :src="row.image"
                width="48"
                height="48"
                loading="lazy"
                decoding="async"
                class="goods-thumb"
                alt=""
              />
              <div class="goods-detail">
                <div class="goods-name-line">
                  <button
                    type="button"
                    class="link-text link-btn goods-name-btn"
                    @click="linkTo(row.goodsId, row.skuId)"
                  >
                    {{ row.goodsName }}
                  </button>
                  <el-popover trigger="hover" title="扫码在手机中查看" placement="top" width="180">
                    <template #reference>
                      <button
                        type="button"
                        class="qr-trigger-btn"
                        aria-label="扫码在手机中查看商品"
                      >
                        <img
                          src="../../assets/qrcode.svg"
                          class="hover-pointer qrcode-icon"
                          width="16"
                          height="16"
                          alt=""
                        />
                      </button>
                    </template>
                    <vue-qr
                      :text="wapLinkTo(row.goodsId, row.skuId)"
                      :margin="0"
                      color-dark="#000"
                      color-light="#fff"
                      :size="150"
                    />
                  </el-popover>
                </div>
                <div class="goods-num">数量：x{{ row.num }}</div>
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="distributionName" label="分销员" min-width="100" show-overflow-tooltip />
        <el-table-column label="状态" min-width="90">
          <template #default="{ row }">
            <el-tag v-if="row" :type="filterStatusTagType(row.distributionOrderStatus)">
              {{ filterStatus(row.distributionOrderStatus) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="佣金金额" min-width="100" class-name="numeric-cell">
          <template #default="{ row }">
            <span v-if="row" :style="{ color: $mainColor }">
              {{ $filters.unitPrice(row.directCommission ?? row.rebate, "￥") }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" min-width="160" fixed="right" class-name="numeric-cell" />
      </el-table>

      <div class="mt_10" style="display: flex; justify-content: flex-end">
        <el-pagination
          v-model:current-page="searchForm.pageNumber"
          v-model:page-size="searchForm.pageSize"
          :page-sizes="[20, 50, 100]"
          :total="total"
          layout="total, sizes, prev, pager, next, jumper"
          size="small"
          @current-change="getDataList"
          @size-change="() => { searchForm.pageNumber = 1; getDataList(); }"
        />
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, watch } from "vue";
import { useTable } from "@/utils/useTable";
import { useRoute } from "vue-router";
import { getDistributionOrder } from "@/api/distribution";
import vueQr from "vue-qr";
import * as filters from "@/utils/filters";

defineOptions({ name: "distributionOrder" });

const route = useRoute();

const timeRange = ref([]);
const activeStatus = ref("");
const distributionId = ref(route.query.id);
const { loading, data, total, searchForm, getDataList, handleSearch, resetSearch } = useTable(
  getDistributionOrder,
  {
    pageSize: 20,
    sort: "create_time",
    order: "desc",
    form: { orderSn: "", distributionName: "", distributionOrderStatus: "" },
    beforeRequest: (p) => {
      const params = { ...p };
      if (distributionId.value) {
        params.distributionId = distributionId.value;
      }
      if (timeRange.value && timeRange.value[0] && timeRange.value[1]) {
        const startTime = new Date(timeRange.value[0]).getTime();
        const endTime = new Date(timeRange.value[1]).getTime();
        params.startTime = filters.unixToDate(startTime / 1000);
        params.endTime = filters.unixToDate(endTime / 1000);
      }
      return params;
    },
  }
);
function handleReset() {
  timeRange.value = [];
  resetSearch();
}

function handleStatusChange(status) {
  searchForm.distributionOrderStatus = status;
  handleSearch();
}

// searchFormRef：模板 ref 改名避免与响应式变量 searchForm 互相覆盖
const searchFormRef = ref(null);
const table = ref(null);

watch(
  () => route.query,
  (e) => {
    distributionId.value = e.id ? e.id : undefined;
    getDataList();
  }
);







function filterStatus(status) {
  const arr = [
    { status: "NO_COMPLETED", title: "未完成" },
    { status: "COMPLETE", title: "完成" },
    { status: "REFUND", title: "退款" },
  ];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i].status === status) {
      return arr[i].title;
    }
  }
  return "未完成";
}

function filterStatusTagType(status) {
  const arr = [
    { status: "NO_COMPLETED", type: "warning" },
    { status: "COMPLETE", type: "success" },
    { status: "REFUND", type: "danger" },
  ];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i].status === status) {
      return arr[i].type;
    }
  }
  return "warning";
}
</script>

<style lang="scss" scoped>
.distribution-order {
  .el-card + .el-card {
    margin-top: 16px;
  }

  :deep(.numeric-cell .cell) {
    font-variant-numeric: tabular-nums;
  }
}

.goods-msg {
  display: flex;
  align-items: center;

  .goods-thumb {
    width: 48px;
    height: 48px;
    object-fit: cover;
    border-radius: 4px;
    flex-shrink: 0;
  }

  .goods-detail {
    margin-left: 10px;
    min-width: 0;
  }

  .goods-name-line {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .goods-name-btn {
    text-align: left;
  }

  .qr-trigger-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 2px;
    border: 0;
    background: transparent;
    cursor: pointer;
    flex-shrink: 0;

    &:focus-visible {
      outline: 2px solid #409eff;
      outline-offset: 2px;
      border-radius: 2px;
    }
  }

  .qrcode-icon {
    flex-shrink: 0;
    display: block;
  }

  .goods-num {
    color: #606266;
    font-size: 12px;
    margin-top: 2px;
    font-variant-numeric: tabular-nums;
  }
}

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

.hover-pointer {
  cursor: pointer;
}

.mt_10 {
  margin-top: 10px;
}
</style>
