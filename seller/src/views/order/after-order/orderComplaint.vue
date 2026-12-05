<template>
  <div class="search">
    <el-card shadow="never" class="mgmt-filter-card">
      <el-form
        ref="searchFormRef"
        :model="searchForm"
        label-width="76px"
        @submit.prevent="handleSearch"
      >
        <el-row :gutter="16">
          <el-col :xs="24" :sm="12" :md="8" :lg="6">
            <el-form-item label="订单编号" prop="orderSn">
              <el-input
                v-model="searchForm.orderSn"
                placeholder="请输入订单编号"
                clearable
                @keyup.enter="handleSearch"
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="6">
            <el-form-item label="售后编号" prop="afterSaleSn">
              <el-input
                v-model="searchForm.afterSaleSn"
                placeholder="请输入完整售后编号"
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
            <el-form-item label="状态" prop="status">
              <el-select v-model="searchForm.status" placeholder="请选择" clearable>
                <el-option label="新投诉" value="NEW" />
                <el-option label="已撤销" value="CANCEL" />
                <el-option label="待申诉" value="WAIT_APPEAL" />
                <el-option label="对话中" value="COMMUNICATION" />
                <el-option label="等待仲裁" value="WAIT_ARBITRATION" />
                <el-option label="已完成" value="COMPLETE" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :md="24" :lg="24">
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
        empty-text="暂无交易投诉记录"
        style="width: 100%"
      >
        <el-table-column prop="memberName" label="会员名称" width="180" show-overflow-tooltip />
        <el-table-column label="关联售后单" min-width="180" show-overflow-tooltip>
          <template #default="{ row }">
            <span class="mgmt-sn-primary mgmt-tabular">{{ row?.afterSaleSn || "历史订单投诉" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="orderSn" label="订单编号" min-width="180" show-overflow-tooltip>
          <template #default="{ row }">
            <span class="mgmt-num-text is-muted">{{ row?.orderSn || "-" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="商品名称" min-width="200" show-overflow-tooltip>
          <template #default="{ row }">
            <template v-if="row">
              <button
                type="button"
                class="link-text link-btn mr_10"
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
                      src="../../../assets/qrcode.svg"
                      class="hover-pointer"
                      width="20"
                      height="20"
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
            </template>
          </template>
        </el-table-column>
        <el-table-column prop="complainTopic" label="投诉主题" min-width="160" show-overflow-tooltip />
        <el-table-column label="投诉时间" width="180">
          <template #default="{ row }">
            <span class="mgmt-time-text">{{ row?.createTime || "-" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="投诉状态" width="110" align="center">
          <template #default="{ row }">
            <el-tag v-if="row" :type="complainStatusTagType(row.complainStatus)">
              {{ complainStatusText(row.complainStatus) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="100" align="center" fixed="right">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-row-actions">
              <a
                class="link-text mgmt-action-link"
                :href="detailHref(row)"
                @click="handleDetailClick($event, row)"
              >
                {{ row.complainStatus === "COMPLETE" ? "详情" : "处理" }}
              </a>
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
import { onMounted, ref, watch } from "vue";
import { useTable } from "@/utils/useTable";
import { useRoute, useRouter } from "vue-router";
import * as API_Order from "@/api/order";
import ListActionBar from "@lilishop/shared/components/ListActionBar.vue";
import vueQr from "vue-qr";
import { customRouterPush } from "@/utils/filters";

defineOptions({ name: "orderComplaint" });

const route = useRoute();
const router = useRouter();

const { loading, data, total, searchForm, getDataList, resetSearch } = useTable(API_Order.getOrderComplain, {
  pageSize: 20,
  immediate: false,
  form: {
    orderSn: "",
    afterSaleSn: "",
    memberName: "",
    status: "",
    sort: "createTime",
    order: "desc",
  },
});

// searchFormRef：模板 ref 改名避免与 searchForm 数据互相覆盖
const searchFormRef = ref(null);

watch(
  () => route.query,
  () => {
    getDataList();
  }
);

onMounted(() => {
  init();
});

function complainStatusText(v) {
  const map = {
    NEW: "新投诉",
    CANCEL: "已撤销",
    WAIT_APPEAL: "待申诉",
    COMMUNICATION: "对话中",
    WAIT_ARBITRATION: "等待仲裁",
    COMPLETE: "已完成",
  };
  return map[v] || v || "-";
}
function complainStatusTagType(v) {
  const map = {
    NEW: "primary",
    CANCEL: "info",
    WAIT_APPEAL: "warning",
    COMMUNICATION: "warning",
    WAIT_ARBITRATION: "danger",
    COMPLETE: "success",
  };
  return map[v] || "info";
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
function handleReset() {
  resetSearch();
}
/**
 * 解析投诉详情页链接地址，支持新标签页打开与右键复制
 * @param {object} v 投诉行数据
 * @returns {string} 解析后的路由 href
 */
function detailHref(v) {
  return router.resolve({
    name: "order-complaint-detail",
    query: { id: v.id },
  }).href;
}
/**
 * 拦截普通左键点击沿用系统跳转逻辑，保留 Cmd/Ctrl 或中键新标签打开行为
 * @param {MouseEvent} event 点击事件对象
 * @param {object} v 投诉行数据
 */
function handleDetailClick(event, v) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
    return;
  }
  event.preventDefault();
  detail(v);
}
function detail(v) {
  customRouterPush({
    name: "order-complaint-detail",
    query: { id: v.id },
  });
}
</script>

<style scoped>
.link-text {
  color: #409eff;
  cursor: pointer;
  text-decoration: none;
}
.link-text:hover {
  text-decoration: underline;
}
.link-text:focus-visible {
  outline: 2px solid #409eff;
  outline-offset: 2px;
  border-radius: 2px;
}
.link-btn {
  background: transparent;
  border: 0;
  padding: 0;
  font: inherit;
}
.qr-trigger-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 2px;
  border: 0;
  background: transparent;
  cursor: pointer;
  vertical-align: middle;
}
.qr-trigger-btn:focus-visible {
  outline: 2px solid #409eff;
  outline-offset: 2px;
  border-radius: 2px;
}
.mr_10 {
  margin-right: 10px;
}
.hover-pointer {
  cursor: pointer;
  display: block;
}
:deep(.numeric-cell .cell) {
  font-variant-numeric: tabular-nums;
}
</style>
