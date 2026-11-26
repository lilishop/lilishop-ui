<template>
  <div class="stock-reason-page search">
    <el-card shadow="never" class="mgmt-filter-card">
      <el-form
        :model="searchForm"
        label-width="56px"
        @submit.prevent
        @keyup.enter="handleSearch"
      >
        <el-row :gutter="16">
          <el-col :xs="24" :sm="12" :md="8" :lg="8">
            <el-form-item label="原因">
              <el-input
                v-model="searchForm.reason"
                placeholder="请输入原因"
                clearable
                @clear="handleSearch"
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="8">
            <el-form-item label="类别">
              <el-select
                v-model="searchForm.category"
                placeholder="全部类别"
                clearable
                style="width: 100%"
              >
                <el-option label="入库" value="INBOUND" />
                <el-option label="出库" value="OUTBOUND" />
                <el-option label="报损" value="DAMAGE" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :md="8" :lg="8" class="mgmt-filter-actions">
            <el-button type="primary" @click="handleSearch">搜索</el-button>
            <el-button @click="handleReset">重置</el-button>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <el-card shadow="never" class="table-card mt_10">
      <list-action-bar>
        <el-button type="primary" @click="openAdd">添加原因</el-button>
        <template #right>
          <span class="mgmt-total-count">
            共 <span class="mgmt-total-num">{{ formatInteger(total) }}</span> 条原因
          </span>
        </template>
      </list-action-bar>

      <el-table
        v-loading="loading"
        :data="data"
        row-key="id"
        border
        stripe
        empty-text="暂无出入库原因"
        style="width: 100%"
      >
        <el-table-column prop="reason" label="原因" min-width="260" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row" class="mgmt-cell-primary">{{ row.reason || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="类别" width="120" align="center">
          <template #default="{ row }">
            <el-tag
              v-if="row && row.category"
              size="small"
              effect="light"
              :type="categoryTagType(row.category)"
            >
              {{ stockReasonCategoryText(row.category) }}
            </el-tag>
            <span v-else class="mgmt-empty-dash">—</span>
          </template>
        </el-table-column>
        <el-table-column label="创建时间" width="180" align="center">
          <template #default="{ row }">
            <span v-if="row && row.createTime" class="mgmt-time-text">{{ row.createTime }}</span>
            <span v-else class="mgmt-empty-dash">—</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="144" align="center" fixed="right">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-row-actions">
              <el-button link type="primary" class="mgmt-action-link" @click="openEdit(row)">编辑</el-button>
              <span class="mgmt-op-split" aria-hidden="true">|</span>
              <el-button link type="danger" class="mgmt-action-link" @click="handleDelete(row)">删除</el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <div class="mgmt-pagination-wrap">
        <el-pagination
          v-model:current-page="searchForm.pageNumber"
          v-model:page-size="searchForm.pageSize"
          :total="total"
          :page-sizes="[10, 20, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          size="small"
          @current-change="getDataList"
          @size-change="handleSearch"
        />
      </div>
    </el-card>

    <el-drawer
      v-model="modalVisible"
      :title="modalTitle"
      direction="rtl"
      size="min(480px, 100vw)"
      append-to-body
      :close-on-click-modal="false"
      destroy-on-close
      class="mgmt-form-drawer"
    >
      <el-form ref="formRef" :model="form" label-width="80px" @submit.prevent="handleSubmit">
        <el-form-item label="原因" required>
          <el-input
            v-model="form.reason"
            placeholder="请输入出入库原因"
            maxlength="50"
            show-word-limit
            clearable
            @keyup.enter="handleSubmit"
          />
        </el-form-item>
        <el-form-item label="类别" required>
          <el-select v-model="form.category" placeholder="请选择类别" style="width: 100%">
            <el-option label="入库" value="INBOUND" />
            <el-option label="出库" value="OUTBOUND" />
            <el-option label="报损" value="DAMAGE" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="mgmt-drawer-footer">
          <el-button @click="modalVisible = false">取消</el-button>
          <el-button type="primary" :loading="submitLoading" @click="handleSubmit">确定</el-button>
        </div>
      </template>
    </el-drawer>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from "vue";
import ListActionBar from "@/components/list-action-bar.vue";
import {
  getStockReasonPage,
  addStockReason,
  updateStockReason,
  deleteStockReason,
} from "@/api/procurement";
import { stockReasonCategoryText } from "../constants";
import { formatInteger } from "@/utils/formatters";
import { Message, Modal } from "@/utils/message";

defineOptions({ name: "manager-stock-reason-manage" });

const loading = ref(false);
const submitLoading = ref(false);
const modalVisible = ref(false);
const modalTitle = ref("添加原因");
const data = ref([]);
const total = ref(0);
const searchForm = reactive({ pageNumber: 1, pageSize: 10, reason: "", category: "" });
const form = ref({ id: "", reason: "", category: "INBOUND" });

const formRef = ref(null);

function categoryTagType(category) {
  if (category === "INBOUND") return "success";
  if (category === "OUTBOUND") return "warning";
  if (category === "DAMAGE") return "danger";
  return "info";
}

/** 按当前筛选条件从第一页查询原因。 */
function handleSearch() {
  searchForm.pageNumber = 1;
  getDataList();
}

/** 清空原因和类别筛选并重新查询。 */
function handleReset() {
  searchForm.reason = "";
  searchForm.category = "";
  handleSearch();
}

/** 加载当前分页，失败时保留列表并允许通过刷新重试。 */
function getDataList() {
  loading.value = true;
  getStockReasonPage(searchForm)
    .then((res) => {
      if (res.success) {
        data.value = res.result.records || [];
        total.value = res.result.total || 0;
      }
    })
    .catch(() => {
      Message.error("获取出入库原因失败，请重试");
    })
    .finally(() => {
      loading.value = false;
    });
}

/** 打开新增抽屉并清空上次表单。 */
function openAdd() {
  modalTitle.value = "添加原因";
  form.value = { id: "", reason: "", category: "INBOUND" };
  modalVisible.value = true;
}

/** 将所选原因回显到编辑抽屉。 */
function openEdit(row) {
  modalTitle.value = "编辑原因";
  form.value = { id: row.id, reason: row.reason, category: row.category };
  modalVisible.value = true;
}

/** 保存原因，成功后关闭抽屉并刷新当前列表。 */
function handleSubmit() {
  const reason = String(form.value.reason || "").trim();
  if (!reason || !form.value.category) {
    Message.warning("请填写完整信息");
    return;
  }
  submitLoading.value = true;
  const req = form.value.id
    ? updateStockReason({ ...form.value, reason })
    : addStockReason({ reason, category: form.value.category });
  req
    .then((res) => {
      if (res.success) {
        Message.success("保存成功");
        modalVisible.value = false;
        getDataList();
      }
    })
    .finally(() => {
      submitLoading.value = false;
    });
}

/** 用户确认后删除所选原因并刷新列表。 */
function handleDelete(row) {
  Modal.confirm({
    title: "删除确认",
    content: `确认删除原因「${row.reason}」？`,
    onOk: () => {
      deleteStockReason(row.id).then((res) => {
        if (res.success) {
          Message.success("删除成功");
          getDataList();
        }
      });
    },
  });
}

onMounted(() => {
  getDataList();
});
</script>
