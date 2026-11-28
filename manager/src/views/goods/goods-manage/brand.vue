<template>
  <div class="brand-manage-page search">
    <!-- 顶部筛选表单 -->
    <el-card shadow="never" class="mgmt-filter-card">
      <el-form
        ref="searchFormRef"
        :model="searchForm"
        label-width="72px"
        class="brand-filter-form"
        @submit.prevent
        @keyup.enter="handleSearch"
      >
        <el-row :gutter="16">
          <el-col :xs="24" :sm="12" :md="10" :lg="8" :xl="6">
            <el-form-item label="品牌名称" prop="name">
              <el-input
                v-model="searchForm.name"
                name="brand-search-name"
                autocomplete="off"
                placeholder="请输入品牌名称"
                clearable
                @clear="handleSearch"
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="14" :lg="16" :xl="18">
            <el-form-item class="form-actions">
              <el-button type="primary" :loading="loading" class="search-btn" @click="handleSearch">搜索</el-button>
              <el-button @click="resetSearch">重置</el-button>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <!-- 品牌数据表格卡片 -->
    <el-card shadow="never" class="table-card mt_10">
      <list-action-bar>
        <el-button type="primary" @click="add">添加品牌</el-button>
        <template #right>
          <span class="mgmt-total-count" aria-live="polite">共 <strong class="mgmt-total-num">{{ total }}</strong> 个品牌</span>
        </template>
      </list-action-bar>

      <el-table
        ref="table"
        v-loading="loading"
        border
        stripe
        :data="data"
        row-key="id"
        empty-text="暂无品牌数据"
        style="width: 100%"
        class="custom-brand-table"
      >
        <!-- 品牌ID -->
        <el-table-column prop="id" label="品牌ID" min-width="190" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row" class="mgmt-num-text is-muted">{{ row.id || "-" }}</span>
          </template>
        </el-table-column>

        <!-- 品牌图标 -->
        <el-table-column label="品牌图标" width="96" align="center">
          <template #default="{ row }">
            <div v-if="row && row.logo" class="logo-box">
              <el-image
                :src="row.logo"
                :alt="`${row.name || '品牌'}图标`"
                lazy
                fit="contain"
                preview-teleported
                :preview-src-list="[row.logo]"
                class="brand-logo-img"
              >
                <template #error>
                  <div class="logo-slot">无图</div>
                </template>
              </el-image>
            </div>
            <span v-else class="mgmt-empty-dash">-</span>
          </template>
        </el-table-column>

        <!-- 品牌名称 -->
        <el-table-column prop="name" label="品牌名称" min-width="180" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row" class="mgmt-cell-primary">{{ row.name || "-" }}</span>
          </template>
        </el-table-column>

        <!-- 状态 -->
        <el-table-column label="状态" width="110" align="center">
          <template #default="{ row }">
            <el-switch
              v-if="row"
              :model-value="row.deleteFlag == 0"
              :aria-label="`切换品牌 ${row.name || row.id} 状态`"
              inline-prompt
              active-text="启用"
              inactive-text="禁用"
              @change="(val) => handleStatusSwitchChange(row, val)"
            />
          </template>
        </el-table-column>

        <!-- 创建时间 -->
        <el-table-column prop="createTime" label="创建时间" width="176" align="center">
          <template #default="{ row }">
            <span class="mgmt-time-text">{{ (row && row.createTime) || "-" }}</span>
          </template>
        </el-table-column>

        <!-- 操作栏 -->
        <el-table-column label="操作" width="210" align="center" fixed="right">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-row-actions">
              <el-button link type="primary" class="mgmt-action-link" @click="edit(row)">编辑</el-button>
              <span class="mgmt-op-split" aria-hidden="true">|</span>
              <el-button link type="primary" class="mgmt-action-link" @click="openCategoryModal(row)">
                关联分类
              </el-button>
              <span class="mgmt-op-split" aria-hidden="true">|</span>
              <el-button link type="danger" class="mgmt-action-link" @click="delBrand(row)">删除</el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <!-- 底部分页 -->
      <div class="mgmt-pagination-wrap mt_10">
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

    <!-- 添加 / 编辑品牌抽屉 -->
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
      class="mgmt-form-drawer brand-form-drawer"
    >
      <el-form
        ref="formRef"
        :model="form"
        label-width="90px"
        :rules="formValidate"
        scroll-to-error
        @submit.prevent="handleSubmit"
      >
        <el-form-item v-if="modalType === 1 && form.id" label="品牌ID">
          <span class="mgmt-tabular mgmt-cell-primary">{{ form.id }}</span>
        </el-form-item>
        <el-form-item label="品牌名称" prop="name">
          <el-input
            v-model="form.name"
            name="brand-name"
            autocomplete="off"
            placeholder="请输入品牌名称"
            maxlength="20"
            show-word-limit
            clearable
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item label="品牌图标" prop="logo">
          <div class="brand-logo-field">
            <div class="brand-logo-picker">
              <div v-if="form.logo" class="logo-preview-box">
                <el-image
                  :src="form.logo"
                  alt="品牌图标预览"
                  fit="contain"
                  preview-teleported
                  :preview-src-list="[form.logo]"
                  class="dialog-logo-img"
                >
                  <template #error>
                    <span class="logo-err-text">加载失败</span>
                  </template>
                </el-image>
              </div>
              <button
                v-else
                type="button"
                class="logo-empty-trigger"
                @click="openLogoPicker"
              >
                <el-icon :size="18" aria-hidden="true"><Plus /></el-icon>
                <span>选择图标</span>
              </button>
              <div class="logo-picker-actions">
                <el-button type="primary" plain size="small" @click="openLogoPicker">
                  {{ form.logo ? "更换图标" : "从图库选择" }}
                </el-button>
                <el-button v-if="form.logo" link type="danger" size="small" @click="clearLogo">
                  清除
                </el-button>
              </div>
            </div>
            <div class="logo-picker-tip">
              建议上传白底或透明背景的品牌 Logo，已选图标支持点击预览大图。
            </div>
          </div>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="mgmt-drawer-footer">
          <el-button :disabled="submitLoading" @click="requestCloseFormDrawer">取消</el-button>
          <el-button type="primary" :loading="submitLoading" @click="handleSubmit">提交</el-button>
        </div>
      </template>
    </el-drawer>

    <!-- OSS 图片选择组件弹窗 -->
    <el-dialog
      v-model="picModelFlag"
      width="min(1080px, 92vw)"
      title="选择品牌图标"
      append-to-body
      align-center
      :z-index="2600"
      modal-class="brand-oss-picker-modal"
      class="brand-oss-dialog"
      :show-close="true"
    >
      <ossManage
        ref="ossManageRef"
        :is-component="true"
        :initialize="picModelFlag"
        @callback="callbackSelected"
      />
    </el-dialog>

    <!-- 关联分类抽屉 -->
    <el-drawer
      v-model="categoryModalVisible"
      :title="categoryModalTitle"
      direction="rtl"
      size="min(520px, 92vw)"
      append-to-body
      :close-on-click-modal="false"
      :close-on-press-escape="!categorySubmitLoading"
      :show-close="!categorySubmitLoading"
      :before-close="handleCategoryDrawerBeforeClose"
      destroy-on-close
      class="mgmt-form-drawer brand-category-drawer"
    >
      <div class="category-drawer-content">
        <div class="category-toolbar">
          <el-input
            v-model="categoryKeyword"
            name="brand-category-keyword"
            autocomplete="off"
            aria-label="搜索分类名称"
            placeholder="搜索分类名称"
            clearable
            :prefix-icon="Search"
          />
          <div class="category-meta-bar">
            <span class="mgmt-total-count" aria-live="polite">
              已选 <span class="mgmt-total-num">{{ selectedCategoryIds.length }}</span> 个分类
            </span>
            <div class="category-quick-actions">
              <el-button link type="primary" size="small" @click="toggleCategoryExpandAll">
                {{ categoryExpandedAll ? "折叠全部" : "展开全部" }}
              </el-button>
              <span class="mgmt-op-split" aria-hidden="true">|</span>
              <el-button
                link
                type="danger"
                size="small"
                :disabled="selectedCategoryIds.length === 0"
                @click="clearSelectedCategories"
              >
                清空已选
              </el-button>
            </div>
          </div>
        </div>

        <div v-loading="categoryTreeLoading" class="category-tree-wrap">
          <el-tree
            ref="categoryTreeRef"
            :key="categoryTreeKey"
            :data="categoryTreeData"
            :props="{ label: 'title', children: 'children' }"
            node-key="id"
            show-checkbox
            :default-expand-all="categoryExpandedAll"
            :default-expanded-keys="defaultExpandedCategoryKeys"
            :default-checked-keys="selectedCategoryIds"
            :filter-node-method="filterCategoryNode"
            empty-text="未找到匹配的分类"
            @check="onCategoryTreeCheckChange"
          />
        </div>
      </div>
      <template #footer>
        <div class="mgmt-drawer-footer">
          <el-button :disabled="categorySubmitLoading" @click="requestCloseCategoryDrawer">取消</el-button>
          <el-button type="primary" :loading="categorySubmitLoading" @click="submitBrandCategory">
            提交关联
          </el-button>
        </div>
      </template>
    </el-drawer>
  </div>
</template>

<script setup>
import ListActionBar from "@/components/list-action-bar.vue";
import { ref, reactive, nextTick, watch, getCurrentInstance } from "vue";
import { useTable } from "@/utils/useTable";
import {
  getManagerBrandPage,
  addBrand,
  updateBrand,
  disableBrand,
  delBrand as delBrandApi,
  getCategoryTree,
  getBrandCategoryListData,
  saveBrandCategory,
} from "@/api/goods";
import ossManage from "@/views/sys/oss-manage/ossManage";
import { regular } from "@/utils";
import { ElMessage, ElMessageBox } from "element-plus";
import { Plus, Search } from "@element-plus/icons-vue";

defineOptions({ name: "brand" });

const { proxy } = getCurrentInstance();

const modalType = ref(0);
const modalVisible = ref(false);
const modalTitle = ref("");
const picModelFlag = ref(false);
const categoryModalVisible = ref(false);
const categoryModalTitle = ref("关联分类");
const categoryTreeLoading = ref(false);
const categoryTreeData = ref([]);
const categoryTreeKey = ref(0);
const categorySubmitLoading = ref(false);
const currentBrandId = ref("");
const selectedCategoryIds = ref([]);
const categoryKeyword = ref("");
const categoryExpandedAll = ref(false);
const defaultExpandedCategoryKeys = ref([]);

const form = ref({
  name: "",
  logo: "",
  deleteFlag: "",
});
const formValidate = reactive({
  name: [regular.REQUIRED, regular.VARCHAR20],
  logo: [regular.REQUIRED, regular.URL200],
});
const submitLoading = ref(false);
const brandInitialSnapshot = ref("");
const categoryInitialSnapshot = ref("");

function getBrandFormSnapshot() {
  return JSON.stringify({ name: form.value?.name || "", logo: form.value?.logo || "" });
}

function getCategoryIdsSnapshot(ids) {
  return JSON.stringify([...(ids || [])].map(String).sort());
}

function handleFormDrawerBeforeClose(done) {
  if (submitLoading.value) return;
  if (!brandInitialSnapshot.value || getBrandFormSnapshot() === brandInitialSnapshot.value) {
    done();
    return;
  }
  ElMessageBox.confirm("当前品牌表单有未保存的内容，确定关闭吗？", "提示", {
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

function handleCategoryDrawerBeforeClose(done) {
  if (categorySubmitLoading.value) return;
  if (
    categoryTreeLoading.value ||
    !categoryInitialSnapshot.value ||
    getCategoryIdsSnapshot(selectedCategoryIds.value) === categoryInitialSnapshot.value
  ) {
    done();
    return;
  }
  ElMessageBox.confirm("当前关联分类尚未保存，确定关闭吗？", "提示", {
    type: "warning",
    confirmButtonText: "确定关闭",
    cancelButtonText: "继续编辑",
  })
    .then(() => done())
    .catch(() => {});
}

function requestCloseCategoryDrawer() {
  handleCategoryDrawerBeforeClose(() => {
    categoryModalVisible.value = false;
  });
}

const searchFormRef = ref(null);
const formRef = ref(null);
const ossManageRef = ref(null);
const categoryTreeRef = ref(null);

watch(categoryKeyword, (val) => {
  categoryTreeRef.value?.filter(val);
});

const { loading, data, total, searchForm, getDataList, handleSearch, resetSearch } = useTable(
  getManagerBrandPage,
  {
    pageSize: 20,
    sort: "create_time",
    order: "desc",
    form: { name: "" },
  }
);

function openLogoPicker() {
  picModelFlag.value = true;
  nextTick(() => {
    if (ossManageRef.value) {
      ossManageRef.value.selectImage = true;
    }
  });
}

function callbackSelected(val) {
  picModelFlag.value = false;
  form.value.logo = val.url;
  nextTick(() => {
    formRef.value?.validateField?.("logo").catch(() => {});
  });
}

function clearLogo() {
  form.value.logo = "";
  nextTick(() => {
    formRef.value?.validateField?.("logo").catch(() => {});
  });
}

function buildCategoryTreeNodes(list) {
  if (!Array.isArray(list) || list.length === 0) return [];
  return list.map((item) => ({
    id: item.id,
    title: item.name,
    children: buildCategoryTreeNodes(item.children || []),
  }));
}

function collectExpandedAncestors(nodes, selectedSet, expandedSet) {
  let hasSelectedInSubtree = false;
  for (const node of nodes || []) {
    const childHasSelected = collectExpandedAncestors(node.children, selectedSet, expandedSet);
    if (childHasSelected) {
      expandedSet.add(node.id);
      hasSelectedInSubtree = true;
    }
    if (selectedSet.has(String(node.id))) {
      hasSelectedInSubtree = true;
    }
  }
  return hasSelectedInSubtree;
}

function filterCategoryNode(value, data) {
  if (!value) return true;
  return (data.title || "").toLowerCase().includes(value.trim().toLowerCase());
}

function toggleCategoryExpandAll() {
  categoryExpandedAll.value = !categoryExpandedAll.value;
  if (!categoryExpandedAll.value) {
    const expanded = new Set();
    collectExpandedAncestors(
      categoryTreeData.value,
      new Set((selectedCategoryIds.value || []).map(String)),
      expanded
    );
    defaultExpandedCategoryKeys.value = Array.from(expanded);
  }
  categoryTreeKey.value += 1;
  if (categoryKeyword.value) {
    nextTick(() => {
      categoryTreeRef.value?.filter(categoryKeyword.value);
    });
  }
}

function clearSelectedCategories() {
  selectedCategoryIds.value = [];
  categoryTreeRef.value?.setCheckedKeys([]);
}

async function openCategoryModal(row) {
  currentBrandId.value = row.id;
  categoryModalTitle.value = "关联分类 - " + (row.name || "");
  categoryKeyword.value = "";
  categoryExpandedAll.value = false;
  defaultExpandedCategoryKeys.value = [];
  categoryModalVisible.value = true;
  categoryTreeLoading.value = true;
  categoryTreeKey.value += 1;
  categoryTreeData.value = [];
  selectedCategoryIds.value = [];
  try {
    const [treeRes, bindRes] = await Promise.all([
      getCategoryTree(),
      getBrandCategoryListData(row.id),
    ]);
    const selectedIds = Array.isArray(bindRes?.result)
      ? bindRes.result
          .map((x) => (typeof x === "string" ? x : x && x.id))
          .filter(Boolean)
      : [];
    const treeNodes =
      treeRes && treeRes.success
        ? buildCategoryTreeNodes(treeRes.result || [])
        : [];
    const expanded = new Set();
    collectExpandedAncestors(treeNodes, new Set(selectedIds.map(String)), expanded);
    selectedCategoryIds.value = selectedIds;
    categoryInitialSnapshot.value = getCategoryIdsSnapshot(selectedIds);
    defaultExpandedCategoryKeys.value = Array.from(expanded);
    categoryTreeData.value = treeNodes;
    categoryTreeKey.value += 1;
  } finally {
    categoryTreeLoading.value = false;
  }
}

function onCategoryTreeCheckChange(_data, checkedInfo) {
  selectedCategoryIds.value = checkedInfo?.checkedKeys || [];
}

function submitBrandCategory() {
  if (!currentBrandId.value) return;
  categorySubmitLoading.value = true;
  saveBrandCategory(
    currentBrandId.value,
    (selectedCategoryIds.value || []).map((id) => String(id))
  )
    .then((res) => {
      if (res && res.success) {
        ElMessage.success("操作成功");
        categoryInitialSnapshot.value = getCategoryIdsSnapshot(selectedCategoryIds.value);
        categoryModalVisible.value = false;
      }
    })
    .finally(() => {
      categorySubmitLoading.value = false;
    });
}

function handleStatusSwitchChange(row, checked) {
  const disable = !checked;
  ElMessageBox.confirm(
    "您确认要" + (disable ? "禁用" : "启用") + "品牌 " + row.name + " ?",
    disable ? "确认禁用" : "确认启用",
    { type: "warning" }
  ).then(() => {
    return disableBrand(row.id, { disable }).then((res) => {
      if (res.success) {
        ElMessage.success("操作成功");
      }
      getDataList();
    });
  }).catch(() => {
    nextTick(() => proxy.$forceUpdate());
  });
}

function delBrand(row) {
  ElMessageBox.confirm("您确认要删除品牌 " + row.name + " ?", "确认删除", { type: "warning" }).then(() => {
    return delBrandApi(row.id).then((res) => {
      if (res.success) {
        ElMessage.success("品牌删除成功!");
        getDataList();
      }
    });
  }).catch(() => {});
}

function handleSubmit() {
  formRef.value.validate((valid) => {
    if (!valid) return;
    submitLoading.value = true;
    const isAdd = modalType.value === 0;
    if (isAdd) {
      delete form.value.id;
    }
    const req = isAdd ? addBrand(form.value) : updateBrand(form.value);
    req
      .then((res) => {
        if (res && res.success) {
          ElMessage.success("操作成功");
          brandInitialSnapshot.value = getBrandFormSnapshot();
          getDataList();
          modalVisible.value = false;
        }
      })
      .finally(() => {
        submitLoading.value = false;
      });
  });
}

function add() {
  modalType.value = 0;
  modalTitle.value = "添加品牌";
  form.value = {
    name: "",
    logo: "",
    deleteFlag: "",
  };
  brandInitialSnapshot.value = getBrandFormSnapshot();
  modalVisible.value = true;
  nextTick(() => {
    formRef.value?.clearValidate?.();
  });
}

function edit(v) {
  modalType.value = 1;
  modalTitle.value = "编辑品牌";
  const nextForm = JSON.parse(JSON.stringify(v));
  for (const attr in nextForm) {
    if (nextForm[attr] === null) {
      nextForm[attr] = "";
    }
  }
  form.value = nextForm;
  brandInitialSnapshot.value = getBrandFormSnapshot();
  modalVisible.value = true;
  nextTick(() => {
    formRef.value?.clearValidate?.();
  });
}
</script>

<style lang="scss" scoped>
.brand-manage-page {
  .custom-brand-table {
    .logo-box {
      width: 52px;
      height: 40px;
      margin: 0 auto;
      border: 1px solid var(--el-border-color-lighter);
      border-radius: 6px;
      background: var(--el-fill-color-light);
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;

      .brand-logo-img {
        width: 48px;
        height: 36px;
      }

      .logo-slot {
        font-size: 11px;
        color: var(--el-text-color-placeholder);
      }
    }
  }
}

.brand-logo-field {
  width: 100%;
}

.brand-logo-picker {
  display: flex;
  align-items: center;
  gap: 14px;
}

.logo-preview-box {
  width: 96px;
  height: 72px;
  border: 1px solid var(--el-border-color);
  border-radius: 6px;
  background: var(--el-fill-color-lighter);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  flex-shrink: 0;

  .dialog-logo-img {
    width: 100%;
    height: 100%;
    display: block;
  }

  .logo-err-text {
    font-size: 12px;
    color: var(--el-text-color-secondary);
  }
}

.logo-empty-trigger {
  width: 96px;
  height: 72px;
  border: 1px dashed var(--el-border-color);
  border-radius: 6px;
  background: var(--el-fill-color-blank);
  color: var(--el-text-color-secondary);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  font-size: 12px;
  cursor: pointer;
  flex-shrink: 0;
  transition: border-color 0.2s, color 0.2s;

  &:hover {
    border-color: var(--el-color-primary);
    color: var(--el-color-primary);
  }

  &:focus-visible {
    outline: 2px solid var(--el-color-primary, #409eff);
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
}

.logo-picker-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.logo-picker-tip {
  margin-top: 8px;
  font-size: 12px;
  line-height: 1.5;
  color: var(--el-text-color-secondary);
}

.category-drawer-content {
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.category-toolbar {
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex-shrink: 0;
}

.category-meta-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.category-quick-actions {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.category-tree-wrap {
  position: relative;
  flex: 1;
  min-height: 0;
  overflow: auto;
  overscroll-behavior: contain;
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 6px;
  padding: 10px;
}
</style>

<style lang="scss">
.brand-oss-picker-modal {
  z-index: 2600 !important;
}

.brand-form-drawer .el-drawer__body {
  overscroll-behavior: contain;
}

.brand-oss-dialog {
  .el-dialog__body {
    max-height: 76vh;
    overflow-y: auto;
    overscroll-behavior: contain;
  }
}

.brand-category-drawer {
  .el-drawer__body {
    overflow: hidden;
  }
}
</style>
