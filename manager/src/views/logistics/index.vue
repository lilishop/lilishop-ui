<template>
  <div class="search">
    <el-card shadow="never">
      <ListActionBar>
        <el-button type="primary" @click="add">添加</el-button>
        <template #right>
          <span class="mgmt-total-count">
            共 <span class="mgmt-total-num">{{ formatInteger(total) }}</span> 条
          </span>
        </template>
      </ListActionBar>

      <el-table
        ref="table"
        v-loading="loading"
        border
        stripe
        :data="data"
        empty-text="暂无物流公司"
        style="width: 100%"
      >
        <el-table-column label="物流公司名称" min-width="160" show-overflow-tooltip>
          <template #default="{ row }">
            <span class="mgmt-cell-primary">{{ row?.name || "-" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="物流公司编码" min-width="150" show-overflow-tooltip>
          <template #default="{ row }">
            <span class="mgmt-sn-primary mgmt-tabular">{{ row?.code || "-" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="状态" width="130" align="center">
          <template #default="{ row }">
            <el-switch
              v-if="row"
              v-model="row.switch"
              :aria-label="`切换${row.name || '物流公司'}启用状态`"
              inline-prompt
              active-text="开启"
              inactive-text="禁用"
              @change="changeSwitch(row)"
            />
          </template>
        </el-table-column>
        <el-table-column label="创建时间" width="180" align="center">
          <template #default="{ row }">
            <span class="mgmt-time-text">{{ row?.createTime || "-" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="140" align="center" fixed="right">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-row-actions">
              <el-button link type="primary" class="mgmt-action-link" @click="detail(row)">修改</el-button>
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

    <el-drawer
      v-model="modalVisible"
      :title="modalTitle"
      size="500px"
      append-to-body
      :close-on-click-modal="false"
      destroy-on-close
      class="mgmt-form-drawer"
    >
      <el-form ref="formRef" :model="form" :rules="formValidate" label-width="120px" @submit.prevent="handleSubmit">
        <el-form-item label="物流公司名称" prop="name">
          <el-input v-model="form.name" clearable style="width: 100%" />
        </el-form-item>
        <el-form-item label="物流公司代码" prop="code">
          <el-input v-model="form.code" clearable style="width: 100%" />
        </el-form-item>
        <el-form-item label="支持电子面单">
          <el-switch
            v-model="form.standBy"
            active-value="true"
            inactive-value="false"
            inline-prompt
            active-text="开"
            inactive-text="关"
          />
        </el-form-item>
        <el-form-item label="禁用状态" prop="disabled">
          <el-switch
            v-model="form.disabled"
            inline-prompt
            active-value="OPEN"
            inactive-value="CLOSE"
            active-text="开启"
            inactive-text="禁用"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="mgmt-drawer-footer">
          <el-button @click="modalVisible = false">取消</el-button>
          <el-button type="primary" :loading="submitLoading" @click="handleSubmit">
            提交
          </el-button>
        </div>
      </template>
    </el-drawer>
  </div>
</template>

<script setup>
import { nextTick, onMounted, reactive, ref } from "vue";
import {
  getLogisticsPage,
  updateLogistics,
  addLogistics,
  delLogistics,
} from "@/api/logistics";
import { Message, Modal } from "@/utils/message";
import { formatInteger } from "@/utils/formatters";
import ListActionBar from "@/components/list-action-bar.vue";

defineOptions({ name: "logistics" });

const defaultForm = () => ({
  name: "",
  code: "",
  standBy: "false",
  disabled: "CLOSE",
});

const normalizeStandBy = (value) => (value === true || value === "true" ? "true" : "false");

const table = ref(null);
const formRef = ref(null);

const loading = ref(true);
const modalVisible = ref(false);
const modalTitle = ref("");
const searchForm = reactive({
  pageNumber: 1,
  pageSize: 20,
  sort: "createTime",
  order: "desc",
  name: "",
});
const form = ref(defaultForm());
const formValidate = reactive({
  name: [
    {
      required: true,
      message: "请输入物流公司名称",
      trigger: "blur",
    },
  ],
  code: [
    {
      required: true,
      message: "请输入物流公司编码",
      trigger: "blur",
    },
  ],
});
const submitLoading = ref(false);
const data = ref([]);
const total = ref(0);
const id = ref("");

function init() {
  getDataList();
}
function changePage() {
  getDataList();
}
function changePageSize() {
  searchForm.pageNumber = 1;
  getDataList();
}
function getDataList() {
  loading.value = true;
  getLogisticsPage(searchForm)
    .then((res) => {
      if (res.success) {
        const records = res.result.records;
        records.forEach((e) => {
          e.switch = e.disabled === "OPEN";
          e.standBy = normalizeStandBy(e.standBy);
        });
        data.value = records;
        total.value = res.result.total;
      }
    })
    .finally(() => {
      loading.value = false;
    });
}
function changeSwitch(row) {
  updateLogistics(row.id, {
    name: row.name,
    code: row.code,
    standBy: normalizeStandBy(row.standBy),
    disabled: row.disabled === "CLOSE" ? "OPEN" : "CLOSE",
  }).then((res) => {
    if (res.success) {
      Message.success("操作成功");
      getDataList();
    } else {
      row.switch = !row.switch;
    }
  });
}
function handleSubmit() {
  formRef.value.validate((valid) => {
    if (!valid) return;
    submitLoading.value = true;

    if (modalTitle.value === "添加") {
      const payload = {
        name: form.value.name,
        code: form.value.code,
        disabled: form.value.disabled,
        standBy: normalizeStandBy(form.value.standBy),
        formItems: form.value.formItems,
      };
      addLogistics(payload).then((res) => {
        submitLoading.value = false;
        if (res.success) {
          Message.success("操作成功");
          getDataList();
          modalVisible.value = false;
        }
      });
    } else {
      updateLogistics(id.value, {
        ...form.value,
        standBy: normalizeStandBy(form.value.standBy),
      }).then((res) => {
        submitLoading.value = false;
        if (res.success) {
          Message.success("操作成功");
          getDataList();
          modalVisible.value = false;
        }
      });
    }
  });
}
function add() {
  modalTitle.value = "添加";
  form.value = defaultForm();
  nextTick(() => {
    formRef.value?.resetFields();
  });
  modalVisible.value = true;
}
function detail(v) {
  id.value = v.id;
  modalTitle.value = "修改";
  form.value = {
    name: v.name,
    code: v.code,
    standBy: normalizeStandBy(v.standBy),
    disabled: v.disabled,
  };
  modalVisible.value = true;
}
function remove(v) {
  Modal.confirm({
    title: "确认删除",
    content: "您确认要删除 " + v.name + " ?",
    onOk: () => {
      return delLogistics(v.id).then((res) => {
        if (res.success) {
          Message.success("操作成功");
          getDataList();
        }
      });
    },
  });
}

onMounted(() => {
  init();
});
</script>
