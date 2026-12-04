<template>
  <div class="search">
    <el-card>
      <el-form :model="searchForm" inline label-width="80px" @keyup.enter="handleSearch">
        <el-form-item label="表单名称">
          <el-input v-model="searchForm.formName" clearable placeholder="模糊匹配" style="width: 220px" />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="searchForm.status" clearable placeholder="全部" style="width: 160px">
            <el-option label="启用" value="ENABLED" />
            <el-option label="停用" value="DISABLED" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button @click="resetSearch">重置</el-button>
          <el-button type="success" @click="goDesigner()">新建表单</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-card class="mt_10">
      <el-table v-loading="loading" :data="data" border style="width: 100%">
        <el-table-column prop="formName" label="表单名称" min-width="180" />
        <el-table-column label="状态" width="110" align="center">
          <template #default="{ row }">
            <el-switch
              :key="`${row.id}-${row.status}`"
              :model-value="row.status === 'ENABLED'"
              :aria-label="'切换' + (row.formName || '表单') + '启用状态'"
              @change="(val) => toggleStatus(row, val)"
            />
          </template>
        </el-table-column>
        <el-table-column label="字段数" width="90" align="center" class-name="numeric-cell">
          <template #default="{ row }">{{ fieldCount(row.formSchema) }}</template>
        </el-table-column>
        <el-table-column prop="updateTime" label="更新时间" min-width="170" class-name="numeric-cell" />
        <el-table-column label="操作" width="160" align="right" fixed="right">
          <template #default="{ row }">
            <router-link class="link-text" :to="designerRoute(row.id)">编辑</router-link>
            <span class="op-split" aria-hidden="true">|</span>
            <el-button link type="danger" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <div class="pager mt_10">
        <el-pagination
          v-model:current-page="searchForm.pageNumber"
          v-model:page-size="searchForm.pageSize"
          :total="total"
          layout="total, prev, pager, next"
          size="small"
          @current-change="loadData"
        />
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";
import { useTable } from "@/utils/useTable";
import { getRequest, postRequestWithNoForm, deleteRequest } from "@/libs/axios";
import { ElMessage, ElMessageBox } from "element-plus";
import { countFormFields } from "@/constants/systemForm";

defineOptions({ name: "appointmentSystemFormList" });

const router = useRouter();
const fieldCount = countFormFields;

const { loading, data, total, searchForm, getDataList: loadData, handleSearch, resetSearch } = useTable(
  (p) => getRequest("/appointment/system-forms", p),
  {
    pageSize: 10,
    form: {
      formName: "",
      status: "",
    },
  }
);

/**
 * 生成系统表单设计器路由位置
 * @param {string|number} [id] 表单ID，新建时不传
 * @returns {object} 路由定位对象
 */
function designerRoute(id) {
  return {
    name: "appointment-system-form-designer",
    query: id ? { id } : {},
  };
}

function goDesigner(id) {
  router.push(designerRoute(id));
}

function toggleStatus(row, enabled) {
  const status = enabled ? "ENABLED" : "DISABLED";
  postRequestWithNoForm("/appointment/system-forms", {
    id: row.id,
    formName: row.formName,
    formSchema: row.formSchema || "[]",
    status,
  }).then((res) => {
    if (res.success) {
      row.status = status;
      ElMessage.success(enabled ? "已启用" : "已停用");
    }
  });
}

function handleDelete(row) {
  ElMessageBox.confirm("确认删除该表单？", "提示", { type: "warning" }).then(() => {
    deleteRequest(`/appointment/system-forms/${row.id}`).then((res) => {
      if (res.success) {
        ElMessage.success("已删除");
        loadData();
      }
    });
  });
}
</script>

<style scoped>
.link-text {
  color: #409eff;
  cursor: pointer;
  text-decoration: none;
  font-size: 14px;
}
.link-text:hover {
  text-decoration: underline;
}
.link-text:focus-visible {
  outline: 2px solid #409eff;
  outline-offset: 2px;
  border-radius: 2px;
}
.op-split {
  margin: 0 6px;
  color: #dcdfe6;
}
.pager {
  display: flex;
  justify-content: flex-end;
}
:deep(.numeric-cell .cell) {
  font-variant-numeric: tabular-nums;
}
</style>
