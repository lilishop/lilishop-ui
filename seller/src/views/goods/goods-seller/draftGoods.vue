<template>
  <div class="search">
    <el-card shadow="never" class="mgmt-filter-card">
      <el-form
        ref="searchFormRef"
        :model="searchForm"
        label-width="76px"
        @submit.prevent="handleSearch"
      >
        <el-row :gutter="16">
          <el-col :xs="24" :sm="12" :md="8" :lg="6">
            <el-form-item label="商品名称" prop="goodsName">
              <el-input
                v-model="searchForm.goodsName"
                placeholder="请输入商品名称"
                clearable
                @keyup.enter="handleSearch"
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="6">
            <el-form-item label="商品编号" prop="id">
              <el-input
                v-model="searchForm.id"
                placeholder="请输入商品编号"
                clearable
                @keyup.enter="handleSearch"
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :md="8" :lg="12">
            <el-form-item class="form-actions">
              <el-button type="primary" class="search-btn" @click="handleSearch">搜索</el-button>
              <el-button @click="resetSearch">重置</el-button>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <el-card shadow="never" class="mt_10">
      <ListActionBar>
        <template #right>
          <span class="mgmt-total-count">共 <span class="mgmt-total-num">{{ total }}</span> 条记录</span>
        </template>
      </ListActionBar>

      <el-table
        ref="tableRef"
        v-loading="loading"
        border
        stripe
        :data="data"
        empty-text="暂无商品模板"
        style="width: 100%"
      >
        <el-table-column prop="id" label="编号" min-width="180" show-overflow-tooltip>
          <template #default="{ row }">
            <span class="mgmt-sn-primary mgmt-tabular">{{ row?.id || "-" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="商品原图" width="110" align="center">
          <template #default="{ row }">
            <img
              v-if="row && row.original"
              :src="row.original"
              width="80"
              height="60"
              loading="lazy"
              decoding="async"
              :alt="row.goodsName ? `${row.goodsName} 商品原图` : ''"
              class="draft-thumb"
            />
          </template>
        </el-table-column>
        <el-table-column prop="goodsName" label="商品名称" min-width="200" show-overflow-tooltip />
        <el-table-column label="商品价格" width="120" align="right">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-num-text">¥{{ formatMoney(row.price || 0) }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="175">
          <template #default="{ row }">
            <span class="mgmt-time-text">{{ row?.createTime || "-" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" align="center" width="140" fixed="right">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-row-actions">
              <router-link class="link-text mgmt-action-link" :to="editGoodsRoute(row)">编辑</router-link>
              <span class="mgmt-op-split" aria-hidden="true">|</span>
              <button
                type="button"
                class="link-text link-btn mgmt-action-link is-danger"
                @click="removeDraft(row.id)"
              >
                删除
              </button>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <div class="mt_10 mgmt-pagination-wrap">
        <el-pagination
          v-model:current-page="searchForm.pageNumber"
          v-model:page-size="searchForm.pageSize"
          :page-sizes="[10, 20, 50]"
          :total="total"
          layout="total, sizes, prev, pager, next, jumper"
          size="small"
          @current-change="getDataList"
          @size-change="() => { searchForm.pageNumber = 1; getDataList(); }"
        />
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, watch } from "vue";
import { useRoute } from "vue-router";
import ListActionBar from "@lilishop/shared/components/ListActionBar.vue";
import { formatMoney } from "@lilishop/shared/utils/formatters";
import { useTable } from "@/utils/useTable";
import { getDraftGoodsListData, deleteDraftGoods } from "@/api/goods";
import { Message, Modal } from "@/utils/message";

defineOptions({ name: "goods" });

const route = useRoute();

const searchFormRef = ref(null);
const tableRef = ref(null);

const { loading, data, total, searchForm, getDataList, handleSearch, resetSearch } = useTable(
  getDraftGoodsListData,
  {
    pageSize: 10,
    sort: "create_time",
    order: "desc",
    form: {
      goodsName: "",
      id: "",
      saveType: "TEMPLATE",
    },
  }
);

watch(
  () => route.query,
  () => {
    getDataList();
  }
);

/**
 * 生成商品模板编辑页路由位置
 * @param {object} v 草稿/模板行数据
 * @returns {object} 路由定位对象
 */
function editGoodsRoute(v) {
  return {
    name: "goods-template-operation-edit",
    query: { draftId: v.id },
  };
}

function removeDraft(id) {
  Modal.confirm({
    title: "确认删除",
    content: "您确认要删除id为 " + id + " 的模版吗?",
    loading: true,
    onOk: () => {
      deleteDraftGoods(id).then((res) => {
        Modal.remove();
        if (res.success) {
          Message.success("删除成功");
          getDataList();
        }
      });
    },
  });
}
</script>

<style lang="scss" scoped>
.draft-thumb {
  width: 80px;
  height: 60px;
  margin: 4px 0;
  object-fit: contain;
  vertical-align: middle;
  border-radius: 4px;
  border: 1px solid var(--el-border-color-lighter, #ebeef5);
}
.link-text {
  color: #409eff;
  cursor: pointer;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }

  &:focus-visible {
    outline: 2px solid #409eff;
    outline-offset: 2px;
    border-radius: 2px;
  }

  &.is-danger {
    color: #f56c6c;
  }
}
.link-btn {
  background: transparent;
  border: 0;
  padding: 0;
  font: inherit;
}
</style>
