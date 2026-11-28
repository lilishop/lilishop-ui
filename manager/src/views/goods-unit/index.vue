<template>
  <div class="search goods-unit-page">
    <el-card shadow="never" class="table-card">
      <list-action-bar>
        <el-button type="primary" @click="add">添加计量单位</el-button>
        <el-button :disabled="selectCount === 0" @click="delAll">批量删除</el-button>
        <template #right>
          <span class="mgmt-total-count" aria-live="polite">
            <template v-if="selectCount > 0">
              已选 <strong class="mgmt-total-num">{{ selectCount }}</strong> 项 ·
            </template>
            共 <strong class="mgmt-total-num">{{ total }}</strong> 个单位
          </span>
        </template>
      </list-action-bar>

      <el-table
        ref="table"
        v-loading="loading"
        border
        stripe
        :data="data"
        empty-text="暂无计量单位"
        style="width: 100%"
        row-key="id"
        @selection-change="changeSelect"
      >
        <el-table-column type="selection" width="52" align="center" />
        <el-table-column prop="name" label="计量单位" min-width="140" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row" class="mgmt-cell-primary">{{ row.name || "-" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="createBy" label="操作人" min-width="140" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row">{{ row.createBy || "-" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="180" align="center">
          <template #default="{ row }">
            <span class="mgmt-time-text mgmt-tabular">{{ (row && row.createTime) || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="updateTime" label="更新时间" width="180" align="center">
          <template #default="{ row }">
            <span class="mgmt-time-text mgmt-tabular">{{ (row && row.updateTime) || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="144" align="center" fixed="right">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-row-actions">
              <el-button link type="primary" class="mgmt-action-link" @click="edit(row)">修改</el-button>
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
      :title="modalMode === 'add' ? '添加计量单位' : '编辑计量单位'"
      width="min(440px, 92vw)"
      append-to-body
      align-center
      :close-on-click-modal="false"
      :close-on-press-escape="!submitLoading"
      :show-close="!submitLoading"
      :before-close="handleDialogBeforeClose"
      class="goods-unit-dialog"
      destroy-on-close
    >
      <el-form
        ref="formRef"
        :model="form"
        label-width="88px"
        :rules="formValidate"
        scroll-to-error
        @submit.prevent="handleSubmit"
      >
        <el-form-item label="计量单位" prop="name">
          <el-input
            v-model="form.name"
            name="goods-unit-name"
            autocomplete="off"
            maxlength="5"
            show-word-limit
            placeholder="请输入计量单位（最多5字）"
            clearable
          />
          <div class="unit-form-tip">常用示例：件、盒、瓶、箱、套、kg，最多 5 个字符</div>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button :disabled="submitLoading" @click="requestCloseDialog">取消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="handleSubmit">提交</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import ListActionBar from "@/components/list-action-bar.vue";
import { ref, reactive, nextTick, onMounted } from "vue";
import {
  addGoodsUnit,
  getGoodsUnitPage,
  updateGoodsUnit,
  delGoodsUnit,
} from "@/api/index";
import { regular } from "@/utils";
import { Message, Modal } from "@/utils/message";
import { ElMessageBox } from "element-plus";

defineOptions({ name: "goods-unit" });

const loading = ref(true);
const modalVisible = ref(false);
const modalMode = ref("add");
const searchForm = reactive({
  pageNumber: 1,
  pageSize: 20,
  sort: "createTime",
  order: "desc",
  name: "",
});
const form = ref({
  name: "",
});
const validateUnitName = (_rule, value, callback) => {
  if (!value || !String(value).trim()) {
    callback(new Error("请输入计量单位"));
    return;
  }
  callback();
};
const formValidate = reactive({
  name: [{ required: true, validator: validateUnitName, trigger: "blur" }, regular.VARCHAR5],
});
const submitLoading = ref(false);
const selectList = ref([]);
const selectCount = ref(0);
const data = ref([]);
const total = ref(0);

const table = ref(null);
const formRef = ref(null);
const initialUnitName = ref("");

// 未在 data 中声明、原代码直接挂载到 this 上的字段
let id = null;

function handleDialogBeforeClose(done) {
  if (submitLoading.value) return;
  if (String(form.value.name || "") === initialUnitName.value) {
    done();
    return;
  }
  ElMessageBox.confirm("当前输入尚未保存，确定关闭吗？", "提示", {
    type: "warning",
    confirmButtonText: "确定关闭",
    cancelButtonText: "继续编辑",
  })
    .then(() => done())
    .catch(() => {});
}

function requestCloseDialog() {
  handleDialogBeforeClose(() => {
    modalVisible.value = false;
  });
}

function init() {
  getDataList();
}
function changePage(v) {
  searchForm.pageNumber = v;
  getDataList();
  clearSelectAll();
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
function clearSelectAll() {
  table.value?.clearSelection();
}
function changeSelect(e) {
  selectList.value = e;
  selectCount.value = e.length;
}
function getDataList() {
  loading.value = true;
  getGoodsUnitPage(searchForm)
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
function handleSubmit() {
  if (submitLoading.value) return;
  formRef.value?.validate((valid) => {
    if (!valid) return;
    const trimmedName = String(form.value.name || "").trim();
    form.value.name = trimmedName;
    submitLoading.value = true;
    const isAdd = modalMode.value === "add";
    if (isAdd) {
      if (data.value.find((item) => item.name == trimmedName)) {
        Message.error("请勿添加重复计量单位！");
        submitLoading.value = false;
        return;
      }
      delete form.value.id;
    }
    const req = isAdd ? addGoodsUnit(form.value) : updateGoodsUnit(id, form.value);
    req
      .then((res) => {
        if (res && res.success) {
          Message.success("操作成功");
          initialUnitName.value = trimmedName;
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
  id = null;
  modalMode.value = "add";
  form.value = { name: "" };
  initialUnitName.value = "";
  modalVisible.value = true;
  nextTick(() => {
    formRef.value?.clearValidate?.();
  });
}
function edit(v) {
  id = v.id;
  modalMode.value = "edit";
  form.value = { name: v.name || "" };
  initialUnitName.value = form.value.name;
  modalVisible.value = true;
  nextTick(() => {
    formRef.value?.clearValidate?.();
  });
}
function remove(v) {
  Modal.confirm({
    title: "确认删除",
    content: `您确认要删除“${v.name}”吗？`,
    loading: true,
    onOk: () => {
      delGoodsUnit(v.id)
        .then((res) => {
          if (res && res.success) {
            Message.success("操作成功");
            getDataList();
          }
        })
        .catch(() => {})
        .finally(() => {
          Modal.remove();
        });
    },
  });
}
function delAll() {
  if (selectCount.value <= 0) {
    Message.warning("您还未选择要删除的数据");
    return;
  }
  Modal.confirm({
    title: "确认删除",
    content: `您确认要删除所选的 ${selectCount.value} 条数据吗？`,
    loading: true,
    onOk: () => {
      let ids = "";
      selectList.value.forEach(function (e) {
        ids += e.id + ",";
      });
      ids = ids.substring(0, ids.length - 1);
      delGoodsUnit(ids)
        .then((res) => {
          if (res && res.success) {
            Message.success("操作成功");
            clearSelectAll();
            getDataList();
          }
        })
        .catch(() => {})
        .finally(() => {
          Modal.remove();
        });
    },
  });
}

onMounted(() => {
  init();
});
</script>

<style lang="scss" scoped>
.unit-form-tip {
  width: 100%;
  margin-top: 6px;
  font-size: 12px;
  line-height: 1.5;
  color: var(--el-text-color-secondary);
}
</style>

<style lang="scss">
.goods-unit-dialog .el-dialog__body {
  overscroll-behavior: contain;
}
</style>
