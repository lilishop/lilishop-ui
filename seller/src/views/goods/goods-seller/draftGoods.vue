<template>
  <div class="search">
    <el-card>
      <el-form
        ref="searchFormRef"
        :model="searchForm"
        inline
        label-width="70px"
        class="search-form mb_10"
        @keyup.enter="handleSearch"
      >
        <el-form-item label="商品名称" prop="goodsName">
          <el-input v-model="searchForm.goodsName" placeholder="请输入商品名称" clearable style="width: 240px" />
        </el-form-item>
        <el-form-item label="商品编号" prop="id">
          <el-input v-model="searchForm.id" placeholder="商品编号" clearable style="width: 200px" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button @click="resetSearch">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-card class="mt_10">
      <el-table ref="tableRef" v-loading="loading" border :data="data" style="width: 100%">
        <el-table-column prop="id" label="编号" min-width="120" class-name="numeric-cell" />
        <el-table-column label="商品原图" width="120" align="center">
          <template #default="{ row }">
            <img
              :src="row.original"
              width="80"
              height="60"
              loading="lazy"
              decoding="async"
              alt=""
              class="draft-thumb"
            />
          </template>
        </el-table-column>
        <el-table-column prop="goodsName" label="商品名称" min-width="120" show-overflow-tooltip />
        <el-table-column label="商品价格" width="120" class-name="numeric-cell">
          <template #default="{ row }">
            <priceColorScheme :value="row.price || 0" :color="$mainColor" />
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" min-width="120" class-name="numeric-cell" />
        <el-table-column label="操作" align="right" width="150" fixed="right">
          <template #default="{ row }">
            <router-link class="link-text" :to="editGoodsRoute(row)">编辑</router-link>
            <span class="op-split" aria-hidden="true">|</span>
            <button type="button" class="link-text link-btn" @click="removeDraft(row.id)">删除</button>
          </template>
        </el-table-column>
      </el-table>

      <div class="mt_10" style="display: flex; justify-content: flex-end">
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
  margin: 10px 0;
  object-fit: contain;
  vertical-align: middle;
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
}
.link-btn {
  background: transparent;
  border: 0;
  padding: 0;
  font: inherit;
}
.op-split {
  margin: 0 8px;
  color: #dcdee2;
}
:deep(.numeric-cell .cell) {
  font-variant-numeric: tabular-nums;
}
</style>
