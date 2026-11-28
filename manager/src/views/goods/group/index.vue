<template>
  <div class="goods-group-page search">
    <!-- 顶部筛选与操作栏 -->
    <el-card shadow="never" class="mgmt-filter-card">
      <el-form
        :model="searchForm"
        label-width="72px"
        class="group-filter-form"
        @submit.prevent
        @keyup.enter="handleSearch"
      >
        <el-row :gutter="16">
          <el-col :xs="24" :sm="12" :md="10" :lg="8" :xl="6">
            <el-form-item label="分组名称" prop="groupName">
              <el-input
                v-model="searchForm.groupName"
                name="goods-group-search-name"
                autocomplete="off"
                placeholder="请输入分组名称"
                clearable
                @clear="handleSearch"
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="14" :lg="16" :xl="18">
            <el-form-item class="form-actions">
              <el-button type="primary" :loading="loading" class="search-btn" @click="handleSearch">搜索</el-button>
              <el-button @click="handleReset">重置</el-button>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <!-- 分组数据表格卡片 -->
    <el-card shadow="never" class="table-card mt_10">
      <list-action-bar>
        <el-button type="primary" @click="openAdd">添加分组</el-button>
        <template #right>
          <span class="mgmt-total-count" aria-live="polite">共 <strong class="mgmt-total-num">{{ total }}</strong> 个分组</span>
        </template>
      </list-action-bar>

      <el-table
        ref="table"
        v-loading="loading"
        :data="data"
        border
        stripe
        row-key="id"
        empty-text="暂无商品分组"
        style="width: 100%"
        class="custom-group-table"
      >
        <!-- 分组ID -->
        <el-table-column prop="id" label="分组ID" min-width="180" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row" class="mgmt-num-text is-muted">{{ row.id || "-" }}</span>
          </template>
        </el-table-column>

        <!-- 分组名称 -->
        <el-table-column prop="groupName" label="分组名称" min-width="150" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row" class="mgmt-cell-primary">{{ row.groupName || "-" }}</span>
          </template>
        </el-table-column>

        <!-- 分组描述 -->
        <el-table-column prop="description" label="分组描述" min-width="210" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row && row.description">{{ row.description }}</span>
            <span v-else class="mgmt-empty-dash">-</span>
          </template>
        </el-table-column>

        <!-- 创建与更新时间分层对比 -->
        <el-table-column label="时间信息" width="212">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-time-stack">
              <span class="mgmt-time-line mgmt-tabular">
                <span class="mgmt-time-label">创建</span>{{ row.createTime || "-" }}
              </span>
              <span class="mgmt-time-line is-sub mgmt-tabular">
                <span class="mgmt-time-label">更新</span>{{ row.updateTime || "-" }}
              </span>
            </div>
          </template>
        </el-table-column>

        <!-- 操作栏 -->
        <el-table-column label="操作" width="144" align="center" fixed="right">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-row-actions">
              <el-button link type="primary" class="mgmt-action-link" @click="openEdit(row)">
                编辑
              </el-button>
              <span class="mgmt-op-split" aria-hidden="true">|</span>
              <el-button link type="danger" class="mgmt-action-link" @click="remove(row)">
                删除
              </el-button>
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
          @current-change="changePage"
          @size-change="changePageSize"
        />
      </div>
    </el-card>

    <!-- 添加 / 编辑商品分组抽屉 -->
    <el-drawer
      v-model="drawerVisible"
      :title="drawerMode === 'add' ? '添加商品分组' : '编辑商品分组'"
      direction="rtl"
      size="min(480px, 100vw)"
      append-to-body
      :close-on-click-modal="false"
      :close-on-press-escape="!submitLoading"
      :show-close="!submitLoading"
      :before-close="handleDrawerBeforeClose"
      destroy-on-close
      class="mgmt-form-drawer goods-group-drawer"
    >
      <div v-loading="detailLoading">
        <el-form
          ref="formRef"
          :model="formData"
          :rules="formRules"
          label-width="90px"
          scroll-to-error
          @submit.prevent="handleSubmit"
        >
          <el-form-item v-if="drawerMode === 'edit' && formData.id" label="分组ID">
            <span class="mgmt-tabular mgmt-cell-primary">{{ formData.id }}</span>
          </el-form-item>
          <el-form-item label="分组名称" prop="groupName">
            <el-input
              v-model="formData.groupName"
              name="goods-group-name"
              autocomplete="off"
              maxlength="30"
              show-word-limit
              clearable
              placeholder="请输入分组名称"
            />
          </el-form-item>
          <el-form-item label="分组描述" prop="description">
            <el-input
              v-model="formData.description"
              name="goods-group-description"
              autocomplete="off"
              type="textarea"
              :rows="4"
              maxlength="200"
              show-word-limit
              placeholder="请输入分组描述信息（选填）"
            />
          </el-form-item>
        </el-form>
      </div>
      <template #footer>
        <div class="mgmt-drawer-footer">
          <el-button :disabled="submitLoading" @click="requestCloseDrawer">取消</el-button>
          <el-button
            type="primary"
            :loading="submitLoading"
            :disabled="detailLoading"
            @click="handleSubmit"
          >
            确定
          </el-button>
        </div>
      </template>
    </el-drawer>
  </div>
</template>

<script setup>
import ListActionBar from "@/components/list-action-bar.vue";
import { ref, reactive, nextTick, onMounted } from "vue";
import * as API_Goods from "@/api/goods.js";
import { ElMessage, ElMessageBox } from "element-plus";

defineOptions({ name: "goodsGroup" });

const loading = ref(true);
const searchForm = reactive({
  pageNumber: 1,
  pageSize: 20,
  groupName: "",
});
const data = ref([]);
const total = ref(0);
const drawerVisible = ref(false);
const drawerMode = ref("add");
const detailLoading = ref(false);
const submitLoading = ref(false);
let detailRequestId = 0;

const formData = ref({
  id: "",
  groupName: "",
  description: "",
});

const validateGroupName = (_rule, value, callback) => {
  if (!value || !String(value).trim()) {
    callback(new Error("请输入分组名称"));
    return;
  }
  callback();
};

const formRules = reactive({
  groupName: [{ required: true, validator: validateGroupName, trigger: "blur" }],
});

const formRef = ref(null);
const initialFormSnapshot = ref("");

function getGroupFormSnapshot() {
  return JSON.stringify({
    groupName: formData.value?.groupName || "",
    description: formData.value?.description || "",
  });
}

function handleDrawerBeforeClose(done) {
  if (submitLoading.value) return;
  if (
    detailLoading.value ||
    !initialFormSnapshot.value ||
    getGroupFormSnapshot() === initialFormSnapshot.value
  ) {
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

function requestCloseDrawer() {
  handleDrawerBeforeClose(() => {
    drawerVisible.value = false;
  });
}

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
  API_Goods.getGoodsGroupByPage(searchForm)
    .then((res) => {
      loading.value = false;
      if (res && res.success && res.result) {
        data.value = res.result.records || [];
        total.value = res.result.total || 0;
      } else if (res && res.message) {
        ElMessage.error(res.message);
      }
    })
    .catch(() => {
      loading.value = false;
      ElMessage.error("加载商品分组失败");
    });
}

function openAdd() {
  detailRequestId += 1;
  detailLoading.value = false;
  drawerMode.value = "add";
  formData.value = { id: "", groupName: "", description: "" };
  initialFormSnapshot.value = getGroupFormSnapshot();
  drawerVisible.value = true;
  nextTick(() => {
    formRef.value?.clearValidate?.();
  });
}

function openEdit(row) {
  const reqId = ++detailRequestId;
  drawerMode.value = "edit";
  formData.value = {
    id: row.id,
    groupName: row.groupName || "",
    description: row.description || "",
  };
  initialFormSnapshot.value = getGroupFormSnapshot();
  drawerVisible.value = true;
  detailLoading.value = true;
  nextTick(() => {
    formRef.value?.clearValidate?.();
  });
  API_Goods.getGoodsGroup(row.id)
    .then((res) => {
      if (reqId !== detailRequestId) return;
      if (res && res.success && res.result) {
        formData.value = {
          id: res.result.id,
          groupName: res.result.groupName || "",
          description: res.result.description || "",
        };
        initialFormSnapshot.value = getGroupFormSnapshot();
      }
    })
    .catch(() => {
      if (reqId === detailRequestId) {
        ElMessage.error("获取分组详情失败");
      }
    })
    .finally(() => {
      if (reqId === detailRequestId) {
        detailLoading.value = false;
      }
    });
}

function handleSubmit() {
  if (submitLoading.value) return;
  formRef.value?.validate((valid) => {
    if (!valid) return;
    submitLoading.value = true;
    const isAdd = drawerMode.value === "add";
    const groupName = String(formData.value.groupName || "").trim();
    const description = String(formData.value.description || "").trim();
    const req = isAdd
      ? API_Goods.addGoodsGroup({ groupName, description })
      : API_Goods.updateGoodsGroup(formData.value.id, {
          id: formData.value.id,
          groupName,
          description,
        });
    req
      .then((res) => {
        if (res && res.success) {
          ElMessage.success(isAdd ? "添加成功" : "修改成功");
          initialFormSnapshot.value = getGroupFormSnapshot();
          drawerVisible.value = false;
          getData();
        } else if (res && res.message) {
          ElMessage.error(res.message);
        }
      })
      .catch(() => {
        ElMessage.error(isAdd ? "添加失败，请检查权限或后端接口" : "修改失败，请检查权限或后端接口");
      })
      .finally(() => {
        submitLoading.value = false;
      });
  });
}

function remove(row) {
  ElMessageBox.confirm(`确定删除分组“${row.groupName || "该分组"}”吗？`, "提示", {
    type: "warning",
    confirmButtonText: "确定删除",
    cancelButtonText: "取消",
  })
    .then(() => {
      return API_Goods.deleteGoodsGroup(row.id)
        .then((res) => {
          if (res && res.success) {
            ElMessage.success("删除成功");
            getData();
          } else if (res && res.message) {
            ElMessage.error(res.message);
          }
        })
        .catch(() => {
          ElMessage.error("删除失败，请检查权限或后端接口");
        });
    })
    .catch(() => {});
}

onMounted(() => {
  getData();
});
</script>

<style lang="scss">
.goods-group-drawer .el-drawer__body {
  overscroll-behavior: contain;
}
</style>
