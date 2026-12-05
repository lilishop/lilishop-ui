<template>
  <div class="wx-channel-category">
    <ListActionBar>
      <el-switch v-model="forceRefresh" active-text="强刷" inactive-text="缓存" @change="loadThirdCategories" />
      <template #right>
        <span class="mgmt-total-count">共 <span class="mgmt-total-num">{{ data.length }}</span> 条记录</span>
      </template>
    </ListActionBar>
    <el-table v-loading="loading" border stripe :data="data" empty-text="暂无视频号类目数据" style="width: 100%">
      <el-table-column prop="firstCatName" label="一级类目" min-width="150" show-overflow-tooltip />
      <el-table-column prop="secondCatName" label="二级类目" min-width="150" show-overflow-tooltip />
      <el-table-column prop="thirdCatName" label="三级类目" min-width="200" show-overflow-tooltip />
      <el-table-column label="三级类目ID" width="130" align="right">
        <template #default="{ row }">
          <span class="mgmt-num-text is-muted">{{ row?.thirdCatId ?? "-" }}</span>
        </template>
      </el-table-column>
      <el-table-column prop="qualification" label="类目资质" min-width="220" show-overflow-tooltip />
      <el-table-column label="类目资质类型" width="120" align="center">
        <template #default="{ row }">
          <el-tag v-if="row" :type="qualificationTagType(row.qualificationType)">
            {{ qualificationLabel(row.qualificationType) }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="productQualification" label="商品资质" min-width="220" show-overflow-tooltip />
      <el-table-column label="商品资质类型" width="120" align="center">
        <template #default="{ row }">
          <el-tag v-if="row" :type="qualificationTagType(row.productQualificationType)">
            {{ qualificationLabel(row.productQualificationType) }}
          </el-tag>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { getWxChannelsThirdCategory } from "@/api/index";
import ListActionBar from "@/components/list-action-bar.vue";

defineOptions({ name: "WxChannelsCategoryTab" });

const forceRefresh = ref(false);
const loading = ref(false);
const data = ref([]);

function qualificationLabel(val) {
  const map = { 0: "不需要", 1: "必填", 2: "选填" };
  return map[val] || "-";
}

function qualificationTagType(val) {
  if (val === 1) return "danger";
  if (val === 2) return "warning";
  return "success";
}

function loadThirdCategories() {
  loading.value = true;
  getWxChannelsThirdCategory({ forceRefresh: !!forceRefresh.value })
    .then((res) => {
      if (res && res.success) {
        data.value = Array.isArray(res.result) ? res.result : [];
      }
    })
    .finally(() => {
      loading.value = false;
    });
}

onMounted(() => {
  loadThirdCategories();
});
</script>
