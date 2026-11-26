<template>
  <div class="search after-sale-reason-page">
    <el-card shadow="never" class="table-card">
      <div class="reason-tab">
        <el-tabs v-model="activeTab" @tab-click="onTabClick">
          <el-tab-pane label="退款" name="RETURN_MONEY" />
          <el-tab-pane label="取消" name="CANCEL" />
          <el-tab-pane label="退货" name="RETURN_GOODS" />
          <el-tab-pane label="投诉" name="COMPLAIN" />
        </el-tabs>
      </div>

      <list-action-bar class="reason-action-bar">
        <el-button type="primary" @click="add">添加售后原因</el-button>
        <template #right>
          <span class="mgmt-total-count">共 <strong class="mgmt-total-num">{{ total }}</strong> 条原因</span>
        </template>
      </list-action-bar>

      <el-table
        ref="table"
        v-loading="loading"
        border
        stripe
        :data="data"
        row-key="id"
        empty-text="暂无售后原因"
        style="width: 100%"
      >
        <el-table-column prop="reason" label="售后原因" min-width="320" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row" class="mgmt-cell-primary">{{ row.reason || "-" }}</span>
          </template>
        </el-table-column>

        <el-table-column prop="createBy" label="创建人" width="160" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row">{{ row.createBy || "-" }}</span>
          </template>
        </el-table-column>

        <el-table-column prop="createTime" label="创建时间" width="180" align="center">
          <template #default="{ row }">
            <span class="mgmt-time-text">{{ (row && row.createTime) || "-" }}</span>
          </template>
        </el-table-column>

        <el-table-column label="操作" width="144" align="center" fixed="right">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-row-actions">
              <el-button link type="primary" class="mgmt-action-link" @click="edit(row)">
                编辑
              </el-button>
              <span class="mgmt-op-split" aria-hidden="true">|</span>
              <el-button link type="danger" class="mgmt-action-link" @click="remove(row)">
                删除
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

    <el-dialog
      v-model="modalVisible"
      :title="modalTitle"
      width="480px"
      :close-on-click-modal="false"
      destroy-on-close
    >
      <el-form
        ref="formRef"
        :model="form"
        label-width="88px"
        :rules="formValidate"
        @submit.prevent
      >
        <el-form-item label="售后原因" prop="reason">
          <el-input
            v-model="form.reason"
            maxlength="20"
            show-word-limit
            placeholder="请输入售后原因"
            clearable
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="modalVisible = false">取消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="handleSubmit">提交</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { nextTick, onMounted, reactive, ref } from "vue";
import ListActionBar from "@/components/list-action-bar.vue";
import * as API_Order from "@/api/order";
import { ElMessage, ElMessageBox } from "element-plus";

const activeTab = ref("RETURN_MONEY");
const modalVisible = ref(false);
const modalTitle = ref("");
const loading = ref(true);
const submitLoading = ref(false);
const form = reactive({ reason: "" });
const formValidate = reactive({
  reason: [{ required: true, message: "请输入售后原因", trigger: "blur" }],
});
const searchForm = reactive({
  pageNumber: 1,
  pageSize: 20,
  sort: "createTime",
  order: "desc",
  serviceType: "RETURN_MONEY",
});
const data = ref([]);
const total = ref(0);

const formRef = ref(null);

function onTabClick(tab) {
  handleClickType(tab.paneName);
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
function handleClickType(v) {
  searchForm.pageNumber = 1;
  searchForm.serviceType = v;
  getDataList();
}
function getDataList() {
  loading.value = true;
  API_Order.getAfterSaleReasonPage(searchForm)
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
function add() {
  delete form.id;
  form.reason = "";
  modalTitle.value = "添加售后原因";
  modalVisible.value = true;
  nextTick(() => {
    formRef.value?.clearValidate?.();
  });
}
function edit(v) {
  form.reason = v.reason;
  form.id = v.id;
  modalTitle.value = "修改售后原因";
  modalVisible.value = true;
  nextTick(() => {
    formRef.value?.clearValidate?.();
  });
}
function handleSubmit() {
  form.serviceType = searchForm.serviceType;
  formRef.value.validate((valid) => {
    if (!valid) return;
    submitLoading.value = true;
    const isAdd = modalTitle.value === "添加售后原因";
    if (isAdd) {
      delete form.id;
    }
    const req = isAdd
      ? API_Order.addAfterSaleReason(form)
      : API_Order.editAfterSaleReason(form.id, form);
    req
      .then((res) => {
        if (res && res.success) {
          ElMessage.success(isAdd ? "添加成功" : "修改成功");
          getDataList();
          modalVisible.value = false;
        }
      })
      .finally(() => {
        submitLoading.value = false;
      });
  });
}
function remove(v) {
  ElMessageBox.confirm("确认要删除此售后原因?", "确认删除", { type: "warning" })
    .then(() => {
      API_Order.delAfterSaleReason(v.id).then((res) => {
        if (res && res.success) {
          ElMessage.success("售后原因已删除");
          getDataList();
        }
      });
    })
    .catch(() => {});
}

onMounted(() => {
  getDataList();
});
</script>

<style lang="scss" scoped>
.reason-tab {
  margin-bottom: 12px;
  :deep(.el-tabs__header) {
    margin-bottom: 0;
  }
}
.reason-action-bar {
  margin-bottom: 12px;
}
</style>
