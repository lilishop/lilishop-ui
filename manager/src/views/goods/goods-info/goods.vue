<template>
  <div class="search">
    <el-card shadow="never" class="mgmt-filter-card">
      <el-form
        ref="searchFormRef"
        :model="searchForm"
        label-width="70px"
        class="search-form"
        @submit.prevent="handleSearch"
        @keyup.enter="handleSearch"
      >
        <el-row :gutter="16">
          <el-col :xs="24" :sm="12" :md="8" :lg="8">
            <el-form-item label="商品名称" prop="goodsName">
              <el-input
                v-model="searchForm.goodsName"
                name="goods-search-name"
                autocomplete="off"
                placeholder="请输入商品名称"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="8">
            <el-form-item label="SPU编码" prop="id">
              <el-input
                v-model="searchForm.id"
                name="goods-search-spu"
                autocomplete="off"
                :spellcheck="false"
                placeholder="请输入SPU编码"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="8">
            <el-form-item label="店铺名称" prop="storeName">
              <el-input
                v-model="searchForm.storeName"
                name="goods-search-store"
                autocomplete="off"
                placeholder="请输入店铺名称"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="8">
            <el-form-item label="商品类型" prop="goodsType">
              <el-select
                v-model="searchForm.goodsType"
                placeholder="请选择商品类型"
                clearable
                style="width: 100%"
              >
                <el-option label="实物商品" value="PHYSICAL_GOODS" />
                <el-option label="虚拟商品" value="VIRTUAL_GOODS" />
                <!-- E_COUPON：卡密商品；平台无卡池管理权限（S-04） -->
                <el-option label="电子卡券" value="E_COUPON" />
                <el-option label="预约商品" value="APPOINTMENT_GOODS" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="8">
            <el-form-item label="商品分组" prop="groupId">
              <el-select
                v-model="searchForm.groupId"
                placeholder="请选择商品分组"
                clearable
                filterable
                style="width: 100%"
              >
                <el-option
                  v-for="item in goodsGroupList"
                  :key="item.id"
                  :label="item.groupName"
                  :value="item.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="8" class="mgmt-filter-actions">
            <el-button type="primary" :loading="loading" @click="handleSearch">搜索</el-button>
            <el-button @click="handleReset">重置</el-button>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <el-card shadow="never" class="mt_10">
      <slot v-if="scheduledOnly" name="scheduled-controls" />
      <div v-if="!scheduledOnly" class="goods-tab">
        <el-tabs v-model="currentStatus" @tab-click="onStatusTabClick">
          <el-tab-pane
            v-for="item in goodsStatusWithCount"
            :key="item.value"
            :label="item.title"
            :name="item.value"
          />
        </el-tabs>
      </div>

      <list-action-bar v-if="!readOnly">
        <el-button
          type="primary"
          plain
          :disabled="selectedRows.length === 0"
          @click="openSetGoodsGroup"
        >
          批量设置分组
        </el-button>
        <el-button
          plain
          :disabled="selectedRows.length === 0"
          @click="batchUpper"
        >
          批量上架
        </el-button>
        <el-button
          plain
          :disabled="selectedRows.length === 0"
          @click="batchLower"
        >
          批量下架
        </el-button>
        <el-button
          v-if="currentStatus === 'TOBEAUDITED'"
          type="primary"
          plain
          :disabled="selectedRows.length === 0"
          @click="batchAudit"
        >
          批量审核
        </el-button>
        <template #right>
          <span class="mgmt-total-count" aria-live="polite">
            <template v-if="selectedRows.length > 0">
              已选 <span class="mgmt-total-num">{{ selectedRows.length }}</span> 件 ·
            </template>
            共 <span class="mgmt-total-num">{{ formatInteger(total) }}</span> 件商品
          </span>
        </template>
      </list-action-bar>
      <div v-else-if="scheduledOnly" class="scheduled-summary-bar">
        <span class="mgmt-total-count" aria-live="polite">
          共 <span class="mgmt-total-num">{{ formatInteger(total) }}</span> 件定时商品
        </span>
      </div>

      <el-table
        ref="table"
        :key="currentStatus"
        v-loading="loading"
        :data="data"
        border
        stripe
        empty-text="暂无商品数据"
        row-key="id"
        style="width: 100%"
        @selection-change="onSelectionChange"
      >
        <el-table-column v-if="!readOnly" type="selection" width="44" align="center" />
        <el-table-column label="商品信息" min-width="220">
          <template #default="{ row }">
            <div v-if="row" class="goods-info-cell">
              <div class="goods-thumb-box">
                <el-image
                  v-if="row.original"
                  :src="row.original"
                  :alt="row.goodsName || '商品缩略图'"
                  lazy
                  fit="cover"
                  preview-teleported
                  :preview-src-list="[row.original]"
                  class="goods-thumbnail"
                >
                  <template #error>
                    <div class="thumb-slot">无图</div>
                  </template>
                </el-image>
                <div v-else class="thumb-slot">无图</div>
              </div>
              <div class="goods-meta">
                <button type="button" class="goods-name-link" @click="linkTo(row.id, row.skuId)">
                  {{ row.goodsName || "—" }}
                </button>
                <div class="mgmt-cell-secondary mgmt-tabular goods-spu" :title="`SPU：${row.id}`">
                  SPU：{{ row.id }}
                </div>
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          v-if="currentStatus === 'SCHEDULED_UPPER'"
          label="计划上架时间"
          width="156"
          align="center"
        >
          <template #default="{ row }">
            <span v-if="row?.scheduledUpperTime" class="mgmt-time-text">{{ row.scheduledUpperTime }}</span>
            <span v-else class="mgmt-empty-dash">—</span>
          </template>
        </el-table-column>
        <el-table-column
          v-if="currentStatus === 'SCHEDULED_DOWN'"
          label="计划下架时间"
          width="156"
          align="center"
        >
          <template #default="{ row }">
            <span v-if="row?.scheduledDownTime" class="mgmt-time-text">{{ row.scheduledDownTime }}</span>
            <span v-else class="mgmt-empty-dash">—</span>
          </template>
        </el-table-column>
        <el-table-column label="价格" width="98" align="right">
          <template #default="{ row }">
            <span class="mgmt-tabular goods-price" :style="{ color: $mainColor }">
              ¥{{ formatMoney(row?.price) }}
            </span>
          </template>
        </el-table-column>
        <el-table-column label="销量" width="68" align="right">
          <template #default="{ row }">
            <span class="mgmt-num-text">{{ formatInteger(row?.buyCount ?? 0) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="库存" width="68" align="right">
          <template #default="{ row }">
            <span class="mgmt-num-text">{{ formatInteger(row?.quantity ?? 0) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="商品类型" width="86" align="center">
          <template #default="{ row }">
            <span v-if="row">{{ goodsTypeText(row.goodsType) }}</span>
          </template>
        </el-table-column>
        <el-table-column v-if="!scheduledOnly" label="状态" width="72" align="center">
          <template #default="{ row }">
            <el-tag
              v-if="row && row.marketEnable"
              size="small"
              effect="light"
              :type="row.marketEnable === 'UPPER' ? 'success' : 'info'"
            >
              {{ marketEnableText(row.marketEnable) }}
            </el-tag>
            <span v-else class="mgmt-empty-dash">—</span>
          </template>
        </el-table-column>
        <el-table-column label="审核状态" width="84" align="center">
          <template #default="{ row }">
            <el-tag
              v-if="row && row.authFlag"
              size="small"
              effect="light"
              :type="authFlagTagType(row.authFlag)"
            >
              {{ authFlagText(row.authFlag) }}
            </el-tag>
            <span v-else class="mgmt-empty-dash">—</span>
          </template>
        </el-table-column>
        <el-table-column prop="storeName" label="店铺名称" width="110" show-overflow-tooltip />
        <el-table-column v-if="scheduledOnly" label="操作" width="80" align="center" fixed="right">
          <template #default="{ row }">
            <div class="mgmt-row-actions">
              <el-button link type="danger" class="mgmt-action-link" @click="emit('delete-schedule', row)">删除</el-button>
            </div>
          </template>
        </el-table-column>
        <el-table-column v-else-if="!readOnly" label="操作" width="118" align="center" fixed="right">
          <template #default="{ row }">
            <div class="mgmt-row-actions">
              <template v-if="row.authFlag === 'TOBEAUDITED'">
                <el-button link type="primary" class="mgmt-action-link" @click="openAuditModal(row)">审核</el-button>
                <span class="mgmt-op-split" aria-hidden="true">|</span>
                <router-link v-slot="{ href }" :to="{ name: 'goods-detail', query: { id: row.id } }" custom>
                  <a :href="href" class="goods-detail-link" @click="handleDetailClick($event, row)">查看</a>
                </router-link>
              </template>
              <template v-else-if="row.marketEnable === 'DOWN'">
                <el-button link type="primary" class="mgmt-action-link" @click="upper(row)">上架</el-button>
                <span class="mgmt-op-split" aria-hidden="true">|</span>
                <router-link v-slot="{ href }" :to="{ name: 'goods-detail', query: { id: row.id } }" custom>
                  <a :href="href" class="goods-detail-link" @click="handleDetailClick($event, row)">查看</a>
                </router-link>
              </template>
              <template v-else>
                <el-button link type="warning" class="mgmt-action-link" @click="edit(row)">下架</el-button>
                <span class="mgmt-op-split" aria-hidden="true">|</span>
                <router-link v-slot="{ href }" :to="{ name: 'goods-detail', query: { id: row.id } }" custom>
                  <a :href="href" class="goods-detail-link" @click="handleDetailClick($event, row)">查看</a>
                </router-link>
              </template>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <div class="mgmt-pagination-wrap">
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

    <el-dialog
      v-model="modalVisible"
      title="下架操作"
      width="min(500px, 92vw)"
      append-to-body
      :close-on-click-modal="false"
      :close-on-press-escape="!submitLoading"
      :show-close="!submitLoading"
      :before-close="handleUnderDialogBeforeClose"
      class="goods-action-dialog"
    >
      <el-form ref="underFormRef" :model="underForm" label-width="100px" @submit.prevent="lower">
        <el-form-item label="下架原因" prop="reason">
          <el-input
            v-model="underForm.reason"
            name="goods-under-reason"
            autocomplete="off"
            placeholder="请输入下架原因"
            clearable
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button :disabled="submitLoading" @click="requestCloseUnderDialog">取消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="lower">提交</el-button>
      </template>
    </el-dialog>

    <el-dialog
      v-model="auditModalVisible"
      title="商品审核"
      width="min(500px, 92vw)"
      append-to-body
      :close-on-click-modal="false"
      :close-on-press-escape="!auditSubmitLoading"
      :show-close="!auditSubmitLoading"
      class="goods-action-dialog"
      destroy-on-close
    >
      <el-form ref="auditForm" :model="goodsAuditForm" label-width="100px" @submit.prevent="submitAudit">
        <el-form-item label="审核结果" prop="auth_flag">
          <el-radio-group v-model="goodsAuditForm.auth_flag">
            <el-radio :value="1">审核通过</el-radio>
            <el-radio :value="2">审核拒绝</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button :disabled="auditSubmitLoading" @click="auditModalVisible = false">取消</el-button>
        <el-button type="primary" :loading="auditSubmitLoading" @click="submitAudit">提交审核</el-button>
      </template>
    </el-dialog>

    <el-dialog
      v-model="batchAuditModalVisible"
      title="批量商品审核"
      width="min(500px, 92vw)"
      append-to-body
      :close-on-click-modal="false"
      :close-on-press-escape="!batchAuditSubmitLoading"
      :show-close="!batchAuditSubmitLoading"
      :before-close="handleBatchAuditDialogBeforeClose"
      class="goods-action-dialog"
      destroy-on-close
    >
      <el-form ref="batchAuditFormRef" :model="batchAuditForm" label-width="100px" @submit.prevent="submitBatchAudit">
        <el-form-item label="审核结果" prop="auth_flag">
          <el-radio-group v-model="batchAuditForm.auth_flag">
            <el-radio :value="1">审核通过</el-radio>
            <el-radio :value="2">审核拒绝</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item v-show="batchAuditForm.auth_flag === 2" label="审核备注" prop="reason">
          <el-input
            v-model="batchAuditForm.reason"
            name="goods-batch-audit-reason"
            autocomplete="off"
            type="textarea"
            :rows="3"
            placeholder="请输入拒绝原因"
          />
        </el-form-item>
        <el-form-item label="选中商品">
          <div class="selected-goods-tags">
            <el-tag v-for="item in selectedRows" :key="item.id" style="margin: 2px">{{ item.goodsName }}</el-tag>
          </div>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button :disabled="batchAuditSubmitLoading" @click="requestCloseBatchAuditDialog">取消</el-button>
        <el-button type="primary" :loading="batchAuditSubmitLoading" @click="submitBatchAudit">提交审核</el-button>
      </template>
    </el-dialog>

    <el-dialog
      v-model="goodsGroupFlag"
      title="批量设置商品分组"
      width="min(420px, 92vw)"
      append-to-body
      :close-on-click-modal="false"
      :close-on-press-escape="!goodsGroupLoading"
      :show-close="!goodsGroupLoading"
      class="goods-action-dialog"
    >
      <el-form
        ref="goodsGroupFormRef"
        :model="goodsGroupForm"
        :rules="goodsGroupRule"
        label-width="90px"
        scroll-to-error
        @submit.prevent="submitSetGoodsGroup"
      >
        <el-form-item label="商品分组" prop="groupId">
          <el-select v-model="goodsGroupForm.groupId" placeholder="请选择商品分组" clearable filterable style="width: 100%">
            <el-option
              v-for="item in goodsGroupList"
              :key="item.id"
              :label="item.groupName"
              :value="item.id"
            />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button :disabled="goodsGroupLoading" @click="goodsGroupFlag = false">取消</el-button>
        <el-button type="primary" :loading="goodsGroupLoading" @click="submitSetGoodsGroup">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { computed, nextTick, onMounted, reactive, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useTable } from "@/utils/useTable";
import ListActionBar from "@/components/list-action-bar.vue";
import {
  getGoodsListData,
  getGoodsNumerData,
  upGoods,
  lowGoods,
  authGoods,
  getGoodsGroupByPage,
  addGoodsGroupItems
} from "@/api/goods";
import { ElMessage, ElMessageBox } from "element-plus";
import { customRouterPush } from "@/utils/filters";
import { formatInteger, formatMoney } from "@/utils/formatters";

defineOptions({ name: "goods" });
const emit = defineEmits(["delete-schedule"]);
const route = useRoute();
const router = useRouter();
const props = defineProps({
  scheduledStatus: { type: String, default: "SCHEDULED_UPPER" },
  scheduledOnly: { type: Boolean, default: false },
  readOnly: { type: Boolean, default: false },
});

// 模板 ref（searchFormRef/underFormRef/batchAuditFormRef/goodsGroupFormRef 因与 data 同名改为 xxxRef）
const searchFormRef = ref(null);
const table = ref(null);
const underFormRef = ref(null);
const auditForm = ref(null);
const batchAuditFormRef = ref(null);
const goodsGroupFormRef = ref(null);

const id = ref("");
const modalVisible = ref(false);
const underForm = reactive({ reason: "" });
const goodsAuditForm = reactive({ auth_flag: 1 });
const auditModalVisible = ref(false);
const auditSubmitLoading = ref(false);
const currentAuditGoods = ref(null);
const submitLoading = ref(false);
/** 仅接受商品列表公开页签状态，定时列表仍由自身参数控制。 */
function routeGoodsStatus() {
  const status = route.query.goodsStatus;
  return ["UPPER", "DOWN", "TOBEAUDITED", "REFUSE"].includes(status) ? status : "ALL";
}
const currentStatus = ref(props.scheduledOnly ? props.scheduledStatus : routeGoodsStatus());

const { loading, data, total, searchForm, getDataList, handleSearch, resetSearch } = useTable(
  getGoodsListData,
  {
    pageSize: 20,
    sort: "create_time",
    order: "desc",
    immediate: false,
    form: {
      goodsName: "",
      id: "",
      storeName: "",
      goodsType: "",
      groupId: "",
    },
    beforeRequest: (p) => {
      const params = { ...p };
      const status = props.scheduledOnly ? props.scheduledStatus : currentStatus.value;
      if (status && status !== "ALL") {
        params.goodsStatus = status;
        if (["SCHEDULED_UPPER", "SCHEDULED_DOWN"].includes(status)) {
          params.sort = status === "SCHEDULED_UPPER" ? "scheduled_upper_time" : "scheduled_down_time";
          params.order = "asc";
        }
      } else {
        delete params.goodsStatus;
      }
      return params;
    },
    onSuccess: () => {
      getNumberData();
    },
  }
);

function handleReset() {
  currentStatus.value = props.scheduledOnly ? props.scheduledStatus : "ALL";
  resetSearch();
}
const goodsNumerData = ref({});
const selectedRows = ref([]); // 选中的行数据
const selectAll = ref(false); // 全选状态
const batchAuditModalVisible = ref(false); // 批量审核弹框显示状态
const batchAuditSubmitLoading = ref(false);
const batchAuditForm = ref({
  auth_flag: 1,
  reason: ''
});
const goodsGroupFlag = ref(false);
const goodsGroupLoading = ref(false);
const goodsGroupList = ref([]);
const goodsGroupForm = ref({
  groupId: ""
});
const goodsGroupRule = reactive({
  groupId: [{ required: true, message: "请选择商品分组", trigger: "change" }]
});

const goodsStatusWithCount = computed(() => {
  return [
    {title: '全部', value: 'ALL'},
    {title: `出售中${goodsNumerData.value.upperGoodsNum ? '(' + goodsNumerData.value.upperGoodsNum + ')' : ''}`, value: 'UPPER'},
    {title: `仓库中${goodsNumerData.value.downGoodsNum ? '(' + goodsNumerData.value.downGoodsNum + ')' : ''}`, value: 'DOWN'},
    {title: `待审核${goodsNumerData.value.auditGoodsNum ? '(' + goodsNumerData.value.auditGoodsNum + ')' : ''}`, value: 'TOBEAUDITED'},
    {title: `审核未通过${goodsNumerData.value.refuseGoodsNum ? '(' + goodsNumerData.value.refuseGoodsNum + ')' : ''}`, value: 'REFUSE'}
  ];
});

function clearTableSelection() {
  table.value?.clearSelection?.();
}
function onStatusTabClick(tab) {
  const status = tab.paneName ?? tab.props?.name;
  goodsStatusClick(status);
}
function goodsTypeText(v) {
  if (v === "PHYSICAL_GOODS") return "实物商品";
  if (v === "VIRTUAL_GOODS") return "虚拟商品";
  if (v === "E_COUPON") return "电子卡券"; // 卡密商品
  if (v === "APPOINTMENT_GOODS") return "预约商品";
  return v || "—";
}
function marketEnableText(v) {
  if (v === "DOWN") return "下架";
  if (v === "UPPER") return "上架";
  return "";
}
function authFlagText(v) {
  if (v === "TOBEAUDITED") return "待审核";
  if (v === "PASS") return "通过";
  if (v === "REFUSE") return "拒绝";
  return "";
}
function authFlagTagType(v) {
  if (v === "PASS") return "success";
  if (v === "TOBEAUDITED") return "warning";
  if (v === "REFUSE") return "danger";
  return "info";
}
// 初始化数据
function init() {
  getDataList();
  getNumberData();
  loadGoodsGroupList();
}
// 分页 改变页码
// 分页 改变页数
// 搜索
// 获取数据
function getNumberData() {
  if (props.scheduledOnly) return;
  // 创建一个不包含goodsStatus字段的搜索参数
  const { goodsStatus, ...searchParams } = searchForm;
  getGoodsNumerData(searchParams).then((res) => {
    if (res.success) {
      goodsNumerData.value = res.result;
    }
  })
}
// 编辑
function edit(v) {
  id.value = v.id;
  if (v.underMessage) {
    underForm.reason = v.underMessage;
  } else {
    underForm.reason = "";
  }
  modalVisible.value = true;
}
// 下架
function lower() {
  const reason = underForm.reason ? underForm.reason.trim() : "";
  if (!reason) {
    ElMessage.error("下架原因不能为空");
    return;
  }
  let params = {
    goodsId: id.value,
    reason
  };
  submitLoading.value = true;
  lowGoods(params).then((res) => {
    if (res.success) {
      ElMessage.success("操作成功");
      modalVisible.value = false;
      getDataList();
      getNumberData(); // 添加这行
    }
  }).finally(() => {
    submitLoading.value = false;
  });
}
// 上架
function upper(v) {
  ElMessageBox.confirm(`您确认要上架“${v.goodsName}”吗？`, "确认上架", { type: "warning" }).then(() => {
    let params = {
      goodsId: v.id
    };
    return upGoods(params).then((res) => {
      if (res.success) {
        ElMessage.success("上架成功");
        getDataList();
        getNumberData(); // 添加这行
      }
    });
  }).catch(() => {});
}

//查看商品详情
function showDetail(v) {
  customRouterPush({
    name: "goods-detail",
    query: { id: v.id },
  });
}

function handleDetailClick(event, row) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
    return;
  }
  event.preventDefault();
  showDetail(row);
}

function handleUnderDialogBeforeClose(done) {
  if (submitLoading.value) return;
  if (!underForm.reason || !underForm.reason.trim()) {
    done();
    return;
  }
  ElMessageBox.confirm("当前已填写下架原因，确定关闭吗？", "提示", {
    type: "warning",
    confirmButtonText: "确定关闭",
    cancelButtonText: "继续编辑",
  })
    .then(() => done())
    .catch(() => {});
}

function requestCloseUnderDialog() {
  handleUnderDialogBeforeClose(() => {
    modalVisible.value = false;
  });
}

function handleBatchAuditDialogBeforeClose(done) {
  if (batchAuditSubmitLoading.value) return;
  if (!batchAuditForm.value.reason || !batchAuditForm.value.reason.trim()) {
    done();
    return;
  }
  ElMessageBox.confirm("当前已填写拒绝原因，确定关闭吗？", "提示", {
    type: "warning",
    confirmButtonText: "确定关闭",
    cancelButtonText: "继续编辑",
  })
    .then(() => done())
    .catch(() => {});
}

function requestCloseBatchAuditDialog() {
  handleBatchAuditDialogBeforeClose(() => {
    batchAuditModalVisible.value = false;
  });
}

/**
 * 切换商品状态并清空跨状态勾选，页签写入 URL 以支持待办跳转与历史导航。
 * @param {string} name 页签状态
 * @param {boolean} syncRoute 路由监听触发时为 false，避免重复导航
 */
function goodsStatusClick(name, syncRoute = true) {
  if (name === "ALL" || name === "" || name === undefined || name === null) {
    delete searchForm.goodsStatus;
    currentStatus.value = "ALL";
  } else {
    searchForm.goodsStatus = name;
    currentStatus.value = name;
  }
  selectedRows.value = [];
  clearTableSelection();
  searchForm.pageNumber = 1;
  getDataList();
  if (!props.scheduledOnly && syncRoute) {
    const query = { ...route.query };
    if (currentStatus.value === "ALL") delete query.goodsStatus;
    else query.goodsStatus = currentStatus.value;
    router.replace({ query });
  }
}

// 页面复用或浏览器前进后退时同步页签；忽略缓存页面离开后的其他路由。
watch(() => [route.name, route.query.goodsStatus], () => {
  if (props.scheduledOnly || !["managerGoods", "manager-goods"].includes(route.name)) return;
  const status = routeGoodsStatus();
  if (status !== currentStatus.value) goodsStatusClick(status, false);
});
function examine(v, authFlag) {
  // 审核商品
  let examine = "通过";
  goodsAuditForm.authFlag = "PASS";
  if (authFlag != 1) {
    examine = "拒绝";
    goodsAuditForm.authFlag = "REFUSE";
  }

  ElMessageBox.confirm("您确认要审核" + examine + " " + v.goodsName + " ?", "确认审核", { type: "warning" }).then(() => {
    goodsAuditForm.goodsIds=v.id;
    let formData = new FormData();
    formData.append('goodsIds', v.id);
    formData.append('authFlag', goodsAuditForm.authFlag);

    return authGoods(formData).then((res) => {
      if (res.success) {
        ElMessage.success("审核成功");
        getDataList();
        getNumberData();
      }
    });
  }).catch(() => {});
}

// 打开审核弹框
function openAuditModal(goods) {
  currentAuditGoods.value = goods;
  goodsAuditForm.auth_flag = 1;
  goodsAuditForm.reason = '';
  auditSubmitLoading.value = false;
  auditModalVisible.value = true;
}

// 提交审核
function submitAudit() {
  if (!currentAuditGoods.value) {
    return;
  }
  auditSubmitLoading.value = true;
  const formData = new FormData();
  formData.append('goodsIds', currentAuditGoods.value.id);
  formData.append('authFlag', goodsAuditForm.auth_flag === 1 ? 'PASS' : 'REFUSE');
  authGoods(formData).then((res) => {
    if (res.success) {
      ElMessage.success('审核成功');
      auditModalVisible.value = false;
      getDataList();
      getNumberData();
    }
  }).finally(() => {
    auditSubmitLoading.value = false;
  });
}

function onSelectionChange(selection) {
  selectedRows.value = selection;
}

// 批量上架
function batchUpper() {
  if (selectedRows.value.length === 0) {
    ElMessage.warning('请先选择要上架的商品');
    return;
  }

  const goodsNames = selectedRows.value.map(item => item.goodsName).join('、');
  ElMessageBox.confirm(`您确认要上架以下商品吗？\n${goodsNames}`, "确认批量上架", { type: "warning" }).then(() => {
    const goodsIds = selectedRows.value.map(item => item.id);
    const params = {
      goodsId: goodsIds
    };

    return upGoods(params).then((res) => {
      if (res.success) {
        ElMessage.success('批量上架成功');
        selectedRows.value = [];
        selectAll.value = false;
        getDataList();
        getNumberData();
      }
    });
  }).catch(() => {});
}

// 批量下架
function batchLower() {
  if (selectedRows.value.length === 0) {
    ElMessage.warning('请先选择要下架的商品');
    return;
  }

  const goodsNames = selectedRows.value.map(item => item.goodsName).join('、');
  ElMessageBox.confirm(`您确认要下架以下商品吗？\n${goodsNames}`, "确认批量下架", { type: "warning" }).then(() => {
    const goodsIds = selectedRows.value.map(item => item.id);
    const params = {
      goodsId: goodsIds,
      reason: '批量下架操作'
    };

    return lowGoods(params).then((res) => {
      if (res.success) {
        ElMessage.success('批量下架成功');
        selectedRows.value = [];
        selectAll.value = false;
        getDataList();
        getNumberData();
      }
    });
  }).catch(() => {});
}

// 批量审核
function batchAudit() {
  if (selectedRows.value.length === 0) {
    ElMessage.warning('请先选择要审核的商品');
    return;
  }

  // 重置批量审核表单
  batchAuditForm.value = {
    auth_flag: 1,
    reason: ''
  };
  batchAuditModalVisible.value = true;
}

// 提交批量审核
function submitBatchAudit() {
  if (selectedRows.value.length === 0) {
    ElMessage.warning('请先选择要审核的商品');
    return;
  }

  // 如果是拒绝审核，必须填写原因
  if (batchAuditForm.value.auth_flag === 2 && !batchAuditForm.value.reason.trim()) {
    ElMessage.warning('审核拒绝时必须填写拒绝原因');
    return;
  }

  const actionText = batchAuditForm.value.auth_flag === 1 ? '通过' : '拒绝';
  const goodsIds = selectedRows.value.map(item => item.id);
  const formData = new FormData();
  formData.append('goodsIds', goodsIds.join(','));
  formData.append('authFlag', batchAuditForm.value.auth_flag === 1 ? 'PASS' : 'REFUSE');
  if (batchAuditForm.value.reason) {
    formData.append('reason', batchAuditForm.value.reason);
  }

  batchAuditSubmitLoading.value = true;
  authGoods(formData).then((res) => {
    if (res.success) {
      ElMessage.success(`批量审核${actionText}成功`);
      selectedRows.value = [];
      selectAll.value = false;
      batchAuditModalVisible.value = false;
      clearTableSelection();
      getDataList();
      getNumberData();
    }
  }).finally(() => {
    batchAuditSubmitLoading.value = false;
  });
}
function loadGoodsGroupList() {
  getGoodsGroupByPage({ pageNumber: 1, pageSize: 1000 }).then((res) => {
    if (res && res.success && res.result) {
      goodsGroupList.value = res.result.records || [];
    }
  });
}
function openSetGoodsGroup() {
  if (selectedRows.value.length === 0) {
    ElMessage.warning("请先选择商品");
    return;
  }
  goodsGroupFlag.value = true;
  goodsGroupLoading.value = false;
  goodsGroupForm.value = { groupId: "" };
  nextTick(() => {
    if (goodsGroupFormRef.value) goodsGroupFormRef.value.resetFields();
  });
  loadGoodsGroupList();
}
function submitSetGoodsGroup() {
  goodsGroupFormRef.value.validate((valid) => {
    if (!valid) return;
    const goodsIds = selectedRows.value.map((item) => item.id);
    goodsGroupLoading.value = true;
    addGoodsGroupItems(goodsGroupForm.value.groupId, goodsIds).then((res) => {
      goodsGroupLoading.value = false;
      if (res && res.success) {
        ElMessage.success("设置成功");
        goodsGroupFlag.value = false;
        selectedRows.value = [];
        selectAll.value = false;
        clearTableSelection();
        getDataList();
      } else if (res && res.message) {
        ElMessage.error(res.message);
      }
    }).catch(() => {
      goodsGroupLoading.value = false;
      ElMessage.error("设置失败，请检查权限或后端接口");
    });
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

// 商品名称完整展示，长名称及连续字符换行后由表格自动撑开行高。
.goods-name-link {
  display: block;
  width: 100%;
  padding: 0;
  border: none;
  background: transparent;
  text-align: left;
  font: inherit;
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
    outline: 2px solid var(--el-color-primary, #409eff);
    outline-offset: 2px;
    border-radius: 2px;
  }
}

.goods-detail-link {
  color: var(--el-color-primary, #409eff);
  text-decoration: none;
  font-size: 13px;

  &:hover {
    color: var(--el-color-primary-light-3, #79bbff);
    text-decoration: underline;
  }

  &:focus-visible {
    outline: 2px solid var(--el-color-primary, #409eff);
    outline-offset: 2px;
    border-radius: 2px;
  }
}

.selected-goods-tags {
  max-height: 200px;
  overflow-y: auto;
  overscroll-behavior: contain;
}

.goods-spu {
  margin-top: 3px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.goods-price {
  font-weight: 500;
}

.scheduled-summary-bar {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 10px;
}

// Tab组件样式
.goods-tab {
  :deep(.el-tabs__item) {
    font-size: 14px;
  }
}
</style>

<style lang="scss">
.goods-action-dialog .el-dialog__body {
  overscroll-behavior: contain;
}
</style>
