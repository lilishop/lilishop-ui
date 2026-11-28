<template>
  <div class="search parameter-list-page">
    <el-card shadow="never" class="mgmt-filter-card">
      <el-form
        ref="searchFormRef"
        :model="searchForm"
        label-width="72px"
        class="parameter-filter-form"
        @submit.prevent
        @keyup.enter="handleSearch"
      >
        <el-row :gutter="16">
          <el-col :xs="24" :sm="12" :md="10" :lg="8" :xl="6">
            <el-form-item label="参数名称" prop="paramName">
              <el-input
                v-model="searchForm.paramName"
                name="param-search-name"
                autocomplete="off"
                type="text"
                placeholder="请输入参数名称"
                clearable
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

    <el-card shadow="never" class="table-card mt_10">
      <list-action-bar>
        <router-link v-slot="{ href, navigate }" :to="{ name: 'goods-parameter-edit' }" custom>
          <a :href="href" class="el-button el-button--primary param-nav-link" @click="navigate">添加参数</a>
        </router-link>
        <template #right>
          <span class="mgmt-total-count" aria-live="polite">共 <strong class="mgmt-total-num">{{ total }}</strong> 条参数</span>
        </template>
      </list-action-bar>

      <el-table
        ref="tableRef"
        v-loading="loading"
        :data="data"
        border
        stripe
        row-key="id"
        empty-text="暂无商品参数"
        style="width: 100%"
      >
        <el-table-column prop="paramName" label="参数名称" min-width="160" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row" class="mgmt-cell-primary">{{ row.paramName || "-" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="paramType" label="类型" width="110" align="center">
          <template #default="{ row }">
            <el-tag
              v-if="row"
              :type="row.paramType === 1 ? 'info' : 'primary'"
              size="small"
              effect="light"
            >
              {{ row.paramType === 1 ? "文本" : "单选" }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="options" label="参数值" min-width="240" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row && row.options">{{ row.options }}</span>
            <span v-else class="mgmt-empty-dash">-</span>
          </template>
        </el-table-column>
        <el-table-column prop="isIndex" label="是否检索" width="108" align="center">
          <template #default="{ row }">
            <el-tag
              v-if="row"
              :type="isTruthyFlag(row.isIndex) ? 'success' : 'info'"
              size="small"
              effect="light"
            >
              {{ isTruthyFlag(row.isIndex) ? "是" : "否" }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="144" align="center" fixed="right">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-row-actions">
              <router-link
                v-slot="{ href }"
                :to="{ name: 'goods-parameter-edit', query: { id: row.id } }"
                custom
              >
                <a :href="href" class="param-edit-link" @click="handleEditClick($event, row)">编辑</a>
              </router-link>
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
          @current-change="getDataList"
          @size-change="handleSizeChange"
        />
      </div>
    </el-card>
  </div>
</template>
<script setup>
import ListActionBar from "@/components/list-action-bar.vue";
import { ref } from "vue";
import { useTable } from "@/utils/useTable";
import { useRouter } from "vue-router";
import { deleteParams, getGoodsParamsPage } from "@/api/goods";
import { ElMessage, ElMessageBox } from "element-plus";

defineOptions({ name: "categoryParams" });

const router = useRouter();
const searchFormRef = ref(null);
const tableRef = ref(null);

const { loading, data, total, searchForm, getDataList, handleSearch, resetSearch } = useTable(
  getGoodsParamsPage,
  {
    pageSize: 20,
    form: { sort: "createTime", order: "desc", paramName: "" },
  }
);

function isTruthyFlag(val) {
  return val === 1 || val === "1" || val === true;
}

function handleSizeChange() {
  searchForm.pageNumber = 1;
  getDataList();
}

function handleReset() {
  resetSearch();
}

function goAdd() {
  router.push({ name: "goods-parameter-edit" });
}

function goEdit(row) {
  if (!row || !row.id) return;
  try {
    window.sessionStorage.setItem(`goods-parameter-edit:${row.id}`, JSON.stringify(row));
  } catch (e) {}
  router.push({ name: "goods-parameter-edit", query: { id: row.id } });
}

function handleEditClick(event, row) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
    return;
  }
  event.preventDefault();
  goEdit(row);
}

function remove(row) {
  ElMessageBox.confirm(`您确认要删除“${row.paramName || ""}”吗？`, "确认删除", { type: "warning" }).then(() => {
    return deleteParams(row.id).then((res) => {
      if (res && res.success) {
        ElMessage.success("删除成功");
        getDataList();
      }
    });
  }).catch(() => {});
}
</script>

<style lang="scss" scoped>
.param-nav-link {
  text-decoration: none;
}
.param-edit-link {
  color: var(--el-color-primary, #409eff);
  text-decoration: none;
  font-size: 13px;

  &:hover {
    color: var(--el-color-primary-light-3, #79bbff);
    text-decoration: underline;
  }

  &:focus-visible {
    outline: 2px solid var(--el-color-primary, #409eff);
    outline-offset: 2px;
    border-radius: 2px;
  }
}
</style>
