<template>
  <div class="search">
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
            <el-form-item label="商品名称" prop="goodsName">
              <el-input
                v-model="searchForm.goodsName"
                placeholder="请输入商品名称"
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
      <list-action-bar>
        <el-button type="primary" @click="add">添加砍价</el-button>
        <template #right>
          <span class="mgmt-total-count" aria-live="polite">
            共 <span class="mgmt-total-num">{{ formatInteger(total) }}</span> 件砍价商品
          </span>
        </template>
      </list-action-bar>

      <el-table
        ref="tableRef"
        v-loading="loading"
        border
        stripe
        row-key="id"
        empty-text="暂无砍价活动"
        :data="data"
        style="width: 100%"
        @sort-change="changeSort"
      >
        <el-table-column label="商品信息" min-width="230">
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
                <div class="mgmt-cell-secondary mgmt-tabular goods-spu" :title="`SPU：${row.goodsId || ''}`">
                  SPU：{{ row.goodsId || "—" }}
                </div>
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="活动库存" width="88" align="right">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-num-text">{{ formatInteger(row.stock ?? 0) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="单次砍价区间" width="132" align="right">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-tabular">
              ¥{{ formatMoney(row.lowestPrice) }} ~ ¥{{ formatMoney(row.highestPrice) }}
            </span>
          </template>
        </el-table-column>
        <el-table-column label="结算价格" width="102" align="right">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-tabular settlement-price" :style="{ color: $mainColor }">
              ¥{{ formatMoney(row.settlementPrice) }}
            </span>
          </template>
        </el-table-column>
        <el-table-column label="活动时间" width="196">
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
        <el-table-column label="状态" width="84" align="center">
          <template #default="{ row }">
            <el-tag v-if="row" size="small" effect="light" :type="promotionStatusTagType(row.promotionStatus)">
              {{ promotionStatusText(row.promotionStatus) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="84" align="right" fixed="right">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-row-actions">
              <el-button
                v-if="row.promotionStatus === 'CLOSE' || row.promotionStatus === 'NEW'"
                link
                type="primary"
                class="mgmt-action-link"
                @click="edit(row)"
              >
                编辑
              </el-button>
              <el-button
                v-else
                link
                type="primary"
                class="mgmt-action-link"
                @click="edit(row, 'onlyView')"
              >
                查看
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
import { onMounted, reactive, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import ListActionBar from "@/components/list-action-bar.vue";
import { getKanJiaGoodsList, delKanJiaGoods } from "@/api/promotion";
import { formatInteger, formatMoney } from "@/utils/formatters";
import { Message, Modal } from "@/utils/message";

defineOptions({ name: "kanjia-activity-goods" });

const emit = defineEmits(["selected"]);

const route = useRoute();
const router = useRouter();

const searchFormRef = ref(null);
const tableRef = ref(null);

const selectDate = ref([]);
const loading = ref(true);
const searchForm = reactive({
  pageNumber: 1,
  pageSize: 20,
  sort: "createTime",
  order: "desc",
  goodsName: "",
  promotionStatus: "",
});
const data = ref([]);
const total = ref(0);
const selectList = ref([]);
const selectCoupon = ref([]);

watch(
  () => route.fullPath,
  (to) => {
    // 历史遗留：该路径与本页（砍价商品）路由不符，原样保留
    if (to == "/promotions/manager-coupon") {
      init();
    }
  }
);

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
function check() {
  emit("selected", selectCoupon.value);
}
function init() {
  getDataList();
}
function add() {
  router.push({ name: "add-kanJia-activity-goods" });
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
function handleReset() {
  searchForm.goodsName = "";
  searchForm.promotionStatus = "";
  selectDate.value = [];
  searchForm.pageNumber = 1;
  getDataList();
}
function changeSort({ prop, order }) {
  if (!order) {
    searchForm.sort = "createTime";
    searchForm.order = "desc";
  } else {
    searchForm.sort = prop;
    searchForm.order = order === "ascending" ? "asc" : "desc";
  }
  getDataList();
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
  getKanJiaGoodsList(searchForm)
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
function edit(v, type) {
  const params = { id: v.id };
  if (type) params.onlyView = true;
  router.push({
    name: "edit-kanJia-activity-goods",
    query: params,
  });
}
function delAll(row) {
  Modal.confirm({
    title: "确认删除",
    content: "确认需要删除此砍价商品",
    loading: true,
    onOk: () => {
      delKanJiaGoods(row.id).then((res) => {
        Modal.remove();
        if (res.success) {
          Message.success("删除成功");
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

.goods-spu {
  margin-top: 3px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.settlement-price {
  font-weight: 600;
}
</style>
