<template>
  <div class="mgmt-page">
    <el-card shadow="never" class="mgmt-filter-card">
      <el-form
        ref="searchFormRef"
        :model="searchForm"
        inline
        label-width="70px"
        class="mgmt-filter-form"
        @submit.prevent="handleSearch"
      >
        <el-form-item label="系统类型" prop="type">
          <el-select v-model="searchForm.type" placeholder="请选择系统类型" clearable style="width: 220px">
            <el-option label="苹果" value="IOS" />
            <el-option label="安卓" value="ANDROID" />
          </el-select>
        </el-form-item>
        <el-form-item class="mgmt-filter-actions">
          <el-button type="primary" native-type="submit">搜索</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-card shadow="never" class="mgmt-table-card mt_10">
      <ListActionBar>
        <el-button type="primary" @click="addAppVersion">添加版本</el-button>
        <template #right>
          <span class="mgmt-total-count" aria-live="polite">共 {{ formatInteger(total) }} 个版本</span>
        </template>
      </ListActionBar>

      <el-table ref="table" v-loading="loading" border stripe empty-text="暂无版本数据" :data="data" style="width: 100%">
        <el-table-column prop="versionName" label="版本名称" min-width="140" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row" class="mgmt-cell-title">{{ row.versionName || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="version" label="版本号" min-width="120">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-tabular">{{ row.version || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="强制更新" width="100" align="center">
          <template #default="{ row }">
            <el-tag v-if="row" size="small" effect="light" :type="row.forceUpdate == 0 ? 'info' : 'warning'">
              {{ row.forceUpdate == 0 ? "非强制" : "强制" }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="类型" width="90" align="center">
          <template #default="{ row }">
            <el-tag v-if="row" size="small" effect="light" :type="row.type == 'IOS' ? 'primary' : 'success'">
              {{ row.type == "IOS" ? "苹果" : "安卓" }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="versionUpdateDate" label="更新时间" width="170" align="center">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-tabular mgmt-cell-sub">{{ row.versionUpdateDate || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="170" align="right" fixed="right">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-row-actions">
              <el-button link type="primary" class="mgmt-action-link" @click="detail(row)">查看</el-button>
              <span class="mgmt-action-divider" aria-hidden="true">|</span>
              <el-button link type="primary" class="mgmt-action-link" @click="editAppVersion(row)">修改</el-button>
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
      size="min(1000px, 92vw)"
      append-to-body
      :close-on-click-modal="false"
      destroy-on-close
      class="app-version-drawer"
    >
      <el-form
        ref="formRef"
        :model="form"
        label-width="100px"
        :rules="formValidate"
        scroll-to-error
        @submit.prevent="saveAppVersion"
      >
        <el-form-item label="版本名称" prop="versionName">
          <el-input
            v-model="form.versionName"
            name="versionName"
            autocomplete="off"
            placeholder="请输入版本名称"
            maxlength="15"
            clearable
            class="field-md"
          />
        </el-form-item>
        <el-form-item label="版本号" prop="version">
          <el-input
            v-model="form.version"
            name="version"
            autocomplete="off"
            spellcheck="false"
            placeholder="请输入版本号，如 1.0.0"
            maxlength="15"
            clearable
            class="field-md"
          />
          <span class="tips">在移动端项目->manifest.json->基础配置->应用版本名称中查看</span>
        </el-form-item>
        <el-form-item label="更新时间" prop="versionUpdateDate">
          <el-date-picker
            v-model="form.versionUpdateDate"
            type="datetime"
            value-format="YYYY-MM-DD HH:mm:ss"
            clearable
            placeholder="请选择更新时间"
            style="width: 220px; max-width: 100%"
          />
        </el-form-item>
        <el-form-item label="强制更新">
          <el-radio-group v-model="form.forceUpdate">
            <el-radio-button :value="1">强制更新</el-radio-button>
            <el-radio-button :value="0">非强制更新</el-radio-button>
          </el-radio-group>
          <span class="tips" v-if="form.forceUpdate == 1">
            强制更新即为应用中必须更新此版本。不更新则无法继续使用App
          </span>
          <span class="tips" v-if="form.forceUpdate == 0">
            非强制更新为应用中推荐更新此版本。不更新还可以继续使用
          </span>
        </el-form-item>
        <el-form-item label="类型">
          <el-radio-group v-model="form.type">
            <el-radio-button value="IOS">苹果</el-radio-button>
            <el-radio-button value="ANDROID">安卓</el-radio-button>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="下载地址" prop="downloadUrl">
          <el-input
            v-model="form.downloadUrl"
            name="downloadUrl"
            type="url"
            autocomplete="off"
            spellcheck="false"
            placeholder="请输入应用下载地址"
            maxlength="100"
            clearable
            class="field-md"
          />
          <span class="tips" v-if="form.type == 'IOS'">
            AppStore中App项目下载目录。可从下载App页面点击分享，拷贝链接
          </span>
          <span class="tips" v-else>安卓该链接为应用的下载地址</span>
        </el-form-item>
        <el-form-item class="form-item-view-el" label="更新内容" prop="content">
          <el-input
            v-model="form.content"
            name="content"
            :rows="6"
            maxlength="100"
            show-word-limit
            type="textarea"
            placeholder="请输入本次版本更新内容…"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="modalVisible = false">取消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="saveAppVersion">保存</el-button>
      </template>
    </el-drawer>

    <el-dialog
      v-model="queryModalVisible"
      :title="queryModalTitle"
      width="min(700px, 92vw)"
      append-to-body
      align-center
      destroy-on-close
      class="app-version-dialog"
    >
      <el-form label-width="100px">
        <div class="div-version">
          <el-form-item label="版本名称：">{{ form.versionName || "—" }}</el-form-item>
        </div>
        <div class="div-version">
          <el-form-item label="版本号：">{{ form.version || "—" }}</el-form-item>
        </div>
        <el-form-item label="更新时间：">
          <div class="mgmt-tabular">{{ versionUpdateDate || "—" }}</div>
        </el-form-item>
        <el-form-item label="强制更新：">
          <span v-if="form.forceUpdate == 1">强制更新</span>
          <span v-else>非强制更新</span>
        </el-form-item>
        <el-form-item label="类型：">
          <span v-if="form.type == 'IOS'">苹果</span>
          <span v-else>安卓</span>
        </el-form-item>
        <el-form-item label="下载地址：">{{ form.downloadUrl || "—" }}</el-form-item>
        <el-form-item label="更新内容：">
          <div class="version-content-text">{{ form.content || "—" }}</div>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="queryModalVisible = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from "vue";
import { ElMessage, ElMessageBox } from "element-plus";
import { unixToDate } from "@/utils/filters";
import * as API_Setting from "@/api/setting";
import ListActionBar from "@/components/list-action-bar.vue";
import { formatInteger } from "@/utils/formatters";

defineOptions({ name: "appVersion" });

const queryModalVisible = ref(false);
const queryModalTitle = ref("查看更新信息");
const loading = ref(true);
const modalVisible = ref(false);
const modalTitle = ref("");
const modalType = ref(0);
const searchForm = reactive({
  pageNumber: 1,
  pageSize: 20,
  sort: "createTime",
  order: "desc",
  type: "",
});
const form = ref({
  versionName: "",
  version: "",
  forceUpdate: 1,
  type: "IOS",
  downloadUrl: "",
  content: "",
  versionUpdateDate: "",
});
const versionUpdateDate = ref("");
const formValidate = reactive({
  version: [{ required: true, message: "版本号不能为空", trigger: "blur" }],
  versionName: [{ required: true, message: "版本名称不能为空", trigger: "blur" }],
  downloadUrl: [{ required: true, message: "下载地址不能为空", trigger: "blur" }],
  versionUpdateDate: [{ required: true, message: "更新时间不能为空" }],
});
const submitLoading = ref(false);
const data = ref([]);
const total = ref(0);

const formRef = ref(null);

function init() {
  getData();
}

function changePage() {
  getData();
}

function changePageSize() {
  searchForm.pageNumber = 1;
  getData();
}

function handleSearch() {
  searchForm.pageNumber = 1;
  getData();
}

function handleReset() {
  searchForm.type = "";
  searchForm.pageNumber = 1;
  getData();
}

function getData() {
  loading.value = true;
  API_Setting.appVersionPage(searchForm)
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

function addAppVersion() {
  modalVisible.value = true;
  modalTitle.value = "添加APP版本信息";
  modalType.value = 0;
  const currentDate = unixToDate(Date.now() / 1000);
  form.value = {
    versionName: "",
    version: "",
    forceUpdate: 0,
    type: "IOS",
    downloadUrl: "",
    versionUpdateDate: currentDate,
    content: "",
  };
}

function editAppVersion(v) {
  modalVisible.value = true;
  modalTitle.value = "修改APP版本信息";
  modalType.value = 1;
  const cloned = JSON.parse(JSON.stringify(v));
  cloned.forceUpdate = cloned.forceUpdate ? 1 : 0;
  form.value = cloned;
}

function saveAppVersion() {
  if (submitLoading.value) return;
  formRef.value.validate((valid) => {
    if (valid) {
      submitLoading.value = true;
      const payload = { ...form.value };
      if (payload.versionUpdateDate && String(payload.versionUpdateDate).includes("T")) {
        const ts = new Date(payload.versionUpdateDate).getTime();
        if (Number.isFinite(ts)) {
          const formatted = unixToDate(ts / 1000);
          payload.versionUpdateDate = formatted;
          payload.updateTime = formatted;
        }
      }
      if (modalType.value == 0) {
        delete payload.id;
        API_Setting.addVersion(payload)
          .then((res) => {
            if (res && res.success) {
              ElMessage.success("添加成功");
              modalVisible.value = false;
              getData();
            }
          })
          .catch(() => {})
          .finally(() => {
            submitLoading.value = false;
          });
      } else {
        API_Setting.editVersion(payload, payload.id)
          .then((res) => {
            if (res && res.success) {
              ElMessage.success("修改成功");
              modalVisible.value = false;
              getData();
            }
          })
          .catch(() => {})
          .finally(() => {
            submitLoading.value = false;
          });
      }
    }
  });
}

function remove(v) {
  ElMessageBox.confirm("您确认要删除该版本记录吗？", "确认删除", { type: "warning" }).then(() => {
      API_Setting.deleteVersion(v.id)
        .then((res) => {
          if (res && res.success) {
            ElMessage.success("删除成功");
            getData();
          }
        })
        .catch(() => {});
  }).catch(() => {});
}

function detail(v) {
  queryModalVisible.value = true;
  form.value = JSON.parse(JSON.stringify(v));
  versionUpdateDate.value = form.value.versionUpdateDate;
}

onMounted(() => {
  init();
});
</script>
<style lang="scss" scoped>
.field-md {
  width: 360px;
  max-width: 100%;
}
.tips {
  margin-left: 10px;
  color: #606266;
}
.version-content-text {
  white-space: pre-wrap;
  word-break: break-word;
  line-height: 1.6;
}
</style>

<style lang="scss">
.app-version-drawer .el-drawer__body,
.app-version-dialog .el-dialog__body {
  overscroll-behavior: contain;
}
</style>
