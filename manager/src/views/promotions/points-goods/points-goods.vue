<template>
  <div class="search">
    <el-card shadow="never" class="mall-tab-card">
      <el-tabs v-model="mallTab" class="mall-tabs">
        <el-tab-pane label="积分商品列表" name="goods" />
        <el-tab-pane label="积分商品分类" name="category" />
        <el-tab-pane label="积分兑换券" name="coupons" />
      </el-tabs>
    </el-card>
    <PointsGoodsCategory v-if="mallTab === 'category'" class="mt_10" />
    <PointsCouponManage v-if="mallTab === 'coupons'" class="mt_10" />
    <div v-show="mallTab === 'goods'" class="goods-pane mt_10">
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
            <el-col :xs="24" :sm="12" :md="8" :lg="8">
              <el-form-item label="商品名称">
                <el-input
                  v-model="searchForm.goodsName"
                  placeholder="请输入商品名称"
                  clearable
                />
              </el-form-item>
            </el-col>
            <el-col :xs="24" :sm="12" :md="8" :lg="8">
              <el-form-item label="SKU编码">
                <el-input
                  v-model="searchForm.skuId"
                  placeholder="请输入SKU编码"
                  clearable
                />
              </el-form-item>
            </el-col>
            <el-col :xs="24" :sm="12" :md="8" :lg="8">
              <el-form-item label="状态">
                <el-select
                  v-model="searchForm.promotionStatus"
                  placeholder="全部状态"
                  clearable
                  style="width: 100%"
                >
                  <el-option
                    v-for="item in statusList"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :xs="24" :sm="12" :md="12" :lg="12">
              <el-form-item label="积分区间">
                <div class="points-range-row">
                  <el-input
                    v-model="searchForm.pointsS"
                    inputmode="numeric"
                    aria-label="最低积分"
                    placeholder="最低积分"
                    clearable
                  />
                  <span class="range-sep" aria-hidden="true">至</span>
                  <el-input
                    v-model="searchForm.pointsE"
                    inputmode="numeric"
                    aria-label="最高积分"
                    placeholder="最高积分"
                    clearable
                  />
                </div>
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
        <list-action-bar>
          <el-button type="primary" @click="addPointsGoods">添加积分商品</el-button>
          <template #right>
            <span class="mgmt-total-count" aria-live="polite">
              共 <span class="mgmt-total-num">{{ formatInteger(total) }}</span> 件积分商品
            </span>
          </template>
        </list-action-bar>

        <el-table
          ref="tableRef"
          v-loading="loading"
          border
          stripe
          row-key="id"
          empty-text="暂无积分商品"
          :data="data"
          style="width: 100%"
        >
          <el-table-column label="商品信息" min-width="220">
            <template #default="{ row }">
              <div v-if="row" class="goods-info-cell">
                <div class="goods-thumb-box">
                  <el-image
                    v-if="row.thumbnail"
                    :src="row.thumbnail"
                    lazy
                    alt=""
                    fit="cover"
                    preview-teleported
                    :preview-src-list="[row.thumbnail]"
                    class="goods-thumbnail"
                  >
                    <template #error>
                      <div class="thumb-slot">无图</div>
                    </template>
                  </el-image>
                  <div v-else class="thumb-slot">无图</div>
                </div>
                <div class="goods-meta">
                  <button type="button" class="goods-name-link" @click="linkTo(row.goodsId, row.skuId)">{{ row.goodsName || "—" }}</button>
                  <div class="goods-sub-row">
                    <span class="mgmt-cell-secondary mgmt-tabular" :title="`SPU：${row.goodsId || ''}`">
                      SPU：{{ row.goodsId || "—" }}
                    </span>
                    <el-tag
                      v-if="row.pointsGoodsCategoryName"
                      size="small"
                      effect="plain"
                      type="info"
                    >
                      {{ row.pointsGoodsCategoryName }}
                    </el-tag>
                  </div>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="积分 / 价格" width="144" align="right">
            <template #default="{ row }">
              <div v-if="row" class="mgmt-cell-stack price-points-cell">
                <span class="points-val mgmt-tabular" :style="{ color: $mainColor }">
                  {{ formatInteger(row.points ?? 0) }} 积分
                </span>
                <span class="mgmt-cell-secondary mgmt-tabular">
                  市 ¥{{ formatMoney(row.originalPrice) }} / 结 ¥{{ formatMoney(row.settlementPrice) }}
                </span>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="剩余库存" width="84" align="right">
            <template #default="{ row }">
              <span v-if="row" class="mgmt-num-text">{{ formatInteger(row.activeStock ?? 0) }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="storeName" label="所属店铺" width="112" show-overflow-tooltip>
            <template #default="{ row }">
              <span v-if="row && row.storeName">{{ row.storeName }}</span>
              <span v-else class="mgmt-empty-dash">—</span>
            </template>
          </el-table-column>
          <el-table-column label="活动时间" width="194">
            <template #default="{ row }">
              <div v-if="row" class="mgmt-time-stack">
                <span class="mgmt-time-line mgmt-tabular">
                  <span class="mgmt-time-label">起</span>{{ row.startTime || "—" }}
                </span>
                <span class="mgmt-time-line is-sub mgmt-tabular">
                  <span class="mgmt-time-label">止</span>{{ row.endTime || "—" }}
                </span>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="状态" width="80" align="center">
            <template #default="{ row }">
              <el-tag v-if="row" size="small" effect="light" :type="promotionStatusTagType(row.promotionStatus)">
                {{ promotionStatusText(row.promotionStatus) }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="106" align="right" fixed="right">
            <template #default="{ row }">
              <div v-if="row" class="mgmt-row-actions">
                <el-button
                  v-if="row.promotionStatus === 'CLOSE' || row.promotionStatus === 'NEW'"
                  link
                  type="primary"
                  class="mgmt-action-link"
                  @click="edit(row.id)"
                >
                  编辑
                </el-button>
                <span
                  v-if="row.promotionStatus === 'NEW'"
                  class="mgmt-op-split"
                  aria-hidden="true"
                >|</span>
                <el-button
                  v-if="row.promotionStatus === 'START' || row.promotionStatus === 'NEW'"
                  link
                  type="warning"
                  class="mgmt-action-link"
                  @click="statusChanged(row.id, 'CLOSE')"
                >
                  关闭
                </el-button>
                <span
                  v-if="row.promotionStatus === 'END'"
                  class="mgmt-empty-dash"
                >—</span>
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
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import ListActionBar from "@/components/list-action-bar.vue";
import PointsGoodsCategory from '../points-goods-category/points-goods-category.vue';
import PointsCouponManage from './PointsCouponManage.vue';
const mallTab = ref('goods');
import { useTable } from "@/utils/useTable";
import { useRouter } from "vue-router";
import {
  getPointsGoodsList,
  editPointsGoodsStatus,
  deletePointsGoodsStatus,
} from "@/api/promotion";
import { formatInteger, formatMoney } from "@/utils/formatters";
import { Message, Modal } from "@/utils/message";

defineOptions({ name: "pointsGoods" });

const router = useRouter();

// 模板 ref，与 data 字段同名会互相覆盖，改为 searchFormRef / tableRef
const searchFormRef = ref(null);
const tableRef = ref(null);

const { loading, data, total, searchForm, getDataList } = useTable(
  getPointsGoodsList,
  {
    pageSize: 20,
    immediate: false,
    form: { sort: "createTime", order: "desc" },
  }
);
const statusList = ref([
  { label: "未开始", value: "NEW" },
  { label: "已开始", value: "START" },
  { label: "已结束", value: "END" },
  { label: "已关闭", value: "CLOSE" },
]);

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
function addPointsGoods() {
  router.push({ name: "add-points-goods" });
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
  if (searchForm.pointsS || searchForm.pointsE) {
    searchForm.points =
      (searchForm.pointsS || "") + "_" + (searchForm.pointsE || "");
  } else {
    searchForm.points = "";
  }
  getDataList();
}
function handleReset() {
  searchForm.goodsName = "";
  searchForm.skuId = "";
  searchForm.promotionStatus = "";
  searchForm.pointsS = "";
  searchForm.pointsE = "";
  searchForm.points = "";
  searchForm.pageNumber = 1;
  getDataList();
}
function edit(id) {
  router.push({ name: "edit-points-goods", query: { id } });
}
function statusChanged(id, status, startTime, endTime) {
  let text = "";
  let params = {};
  if (status == "START") {
    text = "开启";
    params = { startTime, endTime };
  } else if (status == "CLOSE") {
    text = "关闭";
  }
  Modal.confirm({
    title: "确认" + text,
    content: "您确认要" + text + "此积分商品?",
    loading: true,
    onOk: () => {
      editPointsGoodsStatus(id, params).then((res) => {
        Modal.remove();
        if (res.success) {
          Message.success(text + "成功");
          getDataList();
        }
      });
    },
  });
}
function close(id) {
  Modal.confirm({
    title: "确认删除",
    content: "您确认要删除此积分商品?",
    loading: true,
    onOk: () => {
      deletePointsGoodsStatus(id).then((res) => {
        Modal.remove();
        if (res.success) {
          Message.success("操作成功");
          getDataList();
        }
      });
    },
  });
}
</script>

<style lang="scss" scoped>
.mall-tab-card :deep(.el-card__body) {
  padding-top: 8px;
  padding-bottom: 0;
}
.mall-tabs :deep(.el-tabs__header) {
  margin-bottom: 0;
}
.points-range-row {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
}
.range-sep {
  color: var(--el-text-color-secondary);
  flex-shrink: 0;
}
.goods-info-cell {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 2px 0;
}
.goods-thumb-box {
  width: 48px;
  height: 48px;
  min-width: 48px;
  border-radius: 4px;
  overflow: hidden;
  border: 1px solid var(--el-border-color-lighter);
  background-color: var(--el-fill-color-light);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.goods-thumbnail {
  width: 48px;
  height: 48px;
  display: block;
}
.thumb-slot {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  color: var(--el-text-color-secondary);
  background-color: var(--el-fill-color-light);
}
.goods-meta {
  min-width: 0;
  flex: 1;
}
.goods-name-link {
  display: block;
  padding: 0;
  border: 0;
  background: transparent;
  font-family: inherit;
  font-size: inherit;
  text-align: left;
  color: var(--el-color-primary);
  cursor: pointer;
  white-space: normal;
  overflow-wrap: anywhere;
  line-height: 1.45;
  font-weight: 500;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }

  &:focus-visible {
    outline: 2px solid var(--el-color-primary);
    outline-offset: 2px;
    border-radius: 2px;
  }
}
.goods-sub-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 3px;
}
.price-points-cell {
  align-items: flex-end;
}
.points-val {
  font-weight: 600;
  font-size: 13px;
}
</style>
