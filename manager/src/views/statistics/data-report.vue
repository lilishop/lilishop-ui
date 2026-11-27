<template>
  <div class="mgmt-page data-report">
    <el-card shadow="never">
      <div class="section-header">
        <span class="section-title">数据报表</span>
      </div>
      <p class="page-desc">选择报表模块查看销售数据统计与分析</p>
      <div class="module-grid">
        <div
          v-for="item in modules"
          :key="item.name"
          class="module-card"
          @click="goReport(item.name)"
        >
          <div class="module-icon">
            <el-icon :size="28">
              <component :is="item.icon" />
            </el-icon>
          </div>
          <div class="module-body">
            <div class="module-title">{{ item.title }}</div>
            <div class="module-desc">{{ item.desc }}</div>
          </div>
          <el-icon class="module-arrow"><ArrowRight /></el-icon>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { markRaw, ref } from "vue";
import { useRouter } from "vue-router";
import {
  ArrowRight,
  DataAnalysis,
  Document,
  Goods,
  TrendCharts,
} from "@element-plus/icons-vue";

defineOptions({ name: "data-report" });

const REPORT_MODULES = [
  {
    name: "storePerformanceReport",
    title: "店铺业绩报表",
    desc: "支付金额、营业额、转化率及同环比分析",
    icon: markRaw(TrendCharts),
  },
  {
    name: "goodsComparisonReport",
    title: "商品同比环比报表",
    desc: "商品销售金额、销量占比及同环比对比",
    icon: markRaw(DataAnalysis),
  },
  {
    name: "salesOrderDetailReport",
    title: "销售订单明细报表",
    desc: "订单流水、收款明细与优惠明细",
    icon: markRaw(Document),
  },
  {
    name: "goodsSalesSummaryReport",
    title: "商品销售汇总报表",
    desc: "商品销量、净销售额及优惠汇总",
    icon: markRaw(Goods),
  },
];

const router = useRouter();

const modules = ref(REPORT_MODULES);

function goReport(name) {
  router.push({ name });
}
</script>

<style scoped lang="scss">
.data-report {
  .section-header {
    display: flex;
    align-items: center;
    margin-bottom: 8px;
  }

  .section-title {
    font-size: 16px;
    font-weight: 600;
    color: var(--el-text-color-primary);
    padding-left: 10px;
    border-left: 3px solid var(--el-color-primary);
    line-height: 1.2;
  }

  .page-desc {
    margin: 0 0 20px;
    font-size: 13px;
    color: var(--el-text-color-secondary);
  }

  .module-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;
  }

  .module-card {
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 22px 20px;
    border: 1px solid var(--el-border-color-lighter);
    border-radius: 8px;
    background: #f8fafc;
    cursor: pointer;
    transition: border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;

    &:hover {
      border-color: var(--el-color-primary-light-5);
      background: #fff;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);

      .module-arrow {
        color: var(--el-color-primary);
        transform: translateX(3px);
      }
    }
  }

  .module-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 52px;
    height: 52px;
    border-radius: 10px;
    color: var(--el-color-primary);
    background: var(--el-color-primary-light-9);
    flex-shrink: 0;
  }

  .module-body {
    flex: 1;
    min-width: 0;
  }

  .module-title {
    margin-bottom: 6px;
    font-size: 15px;
    font-weight: 600;
    color: var(--el-text-color-primary);
  }

  .module-desc {
    font-size: 13px;
    line-height: 1.5;
    color: var(--el-text-color-secondary);
  }

  .module-arrow {
    color: var(--el-text-color-placeholder);
    flex-shrink: 0;
    transition: color 0.2s ease, transform 0.2s ease;
  }

  @media (max-width: 900px) {
    .module-grid {
      grid-template-columns: 1fr;
    }
  }
}
</style>
