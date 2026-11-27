<template>
  <div v-loading="loading" class="live-detail-page">
    <el-card shadow="never" class="header-card">
      <div class="page-header-row">
        <div class="header-left">
          <span class="page-header-title">直播间详情</span>
          <el-tag
            v-if="liveForm.status"
            size="small"
            effect="light"
            :type="liveStatusTag(liveForm.status)"
          >
            {{ liveStatusText(liveForm.status) }}
          </el-tag>
          <span v-if="route.query.id" class="header-id mgmt-tabular">ID: {{ route.query.id }}</span>
        </div>
        <el-button @click="back">返回</el-button>
      </div>
    </el-card>

    <el-card shadow="never" class="info-card mt_10">
      <div class="section-header">
        <span class="section-indicator"></span>
        <span class="section-title">基本信息</span>
      </div>

      <el-descriptions :column="2" border class="custom-descriptions">
        <el-descriptions-item label="直播标题">
          <span class="mgmt-cell-primary">{{ liveForm.name || "—" }}</span>
        </el-descriptions-item>

        <el-descriptions-item label="直播状态">
          <el-tag
            v-if="liveForm.status"
            size="small"
            effect="light"
            :type="liveStatusTag(liveForm.status)"
          >
            {{ liveStatusText(liveForm.status) }}
          </el-tag>
          <span v-else class="mgmt-empty-dash">—</span>
        </el-descriptions-item>

        <el-descriptions-item label="主播昵称">
          <span>{{ liveForm.anchorName || "—" }}</span>
        </el-descriptions-item>

        <el-descriptions-item label="主播微信号">
          <span>{{ liveForm.anchorWechat || "—" }}</span>
        </el-descriptions-item>

        <el-descriptions-item label="直播时间" :span="2">
          <span v-if="times.length === 2 && (times[0] || times[1])" class="mgmt-tabular">
            {{ times[0] || "—" }} 至 {{ times[1] || "—" }}
          </span>
          <span v-else class="mgmt-empty-dash">—</span>
        </el-descriptions-item>
      </el-descriptions>
    </el-card>

    <el-card shadow="never" class="info-card mt_10">
      <div class="section-header">
        <span class="section-indicator"></span>
        <span class="section-title">直播间图片</span>
      </div>

      <div class="cover-grid">
        <div v-for="item in coverItems" :key="item.key" class="cover-item">
          <div class="cover-label">{{ item.label }}</div>
          <div class="cover-preview-box">
            <el-image
              v-if="liveForm[item.key]"
              :src="liveForm[item.key]"
              :preview-src-list="[liveForm[item.key]]"
              fit="cover"
              preview-teleported
              class="cover-image"
            />
            <div v-else class="cover-empty">暂无图片</div>
          </div>
          <div class="cover-hint">{{ item.hint }}</div>
        </div>
      </div>
    </el-card>

    <el-card v-if="route.query.id" shadow="never" class="info-card mt_10">
      <div class="section-header-row">
        <div class="section-header">
          <span class="section-indicator"></span>
          <span class="section-title">直播商品列表</span>
        </div>
        <span class="mgmt-total-count">
          共 <span class="mgmt-total-num">{{ formatInteger(liveData.length) }}</span> 件商品
        </span>
      </div>

      <div class="goods-tip">直播间前两个商品将自动被选为封面，伴随直播间在直播列表中显示。</div>

      <el-table
        border
        stripe
        :data="liveData"
        empty-text="暂无直播商品"
        style="width: 100%"
      >
        <el-table-column label="商品" min-width="280">
          <template #default="{ row, $index }">
            <div v-if="row" class="goods-cell">
              <el-image
                v-if="row.thumbnail || row.goodsImage"
                :src="row.thumbnail || row.goodsImage"
                :preview-src-list="[row.thumbnail || row.goodsImage]"
                fit="cover"
                preview-teleported
                class="goods-thumb"
              />
              <div class="goods-meta">
                <span class="mgmt-cell-primary">{{ row.goodsName || row.name || "—" }}</span>
                <el-tag v-if="$index === 0 || $index === 1" size="small" effect="light" type="warning">
                  封面商品
                </el-tag>
              </div>
            </div>
          </template>
        </el-table-column>

        <el-table-column label="价格" width="180" align="right">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-tabular">
              <span v-if="row.priceType == 1" class="mgmt-amount-strong">
                {{ $filters.unitPrice(row.price, "￥") }}
              </span>
              <span v-else-if="row.priceType == 2" class="mgmt-amount-strong">
                {{ $filters.unitPrice(row.price, "￥") }} 至 {{ $filters.unitPrice(row.price2, "￥") }}
              </span>
              <span v-else-if="row.priceType == 3">
                <span class="mgmt-amount-strong">{{ $filters.unitPrice(row.price, "￥") }}</span>
                <span class="original-price">{{ $filters.unitPrice(row.price2, "￥") }}</span>
              </span>
              <span v-else class="mgmt-empty-dash">—</span>
            </div>
          </template>
        </el-table-column>

        <el-table-column label="库存" width="110" align="right">
          <template #default="{ row }">
            <span v-if="row" class="mgmt-tabular">{{ formatInteger(row.quantity) }}</span>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { getLiveInfo } from "@/api/promotion";
import { unixToDate } from "@/utils/filters";
import { useAppStore } from "@/stores/app";
import { formatInteger } from "@/utils/formatters";

const route = useRoute();
const router = useRouter();
const appStore = useAppStore();

const loading = ref(false);
const liveForm = reactive({
  name: "",
  anchorName: "",
  anchorWechat: "",
  feedsImg: "",
  coverImg: "",
  shareImg: "",
  startTime: "",
  status: "",
});
const times = ref([]);
const liveData = ref([]);

const coverItems = [
  { key: "feedsImg", label: "分享卡片封面", hint: "建议像素 800×640，大小不超过 1M" },
  { key: "coverImg", label: "直播间背景墙", hint: "建议像素 1080×1920，大小不超过 1M" },
  { key: "shareImg", label: "直播间分享图", hint: "建议像素 800×640，大小不超过 1M" },
];

onMounted(() => {
  if (route.query.id) {
    getLiveDetail();
  }
});

function liveStatusText(status) {
  if (status === "NEW") return "未开始";
  if (status === "START") return "直播中";
  if (status === "END") return "已结束";
  return status || "—";
}

function liveStatusTag(status) {
  if (status === "NEW") return "primary";
  if (status === "START") return "success";
  return "info";
}

function back() {
  appStore.removeTag("live-detail");
  router.go(-1);
}

async function getLiveDetail() {
  loading.value = true;
  try {
    const result = await getLiveInfo(route.query.id);
    if (result && result.success && result.result) {
      const data = result.result;
      Object.keys(data).forEach((key) => {
        liveForm[key] = data[key];
      });
      liveData.value = Array.isArray(data.commodityList) ? data.commodityList : [];
      times.value = [
        data.startTime ? unixToDate(data.startTime, "yyyy-MM-dd hh:mm") : "",
        data.endTime ? unixToDate(data.endTime, "yyyy-MM-dd hh:mm") : "",
      ];
    }
  } finally {
    loading.value = false;
  }
}
</script>

<style lang="scss" scoped>
.live-detail-page {
  padding-bottom: 20px;
}

.page-header-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 10px;
}

.page-header-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--el-text-color-primary);
}

.header-id {
  font-size: 12px;
  color: var(--el-text-color-secondary);
}

.section-header-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;

  .section-header {
    margin-bottom: 0;
  }
}

.section-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 14px;

  .section-indicator {
    width: 4px;
    height: 16px;
    border-radius: 2px;
    background-color: var(--el-color-primary);
  }

  .section-title {
    font-size: 14px;
    font-weight: 600;
    color: var(--el-text-color-primary);
  }
}

.custom-descriptions {
  :deep(.el-descriptions__label) {
    width: 140px;
    background-color: #fafafa;
  }
}

.cover-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.cover-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.cover-label {
  font-size: 13px;
  font-weight: 500;
  color: var(--el-text-color-primary);
}

.cover-preview-box {
  width: 100%;
  height: 160px;
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 6px;
  overflow: hidden;
  background-color: #fafafa;
  display: flex;
  align-items: center;
  justify-content: center;
}

.cover-image {
  width: 100%;
  height: 100%;
}

.cover-empty {
  font-size: 12px;
  color: var(--el-text-color-placeholder);
}

.cover-hint {
  font-size: 12px;
  color: var(--el-text-color-secondary);
}

.goods-tip {
  margin-bottom: 12px;
  font-size: 12px;
  color: var(--el-text-color-secondary);
}

.goods-cell {
  display: flex;
  align-items: center;
  gap: 10px;
}

.goods-thumb {
  width: 44px;
  height: 44px;
  border-radius: 4px;
  flex-shrink: 0;
  border: 1px solid var(--el-border-color-lighter);
}

.goods-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.original-price {
  margin-left: 8px;
  color: var(--el-text-color-secondary);
  text-decoration: line-through;
  font-size: 12px;
}
</style>
