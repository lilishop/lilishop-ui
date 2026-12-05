<!--
  运营后台订单流转日志右侧抽屉组件
  按时间线展示订单状态变更、操作人角色与日志内容。

  @author Bulbasaur
  @since 2026-12-06
-->
<template>
  <el-drawer
    :model-value="modelValue"
    title="订单流转日志"
    direction="rtl"
    size="540px"
    append-to-body
    destroy-on-close
    class="order-log-drawer"
    @update:model-value="$emit('update:modelValue', $event)"
  >
    <template #header>
      <div class="drawer-header-title">
        <el-icon><Tickets /></el-icon>
        <span>订单流转日志</span>
        <el-tag size="small" type="info" round class="ml_10">
          共 {{ orderLogs.length }} 条记录
        </el-tag>
      </div>
    </template>

    <div class="drawer-log-body">
      <el-timeline v-if="orderLogs.length > 0">
        <el-timeline-item
          v-for="(log, idx) in orderLogs"
          :key="idx"
          :timestamp="log.createTime"
          placement="top"
          type="primary"
        >
          <div class="log-timeline-card">
            <div class="log-meta-line">
              <el-tag size="small" :type="getOperatorTagType(log.operatorType)">
                {{ formatOperatorType(log.operatorType) }}
              </el-tag>
              <span class="operator-name font-mono">{{ log.operatorName || "系统" }}</span>
            </div>
            <div class="log-message-text">{{ log.message }}</div>
          </div>
        </el-timeline-item>
      </el-timeline>
      <el-empty v-else description="暂无订单流转日志" :image-size="80" />
    </div>
  </el-drawer>
</template>

<script setup>
import { Tickets } from "@element-plus/icons-vue";
import {
  formatOperatorType,
  getOperatorTagType,
} from "@lilishop/shared/utils/orderDetail";

defineOptions({ name: "ManagerOrderLogDrawer" });

defineProps({
  modelValue: {
    type: Boolean,
    default: false,
  },
  orderLogs: {
    type: Array,
    default: () => [],
  },
});

defineEmits(["update:modelValue"]);
</script>

<style lang="scss">
.order-log-drawer {
  .el-drawer__header {
    margin-bottom: 0 !important;
    padding: 16px 20px !important;
    border-bottom: 1px solid #e8eaec !important;

    .drawer-header-title {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 16px;
      font-weight: 600;
      color: #1e293b;

      .el-icon {
        color: #ff6a00;
        font-size: 18px;
      }
    }
  }

  .el-drawer__body {
    padding: 20px 24px 30px !important;
    overflow-y: auto !important;
    background: #f8fafc !important;
  }

  .drawer-log-body {
    padding: 4px 6px;

    .el-timeline-item {
      padding-bottom: 18px;
    }

    .el-timeline-item__timestamp {
      font-size: 12px;
      color: #64748b;
      margin-bottom: 8px;
      font-family: monospace;
    }

    .log-timeline-card {
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      padding: 12px 14px;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
      transition: box-shadow 0.2s ease, border-color 0.2s ease;

      &:hover {
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
        border-color: #cbd5e1;
      }

      .log-meta-line {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-bottom: 8px;

        .operator-name {
          font-size: 13px;
          color: #475569;
          font-weight: 600;
        }
      }

      .log-message-text {
        font-size: 13px;
        color: #1e293b;
        line-height: 1.6;
        word-break: break-all;
      }
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .order-log-drawer .drawer-log-body .log-timeline-card {
    transition: none;
  }
}
</style>
