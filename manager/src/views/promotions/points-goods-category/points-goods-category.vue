<template>
  <div class="search">
    <el-card shadow="never">
      <list-action-bar>
        <el-button type="primary" @click="addParent">添加积分商品分类</el-button>
        <template #right>
          <span class="mgmt-total-count">
            共 <span class="mgmt-total-num">{{ formatInteger(total) }}</span> 个分类
          </span>
        </template>
      </list-action-bar>

      <el-table
        v-loading="loading"
        :data="tableData"
        row-key="id"
        border
        stripe
        default-expand-all
        empty-text="暂无积分商品分类"
        :tree-props="{ children: 'children' }"
        style="width: 100%"
      >
        <el-table-column prop="name" label="分类名称" min-width="240" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row" class="mgmt-cell-primary">{{ row.name || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="排序值" width="120" align="right">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-num-text">{{ formatInteger(row.sortOrder ?? 0) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="144" align="right" fixed="right">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-row-actions">
              <el-button link type="primary" class="mgmt-action-link" @click="edit(row)">编辑</el-button>
              <span class="mgmt-op-split" aria-hidden="true">|</span>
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

    <el-dialog
      v-model="modalVisible"
      :title="modalTitle"
      width="440px"
      append-to-body
      align-center
      :close-on-click-modal="false"
      destroy-on-close
    >
      <el-form
        ref="formRef"
        :model="formAdd"
        label-width="92px"
        :rules="formValidate"
        @submit.prevent="Submit"
      >
        <el-form-item label="分类名称" prop="name">
          <el-input
            v-model="formAdd.name"
            placeholder="请输入分类名称"
            maxlength="20"
            show-word-limit
            clearable
            @keyup.enter="Submit"
          />
        </el-form-item>
        <el-form-item label="排序值" prop="sortOrder">
          <el-input-number v-model="formAdd.sortOrder" :min="0" style="width: 180px" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="modalVisible = false">取消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="Submit">提交</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { nextTick, onMounted, reactive, ref } from "vue";
import ListActionBar from "@/components/list-action-bar.vue";
import {
  getPointsGoodsCategoryList,
  addPointsGoodsCategory,
  updatePointsGoodsCategory,
  deletePointsGoodsCategoryById,
} from "@/api/promotion";
import { formatInteger } from "@/utils/formatters";
import { Message, Modal } from "@/utils/message";

defineOptions({ name: "pointsGoodsCategory" });

const buildDefaultFormAdd = () => ({
  parentId: 0,
  name: "",
  deleteFlag: 0,
  level: 0,
  sortOrder: 1,
});

const formRef = ref(null);

const submitLoading = ref(false);
const loading = ref(false);
const modalType = ref(0);
const modalVisible = ref(false);
const modalTitle = ref("");
const searchForm = reactive({
  pageNumber: 1,
  pageSize: 20,
  sort: "sortOrder",
  order: "asc",
});
const formAdd = ref(buildDefaultFormAdd());
const validateCategoryName = (_rule, value, callback) => {
  if (!value || !String(value).trim()) {
    callback(new Error("商品分类名称不能为空"));
    return;
  }
  callback();
};
const formValidate = reactive({
  name: [{ required: true, validator: validateCategoryName, trigger: "blur" }],
});
const tableData = ref([]);
const total = ref(0);

function init() {
  getAllList();
}
function edit(v) {
  modalType.value = 1;
  modalTitle.value = "编辑积分商品分类";
  formAdd.value = {
    ...buildDefaultFormAdd(),
    id: v.id,
    name: v.name,
    sortOrder: v.sortOrder,
  };
  modalVisible.value = true;
  nextTick(() => {
    formRef.value?.clearValidate?.();
  });
}
function addParent() {
  modalType.value = 0;
  modalTitle.value = "添加积分商品分类";
  formAdd.value = buildDefaultFormAdd();
  modalVisible.value = true;
  nextTick(() => {
    formRef.value?.clearValidate?.();
  });
}
function Submit() {
  formRef.value?.validate((valid) => {
    if (!valid) return;
    formAdd.value.name = String(formAdd.value.name || "").trim();
    submitLoading.value = true;
    const isAdd = modalType.value === 0;
    if (isAdd) {
      delete formAdd.value.id;
    }
    const req = isAdd
      ? addPointsGoodsCategory(formAdd.value)
      : updatePointsGoodsCategory(formAdd.value);
    req
      .then((res) => {
        if (res && res.success) {
          Message.success(isAdd ? "添加成功" : "修改成功");
          getAllList();
          modalVisible.value = false;
          formAdd.value = buildDefaultFormAdd();
        }
      })
      .finally(() => {
        submitLoading.value = false;
      });
  });
}
function remove(v) {
  Modal.confirm({
    title: "确认删除",
    content: "您确认要删除 " + v.name + " ?",
    loading: true,
    onOk: () => {
      deletePointsGoodsCategoryById(v.id).then((res) => {
        Modal.remove();
        if (res.success) {
          Message.success("操作成功");
          getAllList();
        }
      });
    },
  });
}
function getAllList() {
  loading.value = true;
  getPointsGoodsCategoryList(searchForm)
    .then((res) => {
      if (res.success) {
        const records = res.result.records || [];
        const sortFn = (a, b) => (a.sortOrder || 0) - (b.sortOrder || 0);
        const sortRecursively = (list = []) => {
          list.sort(sortFn);
          list.forEach((item) => {
            if (Array.isArray(item.children) && item.children.length) {
              sortRecursively(item.children);
            }
          });
          return list;
        };
        tableData.value = sortRecursively(records);
        total.value = res.result.total || 0;
      }
    })
    .finally(() => {
      loading.value = false;
    });
}
function changePage(v) {
  searchForm.pageNumber = v;
  getAllList();
}
function changePageSize(v) {
  searchForm.pageNumber = 1;
  searchForm.pageSize = v;
  getAllList();
}

onMounted(() => {
  init();
});
</script>

<style scoped>
.link-text {
  color: #409eff;
  cursor: pointer;
  text-decoration: none;
}
.op-split {
  margin: 0 8px;
  color: #dcdee2;
}
.mb_10 {
  margin-bottom: 10px;
}
.mt_10 {
  margin-top: 10px;
}
</style>
