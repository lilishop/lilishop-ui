<template>
  <div>
    <el-card shadow="never">
      <list-action-bar>
        <el-button type="primary" @click="addParent">添加一级分类</el-button>
        <el-button @click="toggleExpandAll">{{ isExpandedAll ? "折叠全部" : "展开全部" }}</el-button>
        <template #right>
          <span class="mgmt-total-count" aria-live="polite">
            共 <span class="mgmt-total-num">{{ tableData.length }}</span> 个一级分类
          </span>
        </template>
      </list-action-bar>

      <el-table
        :key="tableKey"
        v-loading="loading"
        class="table"
        :data="tableData"
        row-key="id"
        border
        stripe
        :default-expand-all="isExpandedAll"
        :tree-props="{ children: 'children' }"
        empty-text="暂无商品分类"
        style="width: 100%"
      >
        <el-table-column prop="name" label="分类名称" min-width="260" show-overflow-tooltip>
          <template #default="{ row }">
            <span class="mgmt-cell-primary">{{ row?.name || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="状态" width="120" align="center">
          <template #default="{ row }">
            <el-switch
              v-if="row"
              v-model="row.deleteFlag"
              :active-value="false"
              :inactive-value="true"
              :aria-label="`切换分类 ${row.name || row.id} 状态`"
              inline-prompt
              active-text="开启"
              inactive-text="关闭"
              :loading="!!row._statusLoading"
              @change="(val) => onStatusSwitchChange(row, val)"
            />
          </template>
        </el-table-column>
        <el-table-column label="佣金" width="120" align="right">
          <template #default="{ row }">
            <span
              v-if="row"
              class="mgmt-tabular"
              :class="Number(row.commissionRate) > 0 ? 'commission-active' : 'mgmt-money-muted'"
              :style="Number(row.commissionRate) > 0 ? { color: $mainColor } : {}"
            >
              {{ row.commissionRate ?? 0 }}%
            </span>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="210" align="center" fixed="right">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-row-actions">
              <el-button link type="primary" class="mgmt-action-link" @click="edit(row)">编辑</el-button>
              <template v-if="row.level != 2">
                <span class="mgmt-op-split" aria-hidden="true">|</span>
                <el-button link type="primary" class="mgmt-action-link" @click="addChildren(row)">添加子分类</el-button>
              </template>
              <span class="mgmt-op-split" aria-hidden="true">|</span>
              <el-button link type="danger" class="mgmt-action-link" @click="remove(row)">删除</el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <el-drawer
        v-model="modalVisible"
        :title="modalTitle"
        direction="rtl"
        size="min(480px, 92vw)"
        append-to-body
        destroy-on-close
        :close-on-click-modal="false"
        :close-on-press-escape="!submitLoading"
        :show-close="!submitLoading"
        :before-close="handleFormDrawerBeforeClose"
        class="mgmt-form-drawer category-form-drawer"
      >
        <el-form
          ref="formRef"
          :model="formAdd"
          label-width="110px"
          :rules="formValidate"
          scroll-to-error
          @submit.prevent="Submit"
        >
          <el-form-item v-if="showParent" label="上级分类" prop="parentId">
            <span class="mgmt-cell-primary">{{ parentTitle }}</span>
          </el-form-item>
          <el-form-item label="分类名称" prop="name">
            <el-input
              v-model="formAdd.name"
              name="category-name"
              autocomplete="off"
              placeholder="请输入分类名称"
              clearable
            />
          </el-form-item>
          <el-form-item v-if="formAdd.level !== 1" label="分类图标" prop="image">
            <upload-pic-input v-model="formAdd.image" style="width: 100%" />
          </el-form-item>
          <el-form-item label="排序值" prop="sortOrder">
            <el-input-number v-model="formAdd.sortOrder" name="category-sort-order" style="width: 200px" />
          </el-form-item>
          <el-form-item prop="commissionRate" class="commission-rate-item">
            <template #label>佣金比例(%)</template>
            <el-input-number
              v-model="formAdd.commissionRate"
              name="category-commission-rate"
              :min="0"
              :max="100"
              style="width: 200px"
            />
          </el-form-item>
          <el-form-item label="是否启用" prop="deleteFlag">
            <el-switch
              v-model="formAdd.deleteFlag"
              :active-value="false"
              :inactive-value="true"
              inline-prompt
              active-text="启用"
              inactive-text="禁用"
            />
          </el-form-item>
        </el-form>
        <template #footer>
          <div class="mgmt-drawer-footer">
            <el-button :disabled="submitLoading" @click="requestCloseFormDrawer">取消</el-button>
            <el-button type="primary" :loading="submitLoading" @click="Submit">提交</el-button>
          </div>
        </template>
      </el-drawer>

      <el-dialog
        v-model="modalBrandVisible"
        :title="modalBrandTitle"
        width="min(500px, 92vw)"
        append-to-body
        :close-on-click-modal="false"
        :close-on-press-escape="!submitLoading"
        :show-close="!submitLoading"
        class="category-brand-dialog"
      >
        <el-form ref="brandFormRef" :model="brandForm" label-width="90px" @submit.prevent="saveCategoryBrand">
          <el-form-item label="关联品牌">
            <el-select
              v-model="brandForm.categoryBrands"
              aria-label="选择关联品牌"
              placeholder="请选择关联品牌"
              filterable
              multiple
              style="width: 100%"
            >
              <el-option v-for="item in brandWay" :key="item.id" :label="item.name" :value="item.id" />
            </el-select>
          </el-form-item>
        </el-form>
        <template #footer>
          <el-button :disabled="submitLoading" @click="modalBrandVisible = false">取消</el-button>
          <el-button type="primary" :loading="submitLoading" @click="saveCategoryBrand">提交</el-button>
        </template>
      </el-dialog>
    </el-card>
  </div>
</template>

<script setup>
import ListActionBar from "@/components/list-action-bar.vue";
import { ref, reactive, onMounted } from "vue";
import {
  delCategory,
  disableCategory,
  getBrandListData,
  getCategoryBrandListData,
  getCategoryTree,
  insertCategory,
  saveCategoryBrand as apiSaveCategoryBrand,
  updateCategory,
} from "@/api/goods";
import uploadPicInput from "@/components/lili/upload-pic-input";
import { regular } from "@/utils";
import { ElMessage, ElMessageBox } from "element-plus";

defineOptions({ name: "goods-category" });

const submitLoading = ref(false);
const categoryList = ref([]);
const loading = ref(false);
const brands = ref([]);
const categoryId = ref("");
const modalType = ref(0);
const modalVisible = ref(false);
const modalBrandVisible = ref(false);
const modalTitle = ref("");
const showParent = ref(false);
const parentTitle = ref("");
const modalBrandTitle = ref("");
const formAdd = reactive({
  parentId: "",
  name: "",
  image: "",
  sortOrder: 0,
  deleteFlag: false,
  commissionRate: 0,
  level: 0,
});
const brandForm = reactive({
  categoryBrands: [],
});
const brandWay = ref([]);
const formValidate = reactive({
  commissionRate: [regular.REQUIRED, regular.INTEGER],
  name: [regular.REQUIRED, regular.VARCHAR20],
  sortOrder: [regular.REQUIRED, regular.INTEGER],
});
const tableData = ref([]);
const isExpandedAll = ref(false);
const tableKey = ref(0);

const formRef = ref(null);
const brandFormRef = ref(null);
const formInitialSnapshot = ref("");

function getCategoryFormSnapshot() {
  return JSON.stringify({
    name: formAdd.name || "",
    image: formAdd.image || "",
    sortOrder: formAdd.sortOrder ?? 0,
    deleteFlag: !!formAdd.deleteFlag,
    commissionRate: formAdd.commissionRate ?? 0,
  });
}

function handleFormDrawerBeforeClose(done) {
  if (submitLoading.value) return;
  if (!formInitialSnapshot.value || getCategoryFormSnapshot() === formInitialSnapshot.value) {
    done();
    return;
  }
  ElMessageBox.confirm("当前分类表单有未保存的内容，确定关闭吗？", "提示", {
    type: "warning",
    confirmButtonText: "确定关闭",
    cancelButtonText: "继续编辑",
  })
    .then(() => done())
    .catch(() => {});
}

function requestCloseFormDrawer() {
  handleFormDrawerBeforeClose(() => {
    modalVisible.value = false;
  });
}

function toggleExpandAll() {
  isExpandedAll.value = !isExpandedAll.value;
  tableKey.value += 1;
}

function normalizeCategoryTree(list) {
  if (!Array.isArray(list) || list.length === 0) return;
  list.forEach((item) => {
    if (!item || typeof item !== "object") return;
    if (item.deleteFlag === 0) item.deleteFlag = false;
    else if (item.deleteFlag === 1) item.deleteFlag = true;
    else item.deleteFlag = !!item.deleteFlag;
    if (Array.isArray(item.children) && item.children.length) {
      normalizeCategoryTree(item.children);
    }
  });
}

function onStatusSwitchChange(row, nextDeleteFlag) {
  const previousDeleteFlag = !nextDeleteFlag;
  const isClosing = nextDeleteFlag === true;
  ElMessageBox.confirm(
    `您是否要${isClosing ? "关闭" : "开启"}当前分类 ${row.name} 及其子分类？`,
    isClosing ? "确认关闭" : "确认开启",
    { type: "warning", confirmButtonText: "是", cancelButtonText: "否" }
  )
    .then(() => {
      row._statusLoading = true;
      return disableCategory(row.id, { enableOperations: isClosing ? true : 0 })
        .then((res) => {
          if (res && res.success) {
            ElMessage.success("操作成功");
            getAllList();
            return;
          }
          row.deleteFlag = previousDeleteFlag;
        })
        .catch(() => {
          row.deleteFlag = previousDeleteFlag;
        })
        .finally(() => {
          row._statusLoading = false;
        });
    })
    .catch(() => {
      row.deleteFlag = previousDeleteFlag;
    });
}

function init() {
  getAllList();
  getBrandList();
}

function getBrandList() {
  getBrandListData().then((res) => {
    brandWay.value = res;
  });
}

function brandOperation(v) {
  getCategoryBrandListData(v.id).then((res) => {
    categoryId.value = v.id;
    modalBrandTitle.value = "品牌关联";
    brandForm.categoryBrands = res.result.map((item) => item.id);
    modalBrandVisible.value = true;
  });
}

function saveCategoryBrand() {
  if (submitLoading.value) return;
  submitLoading.value = true;
  apiSaveCategoryBrand(categoryId.value, brandForm)
    .then((res) => {
      if (res && res.success) {
        ElMessage.success("操作成功");
        modalBrandVisible.value = false;
      }
    })
    .finally(() => {
      submitLoading.value = false;
    });
}

function addChildren(v) {
  modalType.value = 0;
  modalTitle.value = "添加子分类";
  parentTitle.value = v.name;
  delete formAdd.id;
  formAdd.name = "";
  formAdd.image = "";
  formAdd.sortOrder = 0;
  formAdd.deleteFlag = false;
  formAdd.level = Number(v.level) + 1;
  formAdd.commissionRate = v.commissionRate ?? 0;
  formAdd.parentId = v.id;
  showParent.value = true;
  formInitialSnapshot.value = getCategoryFormSnapshot();
  modalVisible.value = true;
}

function edit(v) {
  modalType.value = 1;
  modalTitle.value = "编辑";
  formAdd.id = v.id;
  formAdd.name = v.name;
  formAdd.level = v.level;
  formAdd.parentId = v.parentId;
  formAdd.sortOrder = v.sortOrder;
  formAdd.commissionRate = v.commissionRate;
  formAdd.deleteFlag = v.deleteFlag;
  formAdd.image = v.image;
  showParent.value = false;
  formInitialSnapshot.value = getCategoryFormSnapshot();
  modalVisible.value = true;
}

function addParent() {
  modalType.value = 0;
  modalTitle.value = "添加一级分类";
  parentTitle.value = "顶级分类";
  showParent.value = true;
  formRef.value?.resetFields();
  delete formAdd.id;
  formAdd.name = "";
  formAdd.image = "";
  formAdd.sortOrder = 0;
  formAdd.commissionRate = 0;
  formAdd.deleteFlag = false;
  formAdd.parentId = 0;
  formAdd.level = 0;
  formInitialSnapshot.value = getCategoryFormSnapshot();
  modalVisible.value = true;
}

function Submit() {
  if (submitLoading.value) return;
  formRef.value.validate((valid) => {
    if (!valid) return;
    submitLoading.value = true;
    const req = modalType.value === 0
      ? (() => {
          delete formAdd.id;
          return insertCategory(formAdd);
        })()
      : updateCategory(formAdd);
    req
      .then((res) => {
        if (res.success) {
          ElMessage.success(modalType.value === 0 ? "添加成功" : "修改成功");
          formInitialSnapshot.value = getCategoryFormSnapshot();
          getAllList();
          modalVisible.value = false;
          formRef.value?.resetFields();
        }
      })
      .finally(() => {
        submitLoading.value = false;
      });
  });
}

function remove(v) {
  ElMessageBox.confirm("您确认要删除 " + v.name + " ?", "确认删除", { type: "warning" }).then(() => {
    return delCategory(v.id).then((res) => {
      if (res.success) {
        ElMessage.success("操作成功");
        getAllList();
      }
    });
  }).catch(() => {});
}

function getAllList() {
  loading.value = true;
  getCategoryTree()
    .then((res) => {
      if (res.success) {
        localStorage.setItem("category", JSON.stringify(res.result));
        normalizeCategoryTree(res.result);
        categoryList.value = JSON.parse(JSON.stringify(res.result));
        tableData.value = JSON.parse(JSON.stringify(res.result));
      }
    })
    .finally(() => {
      loading.value = false;
    });
}

function enable(v) {
  ElMessageBox.confirm(
    "您是否要启用当前分类 " + v.name + " 及其子分类?",
    "确认启用",
    { type: "warning", confirmButtonText: "是", cancelButtonText: "否" }
  ).then(() => {
    return disableCategory(v.id, { enableOperations: 0 }).then((res) => {
      if (res.success) {
        ElMessage.success("操作成功");
        getAllList();
      }
    });
  }).catch(() => {
    getAllList();
  });
}

function disable(v) {
  ElMessageBox.confirm(
    "您是否要禁用当前分类 " + v.name + " 及其子分类?",
    "确认禁用",
    { type: "warning", confirmButtonText: "是", cancelButtonText: "否" }
  ).then(() => {
    return disableCategory(v.id, { enableOperations: true }).then((res) => {
      if (res.success) {
        ElMessage.success("操作成功");
        getAllList();
      }
    });
  }).catch(() => {
    getAllList();
  });
}

onMounted(() => {
  init();
});
</script>

<style lang="scss" scoped>
:deep(.el-table__body-wrapper) {
  overflow: auto;
}
.table {
  min-height: 60vh;
}
.commission-active {
  font-weight: 500;
}
.commission-rate-item :deep(.el-form-item__label) {
  white-space: nowrap;
}
</style>

<style lang="scss">
.category-form-drawer .el-drawer__body,
.category-brand-dialog .el-dialog__body {
  overscroll-behavior: contain;
}
</style>
