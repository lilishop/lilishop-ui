<template>
  <div class="member-group-page search">
    <!-- 分组筛选 -->
    <el-card shadow="never" class="mgmt-filter-card">
      <el-form :model="searchForm" label-width="76px" @submit.prevent @keyup.enter="handleSearch">
        <el-row :gutter="16">
          <el-col :xs="24" :sm="12" :lg="8" :xl="6">
            <el-form-item label="分组名称">
              <el-input
                v-model="searchForm.groupName"
                name="member-group-search-name"
                autocomplete="off"
                placeholder="请输入分组名称"
                clearable
                @clear="handleSearch"
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :lg="16" :xl="18">
            <el-form-item class="form-actions">
              <el-button type="primary" class="search-btn" :loading="loading" @click="handleSearch">搜索</el-button>
              <el-button @click="handleReset">重置</el-button>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <!-- 分组数据表格 -->
    <el-card shadow="never" class="table-card mt_10">
      <list-action-bar>
        <el-button type="primary" @click="openAdd">添加分组</el-button>
        <template #right>
          <span class="mgmt-total-count">
            共 <span class="mgmt-total-num">{{ total }}</span> 条
          </span>
        </template>
      </list-action-bar>

      <el-table
        ref="table"
        v-loading="loading"
        :data="data"
        empty-text="暂无客户分组数据"
        border
        stripe
        row-key="id"
        style="width: 100%"
        class="custom-group-table"
      >
        <!-- 名称为主、ID 为辅，保留完整分组标识供排查和核对。 -->
        <el-table-column label="分组信息" min-width="240">
          <template #default="{ row }">
            <div class="group-name" :title="row.groupName || '—'">{{ row.groupName || "—" }}</div>
            <div class="group-id" :title="String(row.id)">ID：{{ row.id }}</div>
          </template>
        </el-table-column>

        <!-- 分组人数 -->
        <el-table-column prop="memberCount" label="分组人数" width="110" align="right">
          <template #default="{ row }">
            <template v-if="row">
              <router-link
                v-if="row.memberCount > 0"
                class="link-text tabular-num"
                :to="{ name: 'memberList', query: { groupId: row.id } }"
              >
                {{ row.memberCount }} 人
              </router-link>
              <span v-else class="empty-member-count tabular-num">{{ row.memberCount ?? 0 }} 人</span>
            </template>
          </template>
        </el-table-column>

        <!-- 分组描述 -->
        <el-table-column prop="description" label="分组描述" min-width="240" show-overflow-tooltip>
          <template #default="{ row }">
            {{ row ? row.description || "—" : "—" }}
          </template>
        </el-table-column>

        <!-- 创建时间 -->
        <el-table-column prop="createTime" label="创建时间" width="170">
          <template #default="{ row }">
            <span class="tabular-num">{{ row?.createTime || "—" }}</span>
          </template>
        </el-table-column>

        <!-- 更新时间 -->
        <el-table-column prop="updateTime" label="更新时间" width="170">
          <template #default="{ row }">
            <span class="tabular-num">{{ row?.updateTime || "—" }}</span>
          </template>
        </el-table-column>

        <!-- 操作栏 -->
        <el-table-column label="操作" width="220" align="center" fixed="right">
          <template #default="{ row }">
            <template v-if="row">
              <router-link
                class="link-text"
                :to="{ name: 'memberList', query: { groupId: row.id } }"
              >
                查看会员
              </router-link>
              <span class="op-split" aria-hidden="true">|</span>
              <button type="button" class="link-text" @click="openEdit(row)">编辑</button>
              <span class="op-split" aria-hidden="true">|</span>
              <button type="button" class="link-text error-text" @click="remove(row)">删除</button>
            </template>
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
          @current-change="changePage"
          @size-change="changePageSize"
        />
      </div>
    </el-card>

    <!-- 添加分组抽屉 -->
    <el-drawer
      v-model="addFlag"
      title="添加分组"
      size="min(480px, 100vw)"
      append-to-body
      :close-on-click-modal="false"
      :before-close="handleAddDrawerBeforeClose"
      class="member-group-drawer"
      destroy-on-close
    >
      <el-form
        ref="addForm"
        :model="formAdd"
        :rules="rulesAdd"
        label-width="90px"
        scroll-to-error
        @submit.prevent="submitAdd"
      >
        <el-form-item label="分组名称" prop="groupName">
          <el-input
            v-model="formAdd.groupName"
            name="group-add-name"
            autocomplete="off"
            maxlength="30"
            show-word-limit
            placeholder="请输入分组名称"
          />
        </el-form-item>
        <el-form-item label="分组描述" prop="description">
          <el-input
            v-model="formAdd.description"
            name="group-add-description"
            autocomplete="off"
            type="textarea"
            :rows="3"
            maxlength="200"
            show-word-limit
            placeholder="请输入分组描述信息"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button :disabled="submitAddLoading" @click="requestCloseAddDrawer">取消</el-button>
        <el-button type="primary" :loading="submitAddLoading" @click="submitAdd">
          确定
        </el-button>
      </template>
    </el-drawer>

    <!-- 编辑分组抽屉 -->
    <el-drawer
      v-model="editFlag"
      title="编辑分组"
      size="min(480px, 100vw)"
      append-to-body
      :close-on-click-modal="false"
      :before-close="handleEditDrawerBeforeClose"
      class="member-group-drawer"
      destroy-on-close
    >
      <el-form
        ref="editForm"
        :model="formEdit"
        :rules="rulesEdit"
        label-width="90px"
        scroll-to-error
        @submit.prevent="submitEdit"
      >
        <el-form-item label="分组ID">
          <span class="tabular-num">{{ formEdit.id }}</span>
        </el-form-item>
        <el-form-item label="分组名称" prop="groupName">
          <el-input
            v-model="formEdit.groupName"
            name="group-edit-name"
            autocomplete="off"
            maxlength="30"
            show-word-limit
            placeholder="请输入分组名称"
          />
        </el-form-item>
        <el-form-item label="分组描述" prop="description">
          <el-input
            v-model="formEdit.description"
            name="group-edit-description"
            autocomplete="off"
            type="textarea"
            :rows="3"
            maxlength="200"
            show-word-limit
            placeholder="请输入分组描述信息"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button :disabled="submitEditLoading" @click="requestCloseEditDrawer">取消</el-button>
        <el-button type="primary" :loading="submitEditLoading" @click="submitEdit">
          确定
        </el-button>
      </template>
    </el-drawer>
  </div>
</template>

<script setup>
import { nextTick, onActivated, onMounted, reactive, ref } from "vue";
import * as API_Member from "@/api/member.js";
import { ElMessage, ElMessageBox } from "element-plus";
import ListActionBar from "@/components/list-action-bar.vue";

defineOptions({ name: "memberGroup" });

const addForm = ref(null);
const editForm = ref(null);
const editInitialSnapshot = ref("");

const loading = ref(true);
const searchForm = reactive({
  pageNumber: 1,
  pageSize: 20,
  groupName: "",
});
const data = ref([]);
const total = ref(0);
const addFlag = ref(false);
const editFlag = ref(false);
const submitAddLoading = ref(false);
const submitEditLoading = ref(false);

const formAdd = ref({
  groupName: "",
  description: "",
});

const formEdit = ref({
  id: "",
  groupName: "",
  description: "",
});

const rulesAdd = reactive({
  groupName: [{ required: true, message: "请输入分组名称", trigger: "blur" }],
});

const rulesEdit = reactive({
  groupName: [{ required: true, message: "请输入分组名称", trigger: "blur" }],
});

function handleSearch() {
  searchForm.pageNumber = 1;
  getData();
}

function handleReset() {
  searchForm.pageNumber = 1;
  searchForm.groupName = "";
  getData();
}

function changePage(v) {
  searchForm.pageNumber = v;
  getData();
}

function changePageSize(v) {
  searchForm.pageNumber = 1;
  searchForm.pageSize = v;
  getData();
}

function getData() {
  loading.value = true;
  API_Member.getMemberGroupByPage(searchForm)
    .then((res) => {
      loading.value = false;
      if (res && res.success && res.result) {
        const records = res.result.records || [];
        data.value = records;
        total.value = res.result.total || 0;

        // 遍历响应式代理 data.value，确保异步回填 memberCount 触发 Vue 3 视图更新
        data.value.forEach((row) => {
          if (row.memberCount == null) {
            API_Member.getMemberGroupUsers(row.id, { pageNumber: 1, pageSize: 1 })
              .then((userRes) => {
                if (userRes && userRes.success && userRes.result) {
                  row.memberCount = userRes.result.total || 0;
                } else {
                  row.memberCount = 0;
                }
              })
              .catch(() => {
                row.memberCount = 0;
              });
          }
        });
      }
    })
    .catch(() => {
      loading.value = false;
    });
}

/** 提取编辑表单快照，用于抽屉关闭前判断是否存在未保存修改。 */
function getEditGroupSnapshot(source) {
  const target = source || {};
  return JSON.stringify({
    groupName: target.groupName || "",
    description: target.description || "",
  });
}

function handleAddDrawerBeforeClose(done) {
  if (submitAddLoading.value) return;
  const { groupName, description } = formAdd.value;
  if (!(groupName && groupName.trim()) && !(description && description.trim())) {
    done();
    return;
  }
  ElMessageBox.confirm("当前表单有未保存的内容，确定关闭吗？", "提示", {
    type: "warning",
    confirmButtonText: "确定关闭",
    cancelButtonText: "继续编辑",
  })
    .then(() => done())
    .catch(() => {});
}

function requestCloseAddDrawer() {
  handleAddDrawerBeforeClose(() => {
    addFlag.value = false;
  });
}

function handleEditDrawerBeforeClose(done) {
  if (submitEditLoading.value) return;
  if (!editInitialSnapshot.value || getEditGroupSnapshot(formEdit.value) === editInitialSnapshot.value) {
    done();
    return;
  }
  ElMessageBox.confirm("当前修改尚未保存，确定关闭吗？", "提示", {
    type: "warning",
    confirmButtonText: "确定关闭",
    cancelButtonText: "继续编辑",
  })
    .then(() => done())
    .catch(() => {});
}

function requestCloseEditDrawer() {
  handleEditDrawerBeforeClose(() => {
    editFlag.value = false;
  });
}

function openAdd() {
  addFlag.value = true;
  nextTick(() => {
    if (addForm.value) addForm.value.resetFields();
    formAdd.value = { groupName: "", description: "" };
  });
}

function submitAdd() {
  addForm.value.validate((valid) => {
    if (!valid) return;
    submitAddLoading.value = true;
    API_Member.addMemberGroup(formAdd.value)
      .then((res) => {
        submitAddLoading.value = false;
        if (res && res.success) {
          ElMessage.success("添加成功");
          addFlag.value = false;
          getData();
        }
      })
      .catch(() => {
        submitAddLoading.value = false;
      });
  });
}

function openEdit(row) {
  editFlag.value = true;
  submitEditLoading.value = false;
  editInitialSnapshot.value = "";
  API_Member.getMemberGroup(row.id)
    .then((res) => {
      if (res && res.success && res.result) {
        formEdit.value = {
          id: res.result.id,
          groupName: res.result.groupName || "",
          description: res.result.description || "",
        };
      } else {
        formEdit.value = {
          id: row.id,
          groupName: row.groupName || "",
          description: row.description || "",
        };
      }
      editInitialSnapshot.value = getEditGroupSnapshot(formEdit.value);
    })
    .catch(() => {
      formEdit.value = {
        id: row.id,
        groupName: row.groupName || "",
        description: row.description || "",
      };
      editInitialSnapshot.value = getEditGroupSnapshot(formEdit.value);
    });
}

function submitEdit() {
  editForm.value.validate((valid) => {
    if (!valid) return;
    submitEditLoading.value = true;
    const { id, groupName, description } = formEdit.value;
    API_Member.updateMemberGroup(id, { groupName, description })
      .then((res) => {
        submitEditLoading.value = false;
        if (res && res.success) {
          ElMessage.success("修改成功");
          editInitialSnapshot.value = getEditGroupSnapshot(formEdit.value);
          editFlag.value = false;
          getData();
        }
      })
      .catch(() => {
        submitEditLoading.value = false;
      });
  });
}

function remove(row) {
  ElMessageBox.confirm(`确定删除分组“${row.groupName || "该分组"}”吗？`, "删除确认", {
    type: "warning",
    confirmButtonText: "确定删除",
    cancelButtonText: "取消",
  })
    .then(() => {
      API_Member.deleteMemberGroup(row.id).then((res) => {
        if (res && res.success) {
          ElMessage.success("删除成功");
          getData();
        } else if (res && res.message) {
          ElMessage.error(res.message);
        }
      });
    })
    .catch(() => {});
}

let hasMounted = false;
onMounted(() => {
  hasMounted = true;
  getData();
});
onActivated(() => {
  if (hasMounted) getData();
});
</script>

<style scoped lang="scss">
.member-group-page {
  .filter-form {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    margin-bottom: 0;

    :deep(.el-form-item) {
      margin-bottom: 0;
      margin-right: 16px;
    }
  }

  .pagination-wrap {
    display: flex;
    justify-content: flex-end;
  }
}

.group-name,
.group-id {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.group-name {
  color: #303133;
  font-weight: 600;
  line-height: 20px;
}
.group-id {
  margin-top: 2px;
  color: #606266;
  font-size: 12px;
  line-height: 18px;
  font-variant-numeric: tabular-nums;
}
.empty-member-count {
  color: #606266;
}
.tabular-num {
  font-variant-numeric: tabular-nums;
}

.link-text {
  display: inline-block;
  padding: 0;
  border: none;
  background: transparent;
  color: #2d8cf0;
  cursor: pointer;
  text-decoration: none;
  font: inherit;
  font-size: 14px;
  line-height: 1;

  &:hover {
    color: #57a3f3;
  }

  &:focus-visible {
    outline: 2px solid var(--el-color-primary, #409eff);
    outline-offset: 2px;
    border-radius: 2px;
  }

  &.error-text {
    color: #ed4014;

    &:hover {
      color: #f16643;
    }
  }
}

.op-split {
  margin: 0 8px;
  color: #dcdee2;
  font-size: 14px;
}
</style>

<style lang="scss">
.member-group-drawer .el-drawer__body {
  overscroll-behavior: contain;
}
</style>
