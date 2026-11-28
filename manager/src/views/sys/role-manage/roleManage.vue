<template>
  <div class="mgmt-page">
    <el-card shadow="never" class="mgmt-table-card">
      <ListActionBar>
        <el-button type="primary" @click="addRole">添加角色</el-button>
        <el-button type="danger" plain :disabled="selectCount === 0" @click="delAll">
          批量删除{{ selectCount > 0 ? ` (${selectCount})` : "" }}
        </el-button>
        <template #right>
          <span class="mgmt-total-count" aria-live="polite">共 {{ formatInteger(total) }} 个角色</span>
        </template>
      </ListActionBar>

      <el-table
        ref="tableRef"
        v-loading="loading"
        border
        stripe
        empty-text="暂无角色数据"
        :data="data"
        style="width: 100%"
        row-key="id"
        @selection-change="changeSelect"
        @sort-change="changeSort"
      >
        <el-table-column type="selection" width="48" align="center" />
        <el-table-column prop="name" label="角色名称" min-width="130" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row" class="mgmt-cell-title">{{ row.name || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="description" label="备注" min-width="120" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row">{{ row.description || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="160" align="center" sortable="custom">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-tabular mgmt-cell-sub">{{ row.createTime || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="updateTime" label="更新时间" width="160" align="center" sortable="custom">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-tabular mgmt-cell-sub">{{ row.updateTime || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="createBy" label="操作人" width="100" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row">{{ row.createBy || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="190" align="right">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-row-actions">
              <el-button link type="primary" class="mgmt-action-link" @click="editPerm(row)">菜单权限</el-button>
              <span class="mgmt-action-divider" aria-hidden="true">|</span>
              <el-button link type="primary" class="mgmt-action-link" @click="edit(row)">编辑</el-button>
              <span class="mgmt-action-divider" aria-hidden="true">|</span>
              <el-button link type="danger" class="mgmt-action-link" @click="remove(row)">删除</el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <div class="mgmt-pagination-wrap mt_10">
        <el-pagination
          v-model:current-page="pageNumber"
          v-model:page-size="pageSize"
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
      v-model="roleModalVisible"
      :title="modalTitle"
      size="min(500px, 92vw)"
      append-to-body
      :close-on-click-modal="false"
      destroy-on-close
      class="role-edit-drawer"
    >
      <el-form
        ref="roleFormRef"
        :model="roleForm"
        label-width="80px"
        :rules="roleFormValidate"
        scroll-to-error
        @submit.prevent="submitRole"
      >
        <el-form-item label="角色名称" prop="name">
          <el-input v-model="roleForm.name" name="name" autocomplete="off" placeholder="请输入角色名称" />
        </el-form-item>
        <el-form-item label="备注" prop="description">
          <el-input v-model="roleForm.description" name="description" autocomplete="off" placeholder="请输入备注" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="roleModalVisible = false">取消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="submitRole">提交</el-button>
      </template>
    </el-drawer>

    <el-dialog
      v-model="permModalVisible"
      :title="modalTitle"
      width="min(500px, 92vw)"
      align-center
      append-to-body
      :close-on-click-modal="false"
      class="permModal role-perm-dialog"
    >
      <div v-loading="treeLoading" style="position: relative; max-height: 560px; overflow: auto; overscroll-behavior: contain">
        <el-tree
          ref="permTreeRef"
          :key="permTreeKey"
          :data="permData"
          :props="{ label: 'title', children: 'children', disabled: 'disabled' }"
          node-key="id"
          show-checkbox
          :default-expand-all="openLevel === '0'"
          :default-expanded-keys="permExpandedKeys"
          :default-checked-keys="permCheckedKeys"
        >
          <template #default="{ data }">
            <span>{{ data.title }}</span>
            <el-tag
              v-if="data.isSuper == 1 || data.isSuper == 0"
              :type="data.isSuper == 1 ? 'danger' : 'info'"
              size="small"
              style="margin-left: 10px"
            >
              {{ data.isSuper == 1 ? "操作权限" : "查看权限" }}
            </el-tag>
          </template>
        </el-tree>
      </div>
      <template #footer>
        <el-select
          v-model="openLevel"
          aria-label="权限树展开层级"
          style="width: 110px; margin-right: 10px"
          @change="changeOpen"
        >
          <el-option value="0" label="展开所有" />
          <el-option value="1" label="收合所有" />
          <el-option value="2" label="仅展开一级" />
          <el-option value="3" label="仅展开两级" />
        </el-select>
        <el-button @click="permModalVisible = false">取消</el-button>
        <el-button type="primary" :loading="submitPermLoading" @click="submitPermEdit()">下一步</el-button>
      </template>
    </el-dialog>

    <el-dialog
      v-model="selectIsSuperModel"
      title="选择菜单权限"
      width="min(800px, 94vw)"
      align-center
      append-to-body
      class="role-perm-dialog"
    >
      <div class="btns">
        <el-button type="primary" class="btn-item" @click="setRole()">一键选中·数据权限</el-button>
        <el-button class="btn-item" @click="setRole('onlyView')">一键选中·查看权限</el-button>
      </div>
      <div class="role-list">
        <div class="role-item" v-for="item in saveRoleWay" :key="item.menuId">
          <div class="title">{{ item.title }}</div>
          <div class="content">
            <el-radio-group v-model="item.isSuper">
              <el-radio-button :value="1">操作数据权限</el-radio-button>
              <el-radio-button :value="0">查看权限</el-radio-button>
            </el-radio-group>
          </div>
        </div>
      </div>
      <template #footer>
        <el-button @click="selectIsSuperModel = false">取消</el-button>
        <el-button type="primary" :loading="superModelLoading" @click="saveRole">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { nextTick, onMounted, ref } from "vue";
import { ElMessage, ElMessageBox } from "element-plus";
import {
  getRoleList as fetchRoleList,
  getAllPermissionList,
  addRole as addRoleReq,
  editRole,
  deleteRole,
  loadDepartment,
  selectRoleMenu,
  saveRoleMenu,
} from "@/api/index";
import util from "@/libs/util.js";
import { useAppStore } from "@/stores/app";
import ListActionBar from "@/components/list-action-bar.vue";
import { formatInteger } from "@/utils/formatters";

defineOptions({ name: "role-manage" });

const appStore = useAppStore();

const tableRef = ref(null);
const roleFormRef = ref(null);
const permTreeRef = ref(null);

const superModelLoading = ref(false);
const selectIsSuperModel = ref(false);
const rolePermsWay = ref([]);
const openLevel = ref("0");
const loading = ref(true);
const treeLoading = ref(true);
const depTreeLoading = ref(true);
const submitPermLoading = ref(false);
const submitDepLoading = ref(false);
const sortColumn = ref("");
const sortType = ref("desc");
const modalType = ref(0);
const roleModalVisible = ref(false);
const permModalVisible = ref(false);
const depModalVisible = ref(false);
const modalTitle = ref("");
const roleForm = ref({
  name: "",
  description: "",
});
const roleFormValidate = {
  name: [{ required: true, message: "角色名称不能为空", trigger: "blur" }],
};
const submitLoading = ref(false);
const selectList = ref([]);
const selectCount = ref(0);
const data = ref([]);
const pageNumber = ref(1);
const pageSize = ref(20);
const total = ref(0);
const permData = ref([]);
const editRolePermId = ref("");
const selectAllFlag = ref(false);
const depData = ref([]);
const dataType = ref(0);
const editDepartments = ref([]);
const saveRoleWay = ref([]);
const permTreeKey = ref(0);
const permCheckedKeys = ref([]);
const permExpandedKeys = ref([]);

function init() {
  getRoleList();
  getPermList();
}
function changePage() {
  getRoleList();
  clearSelectAll();
}
function changePageSize() {
  pageNumber.value = 1;
  getRoleList();
}
function changeSort(e) {
  sortColumn.value = e.prop;
  sortType.value = e.order === "ascending" ? "asc" : e.order === "descending" ? "desc" : "";
  if (!e.order) {
    sortType.value = "";
  }
  getRoleList();
}
function setRole(val) {
  let enable;
  val == "onlyView" ? (enable = 0) : (enable = 1);
  saveRoleWay.value.map((item) => {
    item.isSuper = enable;
  });
}
function getRoleList() {
  loading.value = true;
  let params = {
    pageNumber: pageNumber.value,
    pageSize: pageSize.value,
    sort: sortColumn.value,
    order: sortType.value,
  };
  fetchRoleList(params)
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
function getPermList() {
  treeLoading.value = true;
  getAllPermissionList()
    .then((res) => {
      if (res && res.success) {
        const result = Array.isArray(res.result) ? res.result : [];
        deleteDisableNode(result);
        permData.value = result;
      }
    })
    .catch(() => {})
    .finally(() => {
      treeLoading.value = false;
    });
}
function deleteDisableNode(permNodes) {
  if (!Array.isArray(permNodes)) return;
  permNodes.forEach(function (e) {
    if (e.status == -1) {
      e.title = "[已禁用] " + e.title;
      e.disabled = true;
    }
    if (Array.isArray(e.children) && e.children.length > 0) {
      deleteDisableNode(e.children);
    }
  });
}
function submitRole() {
  if (submitLoading.value) return;
  roleFormRef.value.validate((valid) => {
    if (valid) {
      if (modalType.value == 0) {
        submitLoading.value = true;
        addRoleReq(roleForm.value)
          .then((res) => {
            if (res && res.success) {
              ElMessage.success("操作成功");
              getRoleList();
              roleModalVisible.value = false;
            }
          })
          .catch(() => {})
          .finally(() => {
            submitLoading.value = false;
          });
      } else {
        submitLoading.value = true;
        roleForm.value.roleId = roleForm.value.id;
        editRole(roleForm.value)
          .then((res) => {
            if (res && res.success) {
              ElMessage.success("操作成功");
              getRoleList();
              roleModalVisible.value = false;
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
function addRole() {
  modalType.value = 0;
  modalTitle.value = "添加角色";
  roleForm.value = {
    name: "",
    description: "",
  };
  roleModalVisible.value = true;
  nextTick(() => {
    roleFormRef.value?.resetFields();
    roleFormRef.value?.clearValidate();
  });
}
function edit(v) {
  modalType.value = 1;
  modalTitle.value = "编辑角色";
  const roleInfo = JSON.parse(JSON.stringify(v));
  for (let attr in roleInfo) {
    if (roleInfo[attr] == null) {
      roleInfo[attr] = "";
    }
  }
  roleForm.value = roleInfo;
  roleModalVisible.value = true;
  nextTick(() => {
    roleFormRef.value?.clearValidate();
  });
}
function remove(v) {
  ElMessageBox.confirm("您确认要删除角色 " + v.name + " ？", "确认删除", { type: "warning" }).then(() => {
      deleteRole(v.id)
        .then((res) => {
          if (res && res.success) {
            ElMessage.success("删除成功");
            getRoleList();
          }
        })
        .catch(() => {});
  }).catch(() => {});
}
function clearSelectAll() {
  tableRef.value?.clearSelection();
}
function changeSelect(e) {
  selectList.value = e;
  selectCount.value = e.length;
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
      deleteRole(ids)
        .then((res) => {
          if (res && res.success) {
            ElMessage.success("删除成功");
            clearSelectAll();
            getRoleList();
          }
        })
        .catch(() => {});
  }).catch(() => {});
}
function clearIsSuper(nodes) {
  if (!Array.isArray(nodes)) return;
  nodes.forEach((node) => {
    delete node.isSuper;
    if (Array.isArray(node.children) && node.children.length > 0) {
      clearIsSuper(node.children);
    }
  });
}
async function editPerm(v) {
  if (treeLoading.value) {
    ElMessage.warning("菜单权限数据加载中，请稍后点击查看");
    return;
  }
  clearIsSuper(permData.value);
  editRolePermId.value = v.id;
  modalTitle.value = "分配 " + v.name + " 的菜单权限";
  let rolePerms = [];
  try {
    const res = await selectRoleMenu(v.id);
    if (res && res.result) {
      rolePerms = res.result;
      rolePermsWay.value = res.result;
    }
  } catch {
    ElMessage.error("获取角色权限失败，请稍后重试");
    return;
  }
  permCheckedKeys.value = collectCheckedKeys(permData.value, rolePerms);
  permExpandedKeys.value = computeExpandedKeys(openLevel.value);
  permTreeKey.value += 1;
  permModalVisible.value = true;
}
function collectCheckedKeys(permNodes, rolePerms) {
  const keys = [];
  const walk = (nodes) => {
    if (!Array.isArray(nodes)) return;
    nodes.forEach((p) => {
      if (hasPerm(p, rolePerms) && p.status != -1) {
        if (!Array.isArray(p.children) || p.children.length === 0) {
          keys.push(p.id);
        }
      }
      if (Array.isArray(p.children) && p.children.length > 0) {
        walk(p.children);
      }
    });
  };
  walk(permNodes);
  return keys;
}
function hasPerm(p, rolePerms) {
  if (!rolePerms) return false;
  let flag = false;
  for (let i = 0; i < rolePerms.length; i++) {
    if (p.id == rolePerms[i].menuId) {
      p.isSuper = rolePerms[i].isSuper;
      flag = true;
      break;
    }
  }
  return flag;
}
function submitPermEdit() {
  const tree = permTreeRef.value;
  if (!tree) return;
  const selectedNodes = [...tree.getCheckedNodes(false, true)];
  if (selectedNodes.length === 0) {
    ElMessage.warning("请至少勾选一项菜单权限");
    return;
  }
  saveRoleWay.value = selectedNodes.map((e) => ({
    title: e.title,
    isSuper: e.isSuper ? 1 : 0,
    menuId: e.id,
    roleId: editRolePermId.value,
  }));
  selectIsSuperModel.value = true;
}
function saveRole() {
  if (superModelLoading.value) return;
  superModelLoading.value = true;
  saveRoleMenu(editRolePermId.value, saveRoleWay.value)
    .then((res) => {
      if (res && res.success) {
        ElMessage.success("操作成功");
        appStore.setAdded(false);
        util.initRouter();
        getRoleList();
        permModalVisible.value = false;
        selectIsSuperModel.value = false;
      }
    })
    .catch(() => {})
    .finally(() => {
      superModelLoading.value = false;
    });
}
function loadData(item, callback) {
  loadDepartment(item.id, { openDataFilter: false }).then((res) => {
    if (res.success) {
      res.result.forEach(function (e) {
        e.checked = false;
        if (e.isParent) {
          e.loading = false;
          e.children = [];
        }
        if (e.status == -1) {
          e.title = "[已禁用] " + e.title;
          e.disabled = true;
        }
      });
      callback(res.result);
    }
  });
}
function computeExpandedKeys(level) {
  const keys = [];
  const walk = (nodes, depth) => {
    nodes.forEach((n) => {
      if (level === "0") {
        keys.push(n.id);
      } else if (level === "2" && depth < 1) {
        keys.push(n.id);
      } else if (level === "3" && depth < 2) {
        keys.push(n.id);
      }
      if (n.children && n.children.length) {
        walk(n.children, depth + 1);
      }
    });
  };
  if (level !== "1") {
    walk(permData.value, 0);
  }
  return keys;
}
function changeOpen(v) {
  permExpandedKeys.value = computeExpandedKeys(v);
  permTreeKey.value += 1;
}

onMounted(() => {
  init();
});
</script>
<style lang="scss" scoped>
.role-list {
  height: 500px;
  overflow-y: auto;
  overscroll-behavior: contain;
  display: flex;
  flex-wrap: wrap;
}
.role-item {
  width: 50%;
  display: flex;
  padding: 20px 0;
  align-items: center;
  > .title {
    flex: 2;
    text-align: right;
  }
  > .content {
    flex: 10;
  }
}
@media (max-width: 640px) {
  .role-item {
    width: 100%;
  }
}
.btns {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  justify-content: center;
}
.btn-item {
  margin-right: 12px;
}
.title {
  font-weight: bold;
  margin-right: 20px;
}
</style>

<style lang="scss">
.role-edit-drawer .el-drawer__body {
  overscroll-behavior: contain;
}
.role-perm-dialog .el-dialog__body {
  max-height: calc(100vh - 220px);
  overflow-y: auto;
  overscroll-behavior: contain;
}
</style>
