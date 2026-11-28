<template>
  <div class="search">
    <el-card shadow="never" class="mgmt-filter-card">
      <el-form
        ref="searchFormRef"
        :model="searchForm"
        label-width="72px"
        @submit.prevent="handleSearch"
      >
        <el-row :gutter="12">
          <el-col :xs="24" :sm="12" :md="6" :lg="5">
            <el-form-item label="会员名称" prop="memberName">
              <el-input
                v-model="searchForm.memberName"
                name="memberName"
                autocomplete="off"
                spellcheck="false"
                placeholder="请输入会员名称"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="6" :lg="5">
            <el-form-item label="店铺名称" prop="storeName">
              <el-input
                v-model="searchForm.storeName"
                name="storeName"
                autocomplete="off"
                placeholder="请输入店铺名称"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :md="12" :lg="9">
            <el-form-item label="申请时间">
              <el-date-picker
                v-model="selectDate"
                type="datetimerange"
                value-format="YYYY-MM-DD HH:mm:ss"
                clearable
                start-placeholder="开始时间"
                end-placeholder="结束时间"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :md="24" :lg="5" class="mgmt-filter-actions">
            <el-button type="primary" native-type="submit">搜索</el-button>
            <el-button @click="handleReset">重置</el-button>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <el-card shadow="never" class="mt_10">
      <div class="audit-table-bar">
        <span class="mgmt-total-count" aria-live="polite">
          共 <span class="mgmt-total-num">{{ formatInteger(total) }}</span> 家待审核店铺
        </span>
      </div>

      <el-table
        ref="table"
        v-loading="loading"
        border
        stripe
        row-key="id"
        :data="data"
        empty-text="暂无待审核店铺"
        style="width: 100%"
      >
        <el-table-column prop="storeName" label="店铺名称" min-width="180" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row" class="mgmt-cell-primary">{{ row.storeName || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="memberName" label="会员名称" min-width="140" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row">{{ row.memberName || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="storeAddressPath" label="所在地" min-width="220" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row">{{ row.storeAddressPath || "暂未填写" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="申请时间" width="176">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-tabular">{{ row.createTime || "—" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="84" align="right" fixed="right">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-row-actions">
              <router-link
                :to="{ path: '/shop-operation', query: { shopId: row.id } }"
                class="el-link el-link--primary mgmt-action-link"
              >
                查看
              </router-link>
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
          @size-change="() => { searchForm.pageNumber = 1; getDataList(); }"
        />
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useTable } from "@/utils/useTable";
import { getShopListData } from "@/api/shops";
import { formatInteger } from "@/utils/formatters";

defineOptions({ name: "shop-audit" });

const router = useRouter();
const selectDate = ref(null);
const searchFormRef = ref(null);
const table = ref(null);

const { loading, data, total, searchForm, getDataList, handleSearch, resetSearch } = useTable(
  getShopListData,
  {
    pageSize: 20,
    form: {
      sort: "createTime",
      order: "desc",
      startDate: "",
      endDate: "",
      storeName: "",
      memberName: "",
      storeDisable: "APPLYING",
    },
    beforeRequest: (p) => {
      const params = { ...p };
      if (selectDate.value && selectDate.value.length === 2) {
        params.startDate = selectDate.value[0];
        params.endDate = selectDate.value[1];
      } else {
        delete params.startDate;
        delete params.endDate;
      }
      return params;
    },
  }
);

function handleReset() {
  selectDate.value = null;
  resetSearch();
}

function edit(v) {
  router.push({ path: "/shop-operation", query: { shopId: v.id } });
}
</script>

<style lang="scss" scoped>
.audit-table-bar {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  margin-bottom: 12px;
}
</style>
