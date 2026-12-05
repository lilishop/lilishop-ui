<!--
  商家端订单详情「发货记录」包裹卡片组件
  支持多包裹展示、快递/无需配送模式标签、运单号一键复制、商品缩略图/规格回填与最新物流轨迹预览。

  @author Bulbasaur
  @since 2026-12-06
-->
<template>
  <el-card v-if="orderPackages.length" class="mt_10 delivery-record-card">
    <div class="delivery-section-header">
      <div class="delivery-section-title-wrap">
        <span class="delivery-title-bar"></span>
        <span class="delivery-section-title">发货记录</span>
        <el-tag size="small" type="primary" effect="plain" round class="delivery-count-badge">
          共 {{ orderPackages.length }} 个包裹
        </el-tag>
      </div>
    </div>

    <div class="delivery-package-list">
      <div
        v-for="(pkg, pkgIdx) in orderPackages"
        :key="pkg.packageNo || pkg.id || pkgIdx"
        class="delivery-package-item"
      >
        <div class="pkg-bar">
          <div class="pkg-bar-left">
            <div class="pkg-index-tag">
              <el-icon class="pkg-icon" aria-hidden="true"><Box /></el-icon>
              <span>包裹 {{ orderPackages.length > 1 ? `#${pkgIdx + 1}` : "" }}</span>
            </div>

            <el-tag
              size="small"
              :type="getFulfillmentTagType(pkg.fulfillmentMode)"
              effect="light"
              class="pkg-mode-tag"
            >
              {{ getFulfillmentModeLabel(pkg.fulfillmentMode) }}
            </el-tag>

            <div v-if="!isNoDeliveryPackage(pkg)" class="pkg-express-group">
              <span class="express-name">{{ pkg.logisticsName || "快递物流" }}</span>
              <span class="express-divider" aria-hidden="true">/</span>
              <span class="express-no-label">运单号：</span>
              <span class="express-no numeric-value">{{ pkg.logisticsNo || "-" }}</span>
              <el-tooltip v-if="pkg.logisticsNo" content="复制运单号" placement="top">
                <button
                  type="button"
                  class="copy-icon-btn"
                  aria-label="复制运单号"
                  @click="$emit('copy-text', pkg.logisticsNo, '运单号')"
                >
                  <el-icon aria-hidden="true"><DocumentCopy /></el-icon>
                </button>
              </el-tooltip>
            </div>

            <div v-else class="pkg-no-express-group">
              <span class="no-express-text">无需物流配送</span>
              <span v-if="pkg.deliveryRemark" class="no-express-remark">（备注：{{ pkg.deliveryRemark }}）</span>
            </div>
          </div>

          <div class="pkg-bar-right">
            <div v-if="pkg.logisticsTime" class="pkg-time numeric-value">
              <el-icon class="clock-icon" aria-hidden="true" style="margin-right: 4px;"><Clock /></el-icon>
              <span>发货时间：{{ pkg.logisticsTime }}</span>
            </div>
            <el-button
              v-if="!isNoDeliveryPackage(pkg) && pkg.logisticsNo"
              type="primary"
              link
              size="small"
              class="pkg-track-btn"
              @click="$emit('check-logistics')"
            >
              <el-icon aria-hidden="true" style="margin-right: 3px;"><Van /></el-icon>查看物流
            </el-button>
          </div>
        </div>

        <div class="pkg-goods-container">
          <div
            v-for="(item, itemIdx) in pkg.orderPackageItemList || []"
            :key="item.orderItemSn || item.id || itemIdx"
            class="pkg-goods-row"
          >
            <div class="pkg-goods-img-box">
              <img
                :src="getPackageItemThumb(item, orderItems)"
                class="pkg-goods-img"
                :alt="item.goodsName ? `${item.goodsName} 商品图` : '商品图片'"
                width="52"
                height="52"
                loading="lazy"
              />
            </div>

            <div class="pkg-goods-detail">
              <div class="pkg-goods-title" :title="item.goodsName">
                {{ item.goodsName }}
              </div>
              <div v-if="getPackageItemSpecsText(item, orderItems)" class="pkg-goods-specs">
                {{ getPackageItemSpecsText(item, orderItems) }}
              </div>
            </div>

            <div class="pkg-goods-num-col">
              <span class="pkg-num-label">发货数量</span>
              <span class="pkg-num-val numeric-value">× {{ item.deliverNumber || 1 }}</span>
            </div>
          </div>
        </div>

        <div class="pkg-logistics-footer">
          <template v-if="!isNoDeliveryPackage(pkg)">
            <div v-if="hasPackageTraces(pkg)" class="pkg-trace-content">
              <el-tag size="small" type="success" effect="light" class="trace-status-tag">最新轨迹</el-tag>
              <span class="trace-time">
                {{ getLatestPackageTrace(pkg).AcceptTime || getLatestPackageTrace(pkg).acceptTime }}
              </span>
              <span
                class="trace-desc"
                :title="getLatestPackageTrace(pkg).AcceptStation || getLatestPackageTrace(pkg).remark"
              >
                {{ getLatestPackageTrace(pkg).AcceptStation || getLatestPackageTrace(pkg).remark }}
              </span>
              <el-button type="primary" link size="small" class="trace-more-btn" @click="$emit('check-logistics')">
                查看完整轨迹
              </el-button>
            </div>

            <div v-else class="pkg-trace-content">
              <el-tag size="small" type="info" effect="light" class="trace-status-tag">物流动态</el-tag>
              <span class="trace-desc">
                已生成 {{ pkg.logisticsName || "快递" }} 运单（{{ pkg.logisticsNo }}），等待快递网点揽收更新
              </span>
              <el-button type="primary" link size="small" class="trace-more-btn" @click="$emit('check-logistics')">
                查看物流
              </el-button>
            </div>
          </template>

          <template v-else>
            <div class="pkg-trace-content">
              <el-tag size="small" type="warning" effect="light" class="trace-status-tag">配送说明</el-tag>
              <span class="trace-desc">
                {{ pkg.deliveryRemark ? `配送说明：${pkg.deliveryRemark}` : "无需物流配送，商家已完成线上/线下交付" }}
              </span>
            </div>
          </template>
        </div>
      </div>
    </div>
  </el-card>
</template>

<script setup>
import { Box, Clock, DocumentCopy, Van } from "@element-plus/icons-vue";
import {
  getLatestPackageTrace,
  getPackageItemSpecsText,
  getPackageItemThumb,
  hasPackageTraces,
} from "@lilishop/shared/utils/orderDetail";
import { getFulfillmentModeLabel, isNoDeliveryPackage } from "@/utils/orderFulfill";

defineOptions({ name: "SellerOrderDeliveryRecords" });

defineProps({
  orderPackages: {
    type: Array,
    default: () => [],
  },
  orderItems: {
    type: Array,
    default: () => [],
  },
});

defineEmits(["check-logistics", "copy-text"]);

function getFulfillmentTagType(mode) {
  if (mode === "NO_DELIVERY") return "info";
  if (mode === "SPLIT") return "warning";
  return "primary";
}
</script>

<style lang="scss" scoped>
.delivery-record-card {
  border-radius: 8px;
  border: 1px solid #ebeef5;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.03);

  :deep(.el-card__body) {
    padding: 16px 20px 20px;
  }
}

.delivery-section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
  padding-bottom: 12px;
  border-bottom: 1px solid #f0f2f5;

  .delivery-section-title-wrap {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .delivery-title-bar {
    width: 3px;
    height: 15px;
    background: #409eff;
    border-radius: 2px;
  }

  .delivery-section-title {
    font-size: 15px;
    font-weight: 600;
    color: #1f2937;
    line-height: 1;
  }

  .delivery-count-badge {
    margin-left: 4px;
    font-size: 12px;
    height: 22px;
    line-height: 20px;
  }
}

.delivery-package-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.delivery-package-item {
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  background: #ffffff;
  overflow: hidden;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    border-color: #cbd5e1;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  }

  .pkg-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 10px;
    padding: 10px 16px;
    background: #f8fafc;
    border-bottom: 1px solid #e5e7eb;

    .pkg-bar-left {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 10px;
    }

    .pkg-index-tag {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      font-size: 13px;
      font-weight: 600;
      color: #1e293b;

      .pkg-icon {
        font-size: 15px;
        color: #3b82f6;
      }
    }

    .pkg-mode-tag {
      font-size: 12px;
      height: 22px;
      line-height: 20px;
      padding: 0 8px;
    }

    .pkg-express-group {
      display: inline-flex;
      align-items: center;
      font-size: 13px;
      background: #f1f5f9;
      padding: 3px 10px;
      border-radius: 4px;
      border: 1px solid #e2e8f0;

      .express-name {
        font-weight: 500;
        color: #334155;
      }

      .express-divider {
        margin: 0 6px;
        color: #94a3b8;
      }

      .express-no-label {
        color: #64748b;
      }

      .express-no {
        font-family: Consolas, Monaco, "Courier New", monospace;
        font-weight: 600;
        color: #0284c7;
        letter-spacing: 0.5px;
      }

      .copy-icon-btn {
        margin-left: 6px;
        padding: 2px;
        border: 0;
        border-radius: 4px;
        background: transparent;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        color: #3b82f6;
        transition: transform 0.15s ease, color 0.15s ease;

        &:hover {
          color: #2563eb;
          transform: scale(1.15);
        }

        &:focus-visible {
          outline: 2px solid #315efb;
          outline-offset: 1px;
        }
      }
    }

    .pkg-no-express-group {
      display: inline-flex;
      align-items: center;
      font-size: 13px;
      color: #64748b;

      .no-express-text {
        font-weight: 500;
        color: #475569;
      }

      .no-express-remark {
        color: #94a3b8;
        margin-left: 4px;
      }
    }

    .pkg-bar-right {
      display: flex;
      align-items: center;
      gap: 16px;
      font-size: 12px;

      .pkg-time {
        display: inline-flex;
        align-items: center;
        color: #64748b;

        .clock-icon {
          font-size: 13px;
        }
      }

      .pkg-track-btn {
        font-size: 12px;
        display: inline-flex;
        align-items: center;
        padding: 0;
      }
    }
  }

  .pkg-goods-container {
    padding: 6px 16px;
    background: #ffffff;

    .pkg-goods-row {
      display: flex;
      align-items: center;
      padding: 10px 0;
      border-bottom: 1px dashed #f1f5f9;

      &:last-child {
        border-bottom: none;
      }

      .pkg-goods-img-box {
        width: 46px;
        height: 46px;
        flex-shrink: 0;
        border-radius: 6px;
        border: 1px solid #e2e8f0;
        overflow: hidden;
        background: #f8fafc;
        display: flex;
        align-items: center;
        justify-content: center;

        .pkg-goods-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
      }

      .pkg-goods-detail {
        flex: 1;
        min-width: 0;
        margin-left: 12px;
        margin-right: 16px;

        .pkg-goods-title {
          font-size: 13px;
          font-weight: 500;
          color: #1e293b;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          line-height: 1.4;
        }

        .pkg-goods-specs {
          margin-top: 3px;
          font-size: 12px;
          color: #64748b;
          background: #f8fafc;
          display: inline-block;
          padding: 1px 6px;
          border-radius: 3px;
          border: 1px solid #edf2f7;
          line-height: 1.4;
        }
      }

      .pkg-goods-num-col {
        flex-shrink: 0;
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 2px;

        .pkg-num-label {
          font-size: 11px;
          color: #94a3b8;
        }

        .pkg-num-val {
          font-size: 14px;
          font-weight: 600;
          color: #0f172a;
          letter-spacing: 0.5px;
        }
      }
    }
  }

  .pkg-logistics-footer {
    padding: 9px 16px;
    background: #f8fafc;
    border-top: 1px solid #f1f5f9;

    .pkg-trace-content {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 10px;
      font-size: 12px;
      line-height: 1.5;

      .trace-status-tag {
        font-size: 11px;
        height: 20px;
        line-height: 18px;
        padding: 0 6px;
      }

      .trace-time {
        color: #64748b;
        font-family: Consolas, Monaco, monospace;
      }

      .trace-desc {
        color: #334155;
        font-weight: 500;
        flex: 1;
        min-width: 160px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .trace-more-btn {
        font-size: 12px;
        padding: 0;
        margin-left: auto;
      }
    }
  }
}

.numeric-value {
  font-variant-numeric: tabular-nums;
}

@media (prefers-reduced-motion: reduce) {
  .delivery-package-item,
  .delivery-package-item .pkg-bar .pkg-express-group .copy-icon-btn {
    transition: none;
  }
}
</style>
