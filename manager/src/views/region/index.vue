<template>
  <div class="search">
    <el-card shadow="never">
      <ListActionBar>
        <el-button type="primary" :loading="asyncLoading" @click="handleAsyncRegion">
          同步数据
        </el-button>
        <template #right>
          <span class="mgmt-total-count">共 <span class="mgmt-total-num">{{ tableData.length }}</span> 个顶级地区</span>
        </template>
      </ListActionBar>

      <el-table
        v-loading="loading"
        :data="tableData"
        row-key="id"
        border
        stripe
        lazy
        :load="loadChildren"
        :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
        empty-text="暂无行政区划数据"
        style="width: 100%"
      >
        <el-table-column prop="name" label="地区名称" min-width="200" show-overflow-tooltip />
        <el-table-column label="级别" width="100" align="center">
          <template #default="{ row }">
            <el-tag v-if="row" :type="levelTagType(row.level)">
              {{ levelMap[row.level] || row.level }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="区域编码" min-width="120">
          <template #default="{ row }">
            <span class="mgmt-num-text">{{ row?.adCode || "-" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="城市代码" min-width="120">
          <template #default="{ row }">
            <span v-if="row && row.cityCode && row.cityCode !== 'null'" class="mgmt-num-text is-muted">
              {{ row.cityCode }}
            </span>
            <span v-else class="mgmt-empty-dash">-</span>
          </template>
        </el-table-column>
        <el-table-column prop="center" label="经纬度" min-width="150" show-overflow-tooltip>
          <template #default="{ row }">
            <span class="mgmt-num-text is-muted">{{ row?.center || "-" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="排序" width="90" align="right">
          <template #default="{ row }">
            <span class="mgmt-num-text">{{ row?.orderNum ?? "-" }}</span>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from "vue";
import { ElMessage } from "element-plus";
import ListActionBar from "@/components/list-action-bar.vue";
import { Message, Modal } from "@/utils/message";
import { getChildRegion, asyncRegion } from "@/api/index";

const loading = ref(false);
const asyncLoading = ref(false);
const num = ref(10);
const tableData = ref([]);
const levelMap = reactive({
  country: "国家",
  province: "省份",
  city: "市",
  district: "区县",
  street: "街道",
});

function levelTagType(level) {
  const map = {
    country: "primary",
    province: "success",
    city: "warning",
    district: "info",
    street: "info",
  };
  return map[level] || "info";
}

function isLeafRegion(child, parentName = "") {
  return (
    child.level === "street" ||
    child.name === "台湾省" ||
    parentName === "香港特别行政区" ||
    parentName === "澳门特别行政区"
  );
}

function mapRegionRow(child, parentName = "") {
  return {
    ...child,
    cityCode: child.cityCode === "null" ? "" : child.cityCode,
    hasChildren: !isLeafRegion(child, parentName),
  };
}

function loadRoot() {
  loading.value = true;
  getChildRegion(0)
    .then((res) => {
      tableData.value = (res.result || []).map((item) => mapRegionRow(item));
    })
    .finally(() => {
      loading.value = false;
    });
}

function loadChildren(row, _treeNode, resolve) {
  getChildRegion(row.id).then((res) => {
    if (!res.result?.length) {
      resolve([]);
      return;
    }
    resolve(res.result.map((child) => mapRegionRow(child, row.name)));
  });
}

function handleAsyncRegion() {
  num.value = 10;
  Modal.confirm({
    title: "确定更新？",
    content: "更新后店铺以及用户地区绑定数据将全部错乱",
    onOk: () => {
      asyncLoading.value = true;
      let messageInstance = null;
      const showCountdown = () => {
        if (messageInstance) messageInstance.close();
        messageInstance = ElMessage.info({
          message: `地区数据将在 ${num.value} 秒后更新`,
          duration: 0,
          showClose: true,
        });
      };
      showCountdown();
      const number = setInterval(() => {
        num.value--;
        showCountdown();
      }, 1000);
      setTimeout(() => {
        clearInterval(number);
        if (messageInstance) messageInstance.close();
        ElMessage.closeAll();
        asyncRegion()
          .then(() => {
            Message.success("地区数据正在更新中！");
            loadRoot();
          })
          .finally(() => {
            asyncLoading.value = false;
          });
      }, 10000);
    },
  });
}

onMounted(() => {
  loadRoot();
});
</script>
