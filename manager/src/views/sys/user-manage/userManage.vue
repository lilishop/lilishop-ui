<template>
  <div class="mgmt-page">
    <el-card shadow="never" class="mgmt-filter-card">
      <el-form
        ref="searchFormRef"
        :model="searchForm"
        label-width="68px"
        @submit.prevent="handleSearch"
      >
        <el-row :gutter="12">
          <el-col :xs="24" :sm="12" :md="12" :lg="6" :xl="6">
            <el-form-item label="用户名">
              <el-input
                v-model="searchForm.username"
                name="username"
                autocomplete="off"
                spellcheck="false"
                placeholder="请输入用户名"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="12" :lg="6" :xl="6">
            <el-form-item label="联系方式">
              <el-input
                v-model="searchForm.mobile"
                name="mobile"
                type="tel"
                inputmode="tel"
                autocomplete="off"
                spellcheck="false"
                placeholder="请输入联系方式"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="12" :lg="7" :xl="7">
            <el-form-item label="部门">
              <department-choose
                ref="depRef"
                placeholder="请选择部门"
                style="width: 100%"
                @on-change="handleSelectDep"
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="12" :lg="5" :xl="5">
            <el-form-item class="form-actions">
              <el-button type="primary" native-type="submit" class="search-btn">搜索</el-button>
              <el-button @click="handleReset">重置</el-button>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <el-card shadow="never" class="mgmt-table-card mt_10">
      <ListActionBar>
        <el-button type="primary" @click="add">添加用户</el-button>
        <el-button type="danger" plain :disabled="selectCount === 0" @click="delAll">
          批量删除{{ selectCount > 0 ? ` (${selectCount})` : "" }}
        </el-button>
        <el-button :disabled="selectCount === 0" @click="resetPass">重置密码</el-button>
        <template #right>
          <span class="mgmt-total-count" aria-live="polite">共 {{ formatInteger(total) }} 位用户</span>
        </template>
      </ListActionBar>

      <el-table
        ref="tableRef"
        v-loading="loading"
        border
        stripe
        empty-text="暂无用户数据"
        :data="data"
        style="width: 100%"
        row-key="id"
        @sort-change="changeSort"
        @selection-change="showSelect"
      >
        <el-table-column type="selection" width="48" align="center" />
        <el-table-column prop="username" label="用户名" min-width="120" sortable="custom" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row" class="mgmt-cell-title">{{ row.username || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="头像" width="66" align="center">
          <template #default="{ row }">
            <el-avatar
              v-if="row"
              :size="32"
              :src="failedAvatarIds.has(row.id) ? '' : row.avatar"
              :alt="row.username ? `${row.username} 头像` : '用户头像'"
              class="user-row-avatar"
              @error="() => handleAvatarError(row)"
            >
              {{ (row.nickName || row.username || "用").slice(0, 1).toUpperCase() }}
            </el-avatar>
          </template>
        </el-table-column>
        <el-table-column prop="mobile" label="手机" width="120">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-tabular">{{ row.mobile || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="email" label="邮箱" min-width="150" sortable="custom" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row">{{ row.email || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="状态" width="80" align="center">
          <template #default="{ row }">
            <template v-if="row">
              <el-tag v-if="row.status == true" size="small" effect="light" type="success">启用</el-tag>
              <el-tag v-else-if="row.status == false" size="small" effect="light" type="danger">禁用</el-tag>
            </template>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" sortable="custom" width="160" align="center">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-tabular mgmt-cell-sub">{{ row.createTime || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="160" align="right">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-row-actions">
              <el-button link type="primary" class="mgmt-action-link" @click="edit(row)">编辑</el-button>
              <span class="mgmt-action-divider" aria-hidden="true">|</span>
              <el-button v-if="row.status == true" link type="warning" class="mgmt-action-link" @click="disable(row)">禁用</el-button>
              <el-button v-else link type="success" class="mgmt-action-link" @click="enable(row)">启用</el-button>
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
      v-model="userModalVisible"
      :title="modalTitle"
      size="min(500px, 92vw)"
      append-to-body
      :close-on-click-modal="false"
      destroy-on-close
      class="user-manage-dialog"
    >
      <el-form
        ref="formRef"
        :model="form"
        label-width="70px"
        :rules="formValidate"
        scroll-to-error
        @submit.prevent="submitUser"
      >
        <el-form-item label="用户名" prop="username">
          <el-input v-model="form.username" name="username" autocomplete="off" spellcheck="false" />
        </el-form-item>
        <el-form-item label="昵称" prop="nickName">
          <el-input v-model="form.nickName" name="nickName" autocomplete="off" />
        </el-form-item>
        <el-form-item v-if="modalType == 0" label="密码" prop="password" :error="errorPass">
          <el-input v-model="form.password" name="password" type="password" show-password autocomplete="new-password" />
        </el-form-item>
        <el-form-item label="邮箱" prop="email">
          <el-input v-model="form.email" name="email" type="email" autocomplete="off" spellcheck="false" />
        </el-form-item>
        <el-form-item label="手机号" prop="mobile">
          <el-input v-model="form.mobile" name="mobile" type="tel" inputmode="tel" autocomplete="off" spellcheck="false" />
        </el-form-item>
        <el-form-item label="头像" prop="avatar">
          <upload-pic-input v-model="form.avatar" />
        </el-form-item>
        <el-form-item label="所属部门">
          <department-tree-choose @on-change="handleSelectDepTree" ref="depTreeRef" />
        </el-form-item>
        <el-form-item label="角色" prop="roles">
          <el-select v-model="form.roles" multiple style="width: 100%">
            <el-option v-for="item in roleList" :key="item.id" :value="item.id" :label="item.name" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="userModalVisible = false">取消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="submitUser">提交</el-button>
      </template>
    </el-drawer>
  </div>
</template>

<script setup>
import { ref, reactive, nextTick, onMounted } from "vue";
import { ElMessage, ElMessageBox } from "element-plus";
import {
  getUserListData,
  getAllRoleList,
  addUser,
  editOtherUser,
  enableUser,
  deleteUser,
  resetPassword,
} from "@/api/index";
import { validateMobile } from "@/libs/validate";
import { md5 } from "@/utils/md5.js";
import departmentChoose from "@/components/lili/department-choose";
import departmentTreeChoose from "@/components/lili/department-tree-choose";
import uploadPicInput from "@/components/lili/upload-pic-input";
import ListActionBar from "@/components/list-action-bar.vue";
import { formatInteger } from "@/utils/formatters";

defineOptions({ name: "user-manage" });

const loading = ref(true);
const selectCount = ref(0);
const selectList = ref([]);
const searchForm = reactive({
  username: "",
  departmentId: "",
  mobile: "",
  pageNumber: 1,
  pageSize: 20,
  sort: "createTime",
  order: "desc",
});
const modalType = ref(0);
const userModalVisible = ref(false);
const modalTitle = ref("");
const form = ref({
  username: "",
  nickName: "",
  password: "",
  mobile: "",
  email: "",
  avatar: "",
  description: "",
  roles: [],
  departmentId: 0,
  departmentTitle: "",
});
const roleList = ref([]);
const errorPass = ref("");
const formValidate = reactive({
  username: [{ required: true, message: "用户名不能为空", trigger: "blur" }],
  password: [{ required: true, message: "密码不能为空", trigger: "blur" }],
  mobile: [
    { required: true, message: "手机号不能为空", trigger: "blur" },
    { validator: validateMobile, trigger: "blur" },
  ],
  email: [
    { required: true, message: "请输入邮箱地址" },
    { type: "email", message: "邮箱格式不正确" },
  ],
});
const submitLoading = ref(false);
const data = ref([]);
const total = ref(0);
const failedAvatarIds = ref(new Set());

/**
 * 头像资源加载失败时记录对应用户 ID，回退展示首字头像。
 *
 * @param {object} row 用户行数据
 * @returns {boolean} 返回 false 阻止 Element Plus 默认二次回退闪烁
 */
function handleAvatarError(row) {
  if (row && row.id != null && !failedAvatarIds.value.has(row.id)) {
    const next = new Set(failedAvatarIds.value);
    next.add(row.id);
    failedAvatarIds.value = next;
  }
  return false;
}

const searchFormRef = ref(null);
const depRef = ref(null);
const tableRef = ref(null);
const formRef = ref(null);
const depTreeRef = ref(null);

function init() {
  getUserList();
}

function handleSelectDepTree(v) {
  if (v) {
    form.value.departmentId = v.departmentId;
    form.value.departmentTitle = v.departmentTitle;
  } else {
    form.value.departmentId = 0;
    form.value.departmentTitle = "";
  }
}

function handleSelectDep(v) {
  searchForm.departmentId = v;
}

function handleReset() {
  searchForm.username = "";
  searchForm.mobile = "";
  searchForm.departmentId = "";
  searchForm.pageNumber = 1;
  depRef.value?.clearSelect?.();
  getUserList();
}

function changePage() {
  getUserList();
  clearSelectAll();
}

function changePageSize() {
  searchForm.pageNumber = 1;
  getUserList();
}

function getUserList() {
  loading.value = true;
  getUserListData(searchForm)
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

function handleSearch() {
  searchForm.pageNumber = 1;
  searchForm.pageSize = 20;
  getUserList();
}

function changeSort(e) {
  searchForm.sort = e.prop;
  searchForm.order = e.order === "ascending" ? "asc" : e.order === "descending" ? "desc" : "";
  if (!e.order) {
    searchForm.order = "";
  }
  getUserList();
}

function getRoleList() {
  let params = {
    pageSize: 100,
  };
  getAllRoleList(params).then((res) => {
    if (res.success) {
      roleList.value = res.result.records;
    }
  });
}

function resetPass() {
  if (selectCount.value == 0) {
    ElMessage.warning("请选中数据后重试");
    return;
  }
  ElMessageBox.confirm("您确认要重置所选的 " + selectCount.value + " 条用户数据密码为【123456】？", "确认重置", { type: "warning" }).then(() => {
      let ids = "";
      selectList.value.forEach(function (e) {
        ids += e.id + ",";
      });
      ids = ids.substring(0, ids.length - 1);
      resetPassword(ids)
        .then((res) => {
          if (res && res.success) {
            ElMessage.success("操作成功");
            clearSelectAll();
            getUserList();
          }
        })
        .catch(() => {});
  }).catch(() => {});
}

function submitUser() {
  if (submitLoading.value) return;
  formRef.value.validate((valid) => {
    if (valid) {
      if (Array.isArray(form.value.roles) && form.value.roles.length > 9) {
        ElMessage.warning("角色最多选择 9 个");
        return;
      }
      if (modalType.value == 0) {
        if (form.value.password == "" || form.value.password == undefined) {
          errorPass.value = "密码不能为空";
          return;
        }
        if (form.value.password.length < 6) {
          errorPass.value = "密码长度不得少于 6 位";
          return;
        }
        const params = {
          username: form.value.username,
          password: md5(form.value.password),
          nickName: form.value.nickName,
          mobile: form.value.mobile,
          email: form.value.email,
          avatar: form.value.avatar,
          description: form.value.description,
          departmentId: form.value.departmentId,
          roles: form.value.roles,
        };
        errorPass.value = "";
        submitLoading.value = true;
        addUser(params)
          .then((res) => {
            if (res && res.success) {
              ElMessage.success("操作成功");
              getUserList();
              userModalVisible.value = false;
            }
          })
          .catch(() => {})
          .finally(() => {
            submitLoading.value = false;
          });
      } else {
        submitLoading.value = true;
        editOtherUser(form.value)
          .then((res) => {
            if (res && res.success) {
              ElMessage.success("操作成功");
              getUserList();
              userModalVisible.value = false;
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

function add() {
  modalType.value = 0;
  modalTitle.value = "添加用户";
  form.value = {
    username: "",
    nickName: "",
    password: "",
    mobile: "",
    email: "",
    avatar: "",
    description: "",
    roles: [],
    departmentId: 0,
    departmentTitle: "",
  };
  userModalVisible.value = true;
  nextTick(() => {
    formRef.value?.resetFields();
    depTreeRef.value?.setData("", "");
  });
}

function edit(v) {
  form.value = JSON.parse(JSON.stringify(v));
  modalType.value = 1;
  modalTitle.value = "编辑用户";
  for (let attr in form.value) {
    if (form.value[attr] == null) {
      form.value[attr] = "";
    }
  }
  const departmentId = form.value.departmentId;
  const departmentTitle = form.value.departmentTitle;
  let selectRolesId = [];
  if (form.value.roles) {
    form.value.roles.forEach(function (e) {
      selectRolesId.push(e.id);
    });
  }
  form.value.roles = selectRolesId;
  userModalVisible.value = true;
  nextTick(() => {
    formRef.value?.resetFields();
    depTreeRef.value?.setData(departmentId, departmentTitle);
  });
}

function enable(v) {
  let params = { status: true };
  ElMessageBox.confirm("您确认要启用用户 " + v.username + " ？", "确认启用", { type: "warning" }).then(() => {
      enableUser(v.id, params)
        .then((res) => {
          if (res && res.success) {
            ElMessage.success("操作成功");
            getUserList();
          }
        })
        .catch(() => {});
  }).catch(() => {});
}

function disable(v) {
  let params = { status: false };
  ElMessageBox.confirm("您确认要禁用用户 " + v.username + " ？", "确认禁用", { type: "warning" }).then(() => {
      enableUser(v.id, params)
        .then((res) => {
          if (res && res.success) {
            ElMessage.success("操作成功");
            getUserList();
          }
        })
        .catch(() => {});
  }).catch(() => {});
}

function remove(v) {
  ElMessageBox.confirm("您确认要删除用户 " + v.username + " ？", "确认删除", { type: "warning" }).then(() => {
      deleteUser(v.id)
        .then((res) => {
          if (res && res.success) {
            ElMessage.success("删除成功");
            getUserList();
          }
        })
        .catch(() => {});
  }).catch(() => {});
}

function showSelect(e) {
  selectList.value = e;
  selectCount.value = e.length;
}

function clearSelectAll() {
  tableRef.value?.clearSelection();
}

function delAll() {
  if (selectCount.value <= 0) {
    ElMessage.warning("您还未选择要删除的数据");
    return;
  }
  ElMessageBox.confirm("您确认要删除所选的 " + selectCount.value + " 条数据？", "确认删除", { type: "warning" }).then(() => {
      let ids = "";
      selectList.value.forEach(function (e) {
        ids += e.id + ",";
      });
      ids = ids.substring(0, ids.length - 1);
      deleteUser(ids)
        .then((res) => {
          if (res && res.success) {
            ElMessage.success("删除成功");
            clearSelectAll();
            getUserList();
          }
        })
        .catch(() => {});
  }).catch(() => {});
}

onMounted(() => {
  init();
  getRoleList();
});
</script>

<style lang="scss" scoped>
.user-row-avatar {
  background: #eef4ff;
  color: #409eff;
  font-size: 13px;
  font-weight: 600;
}
</style>

<style lang="scss">
.user-manage-dialog {
  .el-drawer__body {
    overscroll-behavior: contain;
  }

  .el-input__inner {
    background-color: transparent !important;

    &:-webkit-autofill,
    &:-webkit-autofill:hover,
    &:-webkit-autofill:focus,
    &:-webkit-autofill:active {
      -webkit-box-shadow: 0 0 0 1000px #fff inset !important;
      box-shadow: 0 0 0 1000px #fff inset !important;
      -webkit-text-fill-color: #606266 !important;
      caret-color: #606266;
      transition: background-color 99999s ease-out;
    }
  }
}
</style>
