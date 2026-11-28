<template>
  <div class="search parameter-edit-page">
    <el-card shadow="never">
      <div class="page-header">
        <h2 class="page-header-title">
          {{ modalType === 1 ? "编辑商品参数" : "添加商品参数" }}
        </h2>
        <el-button @click="back">返回列表</el-button>
      </div>

      <el-form
        ref="formRef"
        :model="form"
        label-width="100px"
        :rules="formValidate"
        class="parameter-form"
        scroll-to-error
        @submit.prevent="handleSubmit"
      >
        <el-form-item label="参数名称" prop="paramName">
          <el-input
            v-model="form.paramName"
            name="param-edit-name"
            autocomplete="off"
            maxlength="5"
            show-word-limit
            placeholder="请输入参数名称（最多5字）"
            clearable
            style="width: 100%; max-width: 520px"
          />
        </el-form-item>
        <el-form-item label="是否必填" prop="required">
          <el-radio-group v-model="form.required">
            <el-radio :value="0">否</el-radio>
            <el-radio :value="1">是</el-radio>
          </el-radio-group>
          <span class="field-hint">商品发布时参数是否必填</span>
        </el-form-item>
        <el-form-item label="是否索引" prop="isIndex">
          <el-radio-group v-model="form.isIndex">
            <el-radio :value="0">否</el-radio>
            <el-radio :value="1">是</el-radio>
          </el-radio-group>
          <span class="field-hint">
            开启索引后，用户可通过该参数筛选商品，不影响商详页的参数展示
          </span>
        </el-form-item>
        <el-form-item label="排序" prop="sort">
          <el-input-number v-model="form.sort" :min="0" style="width: 200px" />
          <span class="field-hint">数值越小越靠前</span>
        </el-form-item>
        <el-form-item label="参数值" prop="options">
          <div class="options-editor">
            <el-table :data="form.options" border size="small" style="width: 100%">
              <el-table-column label="参数值" min-width="260">
                <template #default="{ row, $index }">
                  <el-input
                    v-if="row"
                    v-model="form.options[$index].value"
                    :name="`param-option-${$index}`"
                    autocomplete="off"
                    :aria-label="`参数值第 ${$index + 1} 项`"
                    placeholder="请输入参数值"
                    clearable
                    @blur="touchOptionsValidate"
                  />
                </template>
              </el-table-column>
              <el-table-column label="操作" width="90" align="center">
                <template #default="{ row, $index }">
                  <el-button
                    v-if="row"
                    link
                    type="danger"
                    class="mgmt-action-link"
                    :disabled="form.options.length <= 1"
                    @click="removeOptionRow($index)"
                  >
                    删除
                  </el-button>
                </template>
              </el-table-column>
            </el-table>
            <div class="options-editor__footer">
              <el-button plain @click="addOptionRow">新增参数值</el-button>
              <span
                class="options-length-tip mgmt-tabular"
                :class="{ 'is-over': optionsJoinedLength > 255 }"
                aria-live="polite"
              >
                有效值 {{ normalizedOptionsList.length }} 个 · 合并长度 {{ optionsJoinedLength }} / 255
              </span>
            </div>
          </div>
        </el-form-item>
        <el-form-item label="关联分类" prop="categoryIds">
          <div class="category-picker-field">
            <div class="category-picker-trigger">
              <el-button @click="openCategoryModal">选择分类</el-button>
              <span class="field-hint" aria-live="polite">
                已选择 <strong class="mgmt-total-num">{{ (form.categoryIds || []).length }}</strong> 个分类
              </span>
            </div>
            <div v-if="selectedCategoryNames.length > 0" class="selected-category-tags">
              <el-tag
                v-for="name in selectedCategoryNames.slice(0, 12)"
                :key="name"
                size="small"
                effect="light"
                type="info"
              >
                {{ name }}
              </el-tag>
              <el-tag
                v-if="selectedCategoryNames.length > 12"
                size="small"
                effect="plain"
                type="info"
              >
                +{{ selectedCategoryNames.length - 12 }} 个
              </el-tag>
            </div>
          </div>
        </el-form-item>
        <el-form-item class="form-footer-item">
          <el-button @click="back">返回</el-button>
          <el-button type="primary" :loading="submitLoading" @click="handleSubmit">保存</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-drawer
      v-model="categoryModalVisible"
      :title="categoryModalTitle"
      direction="rtl"
      size="min(520px, 92vw)"
      append-to-body
      :close-on-click-modal="false"
      destroy-on-close
      class="mgmt-form-drawer param-category-drawer"
    >
      <div class="category-drawer-content">
        <div class="category-toolbar">
          <el-input
            v-model="categoryKeyword"
            name="param-category-keyword"
            autocomplete="off"
            aria-label="搜索分类名称"
            placeholder="搜索分类名称"
            clearable
            :prefix-icon="Search"
          />
          <div class="category-meta-bar">
            <span class="mgmt-total-count" aria-live="polite">
              已选 <span class="mgmt-total-num">{{ draftCategoryIds.length }}</span> 个分类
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
                :disabled="draftCategoryIds.length === 0"
                @click="clearDraftCategories"
              >
                清空已选
              </el-button>
            </div>
          </div>
        </div>

        <div v-loading="categoryTreeLoading" class="category-tree-wrap">
          <el-tree
            ref="categoryTree"
            :key="categoryTreeKey"
            :data="categoryTreeData"
            :props="{ label: 'title', children: 'children' }"
            node-key="id"
            show-checkbox
            :default-expand-all="categoryExpandedAll"
            :default-expanded-keys="defaultExpandedCategoryKeys"
            :default-checked-keys="draftCategoryIds"
            :filter-node-method="filterCategoryNode"
            empty-text="未找到匹配的分类"
            @check="onCategoryTreeCheckChange"
          />
        </div>
      </div>
      <template #footer>
        <div class="mgmt-drawer-footer">
          <el-button @click="categoryModalVisible = false">取消</el-button>
          <el-button type="primary" @click="confirmCategorySelection">确定</el-button>
        </div>
      </template>
    </el-drawer>
  </div>
</template>

<script setup>
import { computed, nextTick, onMounted, onBeforeUnmount, reactive, ref, watch } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import {
  getCategoryTree,
  getGoodsParamsDetail,
  insertGoodsParams,
  updateGoodsParams,
} from "@/api/goods";
import { regular } from "@/utils";
import { ElMessage, ElMessageBox } from "element-plus";
import { Search } from "@element-plus/icons-vue";

defineOptions({ name: "parameterEdit" });

const route = useRoute();
const router = useRouter();

const getOptionText = (value) => {
  if (value && typeof value === "object") return value.value;
  return value;
};

const normalizeOptions = (value) => {
  const arr = Array.isArray(value)
    ? value
    : typeof value === "string"
      ? value.split(",")
      : [];
  const cleaned = arr
    .map((x) => String(getOptionText(x) ?? "").trim())
    .filter((x) => x.length > 0);
  return Array.from(new Set(cleaned));
};

const validateOptions = (rule, value, callback) => {
  const arr = Array.isArray(value)
    ? value
    : typeof value === "string"
      ? value.split(",")
      : [];
  const options = normalizeOptions(arr);
  if (options.length === 0) {
    callback(new Error("请填写参数值"));
    return;
  }
  const joined = options.join(",");
  if (!/^.{1,255}$/.test(joined)) {
    callback(new Error("超出最大长度限制"));
    return;
  }
  callback();
};

const normalize01 = (value, fallback = 0) => {
  const n = Number(value);
  if (n === 0 || n === 1) return n;
  return fallback;
};

const buildSpringFormPayload = (payload) => {
  const out = {};
  if (payload && payload.id !== undefined && payload.id !== null && String(payload.id)) {
    out.id = String(payload.id);
  }
  out.paramName = payload && payload.paramName !== undefined && payload.paramName !== null ? String(payload.paramName) : "";
  out.options = payload && payload.options !== undefined && payload.options !== null ? String(payload.options) : "";
  out.required = payload ? Number(payload.required) : 0;
  out.isIndex = payload ? Number(payload.isIndex) : 0;
  out.sort = payload ? Number(payload.sort) : 0;

  const categoryList = payload && Array.isArray(payload.categoryParameterList) ? payload.categoryParameterList : [];
  const categoryIds = categoryList
    .map((x) => (x && x.categoryId !== undefined && x.categoryId !== null ? String(x.categoryId) : ""))
    .filter((x) => x.length > 0);
  categoryIds.forEach((categoryId, index) => {
    out[`categoryParameterList[${index}].categoryId`] = categoryId;
  });
  return out;
};

const validateRadioRequired = (message) => (rule, value, callback) => {
  const n = normalize01(value, NaN);
  if (!(n === 0 || n === 1)) {
    callback(new Error(message));
    return;
  }
  callback();
};

const toStringArray = (arr) => {
  if (!Array.isArray(arr)) return [];
  return arr.map((x) => String(x)).filter((x) => x.length > 0);
};

const cacheKey = (id) => `goods-parameter-edit:${id}`;

const buildCategoryIdNameMap = (list, map) => {
  if (!Array.isArray(list) || list.length === 0) return;
  list.forEach((item) => {
    if (!item) return;
    const id = item.id !== undefined && item.id !== null ? String(item.id) : "";
    if (id) map[id] = item.name;
    buildCategoryIdNameMap(item.children || [], map);
  });
};

const buildFormState = (source, parameterId) => {
  const opts = normalizeOptions(source?.options);
  const options = opts.length > 0 ? opts.map((x) => ({ value: x })) : [{ value: "" }];
  const categoryList = Array.isArray(source?.categoryParameterList)
    ? source.categoryParameterList
    : [];
  const categoryIds = toStringArray(
    categoryList.map((x) => x && x.categoryId).filter(Boolean)
  );
  const formState = {
    paramName: source?.paramName || "",
    options,
    required: normalize01(source?.required, 0),
    isIndex: normalize01(source?.isIndex, 0),
    sort: Number(source?.sort ?? 0) || 0,
    categoryIds,
  };
  const id = source?.id || parameterId;
  if (id) formState.id = id;
  return formState;
};

const formRef = ref(null);
const categoryTree = ref(null);

const submitLoading = ref(false);
const savedSnapshot = ref("");
const modalType = ref(0);
const categoryModalVisible = ref(false);
const categoryModalTitle = ref("关联分类");
const categoryTreeLoading = ref(false);
const categoryTreeData = ref([]);
const categoryTreeSource = ref([]);
const categoryIdNameMap = ref({});
const categoryTreeKey = ref(0);
const selectedCategoryIds = ref([]);
const draftCategoryIds = ref([]);
const categoryKeyword = ref("");
const categoryExpandedAll = ref(false);
const defaultExpandedCategoryKeys = ref([]);
const form = ref({
  paramName: "",
  options: [{ value: "" }],
  required: 0,
  isIndex: 0,
  sort: 0,
  categoryIds: [],
});
const formValidate = reactive({
  paramName: [regular.REQUIRED, regular.VARCHAR5],
  options: [{ required: true, validator: validateOptions, trigger: "change" }],
  required: [{ required: true, validator: validateRadioRequired("请选择是否必填"), trigger: "change" }],
  isIndex: [{ required: true, validator: validateRadioRequired("请选择是否索引"), trigger: "change" }],
  sort: [regular.REQUIRED, regular.INTEGER],
  categoryIds: [
    {
      type: "array",
      required: true,
      min: 1,
      message: "请选择关联分类",
      trigger: "change",
    },
  ],
});

const id = computed(() =>
  route.query && route.query.id ? String(route.query.id) : ""
);
const normalizedOptionsList = computed(() => normalizeOptions(form.value?.options));
const optionsJoinedLength = computed(() => normalizedOptionsList.value.join(",").length);

const selectedCategoryNames = computed(() => {
  if (!Array.isArray(categoryTreeSource.value) || categoryTreeSource.value.length === 0) return [];
  const selectedSet = new Set(toStringArray(selectedCategoryIds.value));
  const isSelected = (node) => {
    if (!node) return false;
    const nodeId = node.id !== undefined && node.id !== null ? String(node.id) : "";
    if (nodeId && selectedSet.has(nodeId)) return true;
    const children = Array.isArray(node.children) ? node.children : [];
    if (children.length === 0) return false;
    return children.every(isSelected);
  };
  const collect = (node, out) => {
    if (!node) return;
    if (isSelected(node)) {
      if (node.name) out.push(node.name);
      return;
    }
    const children = Array.isArray(node.children) ? node.children : [];
    children.forEach((c) => collect(c, out));
  };
  const names = [];
  categoryTreeSource.value.forEach((n) => collect(n, names));
  return names;
});

watch(categoryKeyword, (val) => {
  categoryTree.value?.filter(val);
});

watch(
  () => form.value.required,
  (val) => {
    const n = normalize01(val, 0);
    if (val !== n) form.value.required = n;
  }
);
watch(
  () => form.value.isIndex,
  (val) => {
    const n = normalize01(val, 0);
    if (val !== n) form.value.isIndex = n;
  }
);

function isFormDirty() {
  return Boolean(savedSnapshot.value && JSON.stringify(form.value) !== savedSnapshot.value);
}
function handleBeforeUnload(event) {
  if (!isFormDirty()) return;
  event.preventDefault();
  event.returnValue = "";
}
onBeforeRouteLeave((to, from, next) => {
  if (!isFormDirty()) {
    next();
    return;
  }
  ElMessageBox.confirm("当前参数配置有未保存的修改，确定离开吗？", "提示", {
    type: "warning",
    confirmButtonText: "确定离开",
    cancelButtonText: "继续编辑",
  })
    .then(() => next())
    .catch(() => next(false));
});

function back() {
  router.push({ name: "goods-parameter" });
}
function syncCategoryIds(ids) {
  const categoryIds = toStringArray(ids);
  selectedCategoryIds.value = categoryIds;
  if (!form.value) form.value = {};
  form.value.categoryIds = categoryIds;
}
function touchOptionsValidate() {
  nextTick(() => {
    const formEl = formRef.value;
    if (formEl && typeof formEl.validateField === "function") {
      // validateField rejects on failure; catch to avoid dev-server [object Object] overlay
      formEl.validateField("options", () => {});
    }
  });
}
function addOptionRow() {
  if (!Array.isArray(form.value.options)) form.value.options = [];
  form.value.options.push({ value: "" });
}
function removeOptionRow(index) {
  if (!Array.isArray(form.value.options) || form.value.options.length <= 1) return;
  form.value.options.splice(index, 1);
  touchOptionsValidate();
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
      new Set(toStringArray(draftCategoryIds.value)),
      expanded
    );
    defaultExpandedCategoryKeys.value = Array.from(expanded);
  }
  categoryTreeKey.value += 1;
  if (categoryKeyword.value) {
    nextTick(() => {
      categoryTree.value?.filter(categoryKeyword.value);
    });
  }
}
function clearDraftCategories() {
  draftCategoryIds.value = [];
  categoryTree.value?.setCheckedKeys([]);
}
function buildCategoryTreeNodes(list) {
  if (!Array.isArray(list) || list.length === 0) return [];
  return list.map((item) => ({
    id: item.id,
    title: item.name,
    children: buildCategoryTreeNodes(item.children || []),
  }));
}
async function loadDetail(parameterId) {
  if (!parameterId) return;
  const res = await getGoodsParamsDetail(parameterId).catch(() => null);
  if (!(res && res.success && res.result)) return;
  const dto = res.result;
  form.value = buildFormState(dto, parameterId);
  selectedCategoryIds.value = [...form.value.categoryIds];
  savedSnapshot.value = JSON.stringify(form.value);
}
async function openCategoryModal() {
  categoryKeyword.value = "";
  categoryExpandedAll.value = false;
  draftCategoryIds.value = [...toStringArray(selectedCategoryIds.value)];
  categoryModalVisible.value = true;
  categoryTreeLoading.value = true;
  categoryTreeKey.value += 1;
  try {
    if (!Array.isArray(categoryTreeSource.value) || categoryTreeSource.value.length === 0) {
      const treeRes = await getCategoryTree();
      categoryTreeSource.value = treeRes && treeRes.success ? treeRes.result || [] : [];
      const map = {};
      buildCategoryIdNameMap(categoryTreeSource.value, map);
      categoryIdNameMap.value = map;
    }
    const treeNodes = buildCategoryTreeNodes(categoryTreeSource.value || []);
    const expanded = new Set();
    collectExpandedAncestors(treeNodes, new Set(draftCategoryIds.value), expanded);
    defaultExpandedCategoryKeys.value = Array.from(expanded);
    categoryTreeData.value = treeNodes;
    categoryTreeKey.value += 1;
  } finally {
    categoryTreeLoading.value = false;
  }
}
function onCategoryTreeCheckChange(_data, checkedInfo) {
  draftCategoryIds.value = toStringArray(checkedInfo?.checkedKeys || []);
}
function confirmCategorySelection() {
  syncCategoryIds(draftCategoryIds.value);
  categoryModalVisible.value = false;
  nextTick(() => {
    const formEl = formRef.value;
    if (formEl && typeof formEl.validateField === "function") {
      formEl.validateField("categoryIds", () => {});
    }
  });
}
function initForm() {
  if (id.value) {
    modalType.value = 1;
    const cached = window.sessionStorage.getItem(cacheKey(id.value));
    if (cached) {
      try {
        const row = JSON.parse(cached);
        form.value = buildFormState(row, row.id);
        selectedCategoryIds.value = [...form.value.categoryIds];
      } catch (e) {
        modalType.value = 0;
      }
    }
    loadDetail(String(id.value));
  } else {
    modalType.value = 0;
    if (!Array.isArray(form.value.options) || form.value.options.length === 0) {
      form.value.options = [{ value: "" }];
    }
    syncCategoryIds([]);
    savedSnapshot.value = JSON.stringify(form.value);
  }
}
function handleSubmit() {
  if (submitLoading.value) return;
  formRef.value.validate((valid) => {
    if (!valid) return;
    submitLoading.value = true;
    const options = normalizeOptions(form.value.options);
    const categoryIds = toStringArray(form.value.categoryIds);
    const payload = {
      ...form.value,
      options: options.join(","),
      required: Number(form.value.required),
      isIndex: Number(form.value.isIndex),
      sort: Number(form.value.sort || 0),
      categoryParameterList: categoryIds.map((categoryId) => ({ categoryId })),
    };
    if (modalType.value === 0) {
      delete payload.id;
      insertGoodsParams(buildSpringFormPayload(payload))
        .then((res) => {
          if (!(res && res.success)) return;
          savedSnapshot.value = JSON.stringify(form.value);
          ElMessage.success("操作成功");
          back();
        })
        .finally(() => {
          submitLoading.value = false;
        });
    } else {
      updateGoodsParams(buildSpringFormPayload(payload))
        .then((res) => {
          if (!(res && res.success)) return;
          savedSnapshot.value = JSON.stringify(form.value);
          ElMessage.success("操作成功");
          back();
        })
        .finally(() => {
          submitLoading.value = false;
        });
    }
  });
}

onMounted(() => {
  window.addEventListener("beforeunload", handleBeforeUnload);
  getCategoryTree().then((res) => {
    if (res && res.success) {
      categoryTreeSource.value = res.result || [];
      const map = {};
      buildCategoryIdNameMap(categoryTreeSource.value, map);
      categoryIdNameMap.value = map;
    }
  });
  initForm();
});

onBeforeUnmount(() => {
  window.removeEventListener("beforeunload", handleBeforeUnload);
});
</script>

<style lang="scss" scoped>
.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 16px;
  margin-bottom: 20px;
  border-bottom: 1px solid var(--el-border-color-lighter);
}

.page-header-title {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: var(--el-text-color-primary);
  text-wrap: balance;
}

.parameter-form {
  max-width: 780px;
}

.field-hint {
  margin-left: 12px;
  font-size: 12px;
  color: var(--el-text-color-secondary);
}

.options-editor {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 520px;
}

.options-editor__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 10px;
}

.options-length-tip {
  font-size: 12px;
  color: var(--el-text-color-secondary);

  &.is-over {
    color: var(--el-color-danger);
    font-weight: 500;
  }
}

.category-picker-field {
  width: 100%;
  max-width: 520px;
}

.category-picker-trigger {
  display: flex;
  align-items: center;
}

.selected-category-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
}

.form-footer-item {
  margin-top: 24px;
  margin-bottom: 0;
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
.param-category-drawer {
  .el-drawer__body {
    overflow: hidden;
  }
}
</style>
