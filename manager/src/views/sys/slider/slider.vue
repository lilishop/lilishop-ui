<template>
  <div class="mgmt-page slider-page">
    <el-card shadow="never" class="mgmt-table-card">
      <div class="slider-tab-bar">
        <el-tabs v-model="searchForm.type" class="slider-tabs" @tab-change="handleClickType">
          <el-tab-pane label="图片源" name="RESOURCE" />
          <el-tab-pane label="滑块源" name="SLIDER" />
        </el-tabs>
        <span class="mgmt-total-count" aria-live="polite">共 {{ formatInteger(total) }} 条记录</span>
      </div>

      <ListActionBar>
        <el-button type="primary" @click="add">
          {{ searchForm.type === "RESOURCE" ? "添加图片源" : "添加滑块源" }}
        </el-button>
      </ListActionBar>

      <el-table
        ref="table"
        v-loading="loading"
        border
        stripe
        empty-text="暂无验证码素材"
        :data="data"
        style="width: 100%"
      >
        <el-table-column prop="name" label="名称" min-width="140" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row" class="mgmt-cell-title">{{ row.name || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="图片" width="130" align="center">
          <template #default="{ row }">
            <el-image
              v-if="row && row.resource"
              :src="row.resource"
              :alt="row.name || '验证码素材'"
              loading="lazy"
              :preview-src-list="[row.resource]"
              preview-teleported
              fit="cover"
              class="slider-thumb"
              :style="{ width: searchForm.type === 'RESOURCE' ? '90px' : '56px' }"
            />
            <span v-else class="mgmt-cell-sub">—</span>
          </template>
        </el-table-column>
        <el-table-column prop="createBy" label="创建人" min-width="100">
          <template #default="{ row }">{{ row.createBy || "—" }}</template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="170" align="center">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-tabular mgmt-cell-sub">{{ row.createTime || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="updateBy" label="最后修改人" min-width="100">
          <template #default="{ row }">{{ row.updateBy || "—" }}</template>
        </el-table-column>
        <el-table-column prop="updateTime" label="更新时间" width="170" align="center">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-tabular mgmt-cell-sub">{{ row.updateTime || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="130" align="right" fixed="right">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-row-actions">
              <el-button link type="primary" class="mgmt-action-link" @click="edit(row)">编辑</el-button>
              <span class="mgmt-action-divider" aria-hidden="true">|</span>
              <el-button link type="danger" class="mgmt-action-link" @click="remove(row)">删除</el-button>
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

    <el-drawer
      v-model="modalVisible"
      :title="modalTitle"
      size="min(500px, 92vw)"
      append-to-body
      :close-on-click-modal="false"
      destroy-on-close
      class="slider-edit-drawer"
    >
      <el-form
        ref="formRef"
        :model="form"
        :rules="formValidate"
        label-width="100px"
        scroll-to-error
        @submit.prevent="handleSubmit"
      >
        <el-form-item label="名称" prop="name">
          <el-input
            v-model="form.name"
            name="name"
            autocomplete="off"
            placeholder="请输入素材名称"
            maxlength="20"
            clearable
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item label="图片" prop="resource">
          <upload-pic-input v-model="form.resource" style="width: 100%" />
        </el-form-item>
        <el-form-item label="类型" prop="type">
          <el-radio-group v-model="form.type">
            <el-radio-button value="RESOURCE">图片源</el-radio-button>
            <el-radio-button value="SLIDER">滑块源</el-radio-button>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="modalVisible = false">取消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="handleSubmit">
          提交
        </el-button>
      </template>
    </el-drawer>
  </div>
</template>

<script setup>
import { nextTick, onMounted, reactive, ref } from "vue";
import { ElMessage, ElMessageBox } from "element-plus";
import * as API_Setting from "@/api/setting";
import uploadPicInput from "@/components/lili/upload-pic-input";
import ListActionBar from "@/components/list-action-bar.vue";
import { formatInteger } from "@/utils/formatters";

defineOptions({ name: "slider-manage" });

const defaultForm = () => ({
  name: "",
  resource: "",
  type: "RESOURCE",
});

const modalVisible = ref(false);
const modalTitle = ref("");
const loading = ref(true);
const modalType = ref(0);
const submitLoading = ref(false);
const form = ref(defaultForm());
const formValidate = reactive({
  name: [
    {
      required: true,
      message: "请输入名称",
      trigger: "blur",
    },
  ],
  resource: [
    {
      required: true,
      message: "请上传图片",
      trigger: "change",
    },
  ],
});
const searchForm = reactive({
  pageNumber: 1,
  pageSize: 20,
  sort: "createTime",
  order: "desc",
  type: "RESOURCE",
});
const data = ref([]);
const total = ref(0);

const formRef = ref(null);

function changePage() {
  getDataList();
}

function changePageSize() {
  searchForm.pageNumber = 1;
  getDataList();
}

function handleClickType(typeName) {
  searchForm.type = typeName;
  searchForm.pageNumber = 1;
  searchForm.pageSize = 20;
  getDataList();
}

function getDataList() {
  loading.value = true;
  API_Setting.verificationPage(searchForm)
    .then((res) => {
      if (res && res.success) {
        data.value = res.result.records || [];
        total.value = res.result.total || 0;
      }
    })
    .catch(() => {})
    .finally(() => {
      loading.value = false;
    });
}

function add() {
  form.value = defaultForm();
  form.value.type = searchForm.type;
  modalType.value = 0;
  modalTitle.value = "添加验证码源";
  modalVisible.value = true;
  nextTick(() => {
    formRef.value?.clearValidate();
  });
}

function edit(v) {
  form.value = {
    id: v.id,
    name: v.name,
    resource: v.resource,
    type: v.type,
  };
  modalType.value = 1;
  modalVisible.value = true;
  modalTitle.value = "修改验证码源";
  nextTick(() => {
    formRef.value?.clearValidate();
  });
}

function handleSubmit() {
  if (submitLoading.value) return;
  formRef.value.validate((valid) => {
    if (!valid) return;
    submitLoading.value = true;
    if (modalType.value === 0) {
      const payload = { ...form.value };
      delete payload.id;
      API_Setting.addVerification(payload)
        .then((res) => {
          if (res && res.success) {
            ElMessage.success("添加成功");
            getDataList();
            modalVisible.value = false;
          }
        })
        .catch(() => {})
        .finally(() => {
          submitLoading.value = false;
        });
    } else {
      API_Setting.editVerification(form.value.id, form.value)
        .then((res) => {
          if (res && res.success) {
            ElMessage.success("修改成功");
            getDataList();
            modalVisible.value = false;
          }
        })
        .catch(() => {})
        .finally(() => {
          submitLoading.value = false;
        });
    }
  });
}

function remove(v) {
  ElMessageBox.confirm("确认要删除此验证码源？", "确认删除", { type: "warning" })
    .then(() => {
      API_Setting.delVerification(v.id)
        .then((res) => {
          if (res && res.success) {
            ElMessage.success("验证码源已删除");
            getDataList();
          }
        })
        .catch(() => {
          ElMessage.error("删除失败，请稍后重试");
        });
    })
    .catch(() => {});
}

onMounted(() => {
  getDataList();
});
</script>

<style scoped lang="scss">
.slider-tab-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--el-border-color-lighter);
  margin-bottom: 12px;
}

.slider-tabs {
  flex: 1;
  min-width: 0;

  :deep(.el-tabs__header) {
    margin-bottom: 0;
  }

  :deep(.el-tabs__nav-wrap::after) {
    display: none;
  }

  :deep(.el-tabs__item:focus-visible) {
    outline: 2px solid var(--el-color-primary);
    outline-offset: -2px;
    border-radius: 4px;
  }
}

.slider-thumb {
  height: 56px;
  border-radius: 4px;
  border: 1px solid var(--el-border-color-lighter);
  cursor: pointer;
}
</style>

<style lang="scss">
.slider-edit-drawer .el-drawer__body {
  overscroll-behavior: contain;
}
</style>
