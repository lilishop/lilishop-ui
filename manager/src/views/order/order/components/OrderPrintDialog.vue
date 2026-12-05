<!--
  运营后台订单发货单打印预览弹窗组件
  负责 A4 拣货出库联预览、矢量条码渲染、敏感手机号一键脱敏与浏览器打印触发。

  @author Bulbasaur
  @since 2026-12-06
-->
<template>
  <el-dialog
    :model-value="modelValue"
    :width="'min(900px, 94vw)'"
    top="4vh"
    destroy-on-close
    class="shipping-print-dialog"
    @update:model-value="$emit('update:modelValue', $event)"
  >
    <template #header>
      <div class="print-header-bar">
        <div class="print-title-group">
          <el-icon><Printer /></el-icon>
          <span class="dialog-title">发货单打印预览</span>
          <el-tag size="small" type="info" effect="plain">标准 A4 / 拣货出库联</el-tag>
        </div>
        <div class="print-header-actions">
          <el-button size="small" :type="printHiddenFlag ? 'warning' : 'default'" plain @click="toggleMask">
            {{ printHiddenFlag ? "取消信息脱敏" : "敏感信息脱敏" }}
          </el-button>
        </div>
      </div>
    </template>

    <div class="print-preview-container">
      <div id="printInfo" class="shipping-invoice-paper">
        <div class="invoice-wrap">
          <div class="inv-header">
            <div class="inv-title-box">
              <h2>{{ orderInfo.order?.storeName || "官方商城" }} · 发货出库清单</h2>
              <div class="inv-sub-title">SHIPPING LIST & PACKING SLIP · 仓库出库拣货核验联</div>
            </div>
            <div class="inv-meta-right">
              <svg
                class="barcode-svg"
                :viewBox="`0 0 ${barcodeSvgBars.totalWidth} 34`"
                width="180"
                height="34"
              >
                <rect
                  v-for="(b, idx) in barcodeSvgBars.bars"
                  :key="idx"
                  :x="b.x"
                  y="0"
                  :width="b.width"
                  height="34"
                  fill="#000000"
                />
              </svg>
              <div class="barcode-text">{{ orderInfo.order?.sn }}</div>
            </div>
          </div>

          <table class="inv-meta-table">
            <tbody>
              <tr>
                <td class="m-k">订单编号</td>
                <td class="m-v font-mono font-bold" style="width: 220px;">{{ orderInfo.order?.sn }}</td>
                <td class="m-k">下单时间</td>
                <td class="m-v">{{ orderInfo.order?.createTime }}</td>
              </tr>
              <tr>
                <td class="m-k">配送方式</td>
                <td class="m-v">{{ orderInfo.order?.logisticsName || "普通快递" }}</td>
                <td class="m-k">物流单号</td>
                <td class="m-v font-mono">{{ orderInfo.order?.logisticsNo || "待发货回传" }}</td>
              </tr>
              <tr>
                <td class="m-k">收件人</td>
                <td class="m-v font-bold">{{ orderInfo.order?.consigneeName }}（{{ formattedPrintMobile }}）</td>
                <td class="m-k">收货地址</td>
                <td class="m-v">{{ orderInfo.order?.consigneeAddressPath }}{{ orderInfo.order?.consigneeDetail }}</td>
              </tr>
              <tr>
                <td class="m-k">买家备注</td>
                <td colspan="3" class="m-v font-bold">
                  {{ orderInfo.order?.remark || "（无客户特殊留言）" }}
                </td>
              </tr>
            </tbody>
          </table>

          <table class="inv-table">
            <thead>
              <tr>
                <th style="width: 42px;">序号</th>
                <th style="text-align: left; padding-left: 8px;">商品信息 / 规格</th>
                <th style="width: 75px;">单价</th>
                <th style="width: 50px;">订购数</th>
                <th style="width: 50px;">实发数</th>
                <th style="width: 45px;">核验</th>
                <th style="width: 85px; text-align: right; padding-right: 8px;">金额小计</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(item, index) in orderInfo.orderItems || []" :key="index">
                <td style="text-align: center;">{{ index + 1 }}</td>
                <td style="padding-left: 8px;">
                  <div class="goods-title">{{ item.goodsName }}</div>
                  <div v-if="item.specs" class="goods-specs">
                    <span v-for="(val, key) in parseOrderItemSpecs(item.specs)" :key="key" style="margin-right: 8px;">
                      {{ key }}: {{ val }}
                    </span>
                  </div>
                </td>
                <td style="text-align: center;" class="font-mono">¥ {{ Number(item.unitPrice || 0).toFixed(2) }}</td>
                <td style="text-align: center; font-weight: bold;">{{ item.num }}</td>
                <td style="text-align: center; font-weight: bold;">{{ item.num }}</td>
                <td style="text-align: center;">
                  <span class="check-box-square"></span>
                </td>
                <td style="text-align: right; font-weight: bold; padding-right: 8px;" class="font-mono">
                  ¥ {{ Number(item.flowPrice || 0).toFixed(2) }}
                </td>
              </tr>
            </tbody>
          </table>

          <div class="inv-summary-bar">
            <div class="inv-summary-left">
              共计 {{ orderInfo.orderItems ? orderInfo.orderItems.length : 0 }} 种商品 / {{ totalGoodsNum }} 件
            </div>
            <div class="inv-summary-right font-mono">
              <div class="sum-item">
                <span>商品金额:</span>
                <span>¥ {{ unitPrice(orderPriceDetail.goodsPrice || orderInfo.order?.goodsPrice || 0) }}</span>
              </div>
              <div class="sum-item">
                <span>运费:</span>
                <span>+ ¥ {{ unitPrice(orderInfo.order?.freightPrice || 0) }}</span>
              </div>
              <div v-if="orderPriceDetail.discountPrice > 0" class="sum-item text-success">
                <span>优惠:</span>
                <span>- ¥ {{ unitPrice(orderPriceDetail.discountPrice) }}</span>
              </div>
              <div class="sum-item">
                <span style="font-weight: 700; color: #000;">订单应付总额:</span>
                <span class="sum-total">¥ {{ unitPrice(orderPriceDetail.flowPrice || orderInfo.order?.flowPrice || 0) }}</span>
              </div>
            </div>
          </div>

          <div class="inv-sign-area">
            <div>拣货员: <span class="sign-line"></span></div>
            <div>复核员: <span class="sign-line"></span></div>
            <div>打包员: <span class="sign-line"></span></div>
            <div>签收人: <span class="sign-line"></span></div>
          </div>

          <div class="inv-footer-note">
            * 感谢您的惠顾！请在签收时仔细核对商品及外包装完好无损，如遇少件、错发或破损，请于签收后联系客服处理。
          </div>
        </div>
      </div>
    </div>

    <template #footer>
      <div class="dialog-footer-actions">
        <span class="print-tip-text">建议使用标准 A4 纸纵向打印</span>
        <div>
          <el-button @click="$emit('update:modelValue', false)">关闭</el-button>
          <el-button type="primary" :icon="Printer" @click="handlePrintInvoice">
            立即打印发货单
          </el-button>
        </div>
      </div>
    </template>
  </el-dialog>
</template>

<script setup>
import { computed, ref } from "vue";
import { Printer } from "@element-plus/icons-vue";
import {
  generateOrderBarcodeBars,
  maskMobilePhone,
  parseOrderItemSpecs,
} from "@lilishop/shared/utils/orderDetail";
import { unitPrice } from "@/utils/filters";
import { printElement } from "@/utils/print";

defineOptions({ name: "ManagerOrderPrintDialog" });

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false,
  },
  orderInfo: {
    type: Object,
    default: () => ({ order: {}, orderItems: [] }),
  },
  orderPriceDetail: {
    type: Object,
    default: () => ({}),
  },
  totalGoodsNum: {
    type: Number,
    default: 0,
  },
});

defineEmits(["update:modelValue"]);

const printHiddenFlag = ref(false);
const barcodeSvgBars = generateOrderBarcodeBars();

const formattedPrintMobile = computed(() =>
  maskMobilePhone(props.orderInfo?.order?.consigneeMobile, printHiddenFlag.value)
);

function toggleMask() {
  printHiddenFlag.value = !printHiddenFlag.value;
}

function handlePrintInvoice() {
  printElement("printInfo", "发货单");
}
</script>

<style lang="scss">
.shipping-print-dialog {
  .el-dialog__header {
    margin-right: 0 !important;
    padding: 14px 20px !important;
    border-bottom: 1px solid #e2e8f0;
  }
  .el-dialog__body {
    padding: 16px !important;
    background: #f1f5f9 !important;
  }
  .el-dialog__footer {
    padding: 12px 20px !important;
    border-top: 1px solid #e2e8f0;
    background: #ffffff;
  }

  .print-header-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;

    .print-title-group {
      display: flex;
      align-items: center;
      gap: 10px;

      .el-icon {
        color: #ff6a00;
        font-size: 18px;
      }

      .dialog-title {
        font-size: 16px;
        font-weight: 600;
        color: #1e293b;
      }
    }
  }

  .print-preview-container {
    max-height: 72vh;
    overflow-y: auto;
    overflow-x: auto;
    display: flex;
    justify-content: center;
    padding: 12px 16px;

    .shipping-invoice-paper {
      width: 100%;
      max-width: 820px;
      min-width: 700px;
      box-sizing: border-box !important;
      background: #ffffff;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
      border-radius: 4px;

      * {
        box-sizing: border-box !important;
      }

      .invoice-wrap {
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "PingFang SC", "Microsoft YaHei", sans-serif;
        color: #000;
        padding: 20px 20px;
        background: #fff;
        line-height: 1.4;
        font-size: 12px;
        width: 100% !important;
        box-sizing: border-box !important;

        .inv-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          padding-bottom: 12px;
          border-bottom: 2px solid #000;
          margin-bottom: 12px;

          .inv-title-box h2 {
            margin: 0 0 4px;
            font-size: 20px;
            font-weight: 700;
            color: #000;
            letter-spacing: 1px;
          }
          .inv-sub-title {
            font-size: 11px;
            color: #555;
            text-transform: uppercase;
            letter-spacing: 0.5px;
          }

          .inv-meta-right {
            text-align: right;

            .barcode-svg {
              display: inline-block;
            }
            .barcode-text {
              font-family: monospace;
              font-size: 13px;
              font-weight: 700;
              margin-top: 2px;
              letter-spacing: 1px;
              color: #000;
            }
          }
        }

        .inv-meta-table {
          width: 100% !important;
          table-layout: fixed !important;
          border-collapse: collapse;
          border: 1px solid #000;
          margin-bottom: 12px;
          box-sizing: border-box !important;

          td {
            border: 1px solid #000;
            padding: 6px 8px;
            font-size: 12px;
            line-height: 18px;
            word-break: break-all;
            overflow-wrap: break-word;
          }
          .m-k {
            width: 72px;
            background: #f3f4f6;
            font-weight: 600;
            color: #111;
            text-align: center;
            white-space: nowrap;
          }
          .m-v {
            color: #000;
          }
        }

        .inv-table {
          width: 100% !important;
          table-layout: fixed !important;
          border-collapse: collapse;
          border: 1px solid #000;
          margin-bottom: 0 !important;
          box-sizing: border-box !important;

          th {
            background: #f3f4f6;
            color: #000;
            font-weight: 700;
            text-align: center;
            padding: 7px 4px;
            border: 1px solid #000;
          }
          td {
            padding: 6px 4px;
            border: 1px solid #000;
            color: #000;
            vertical-align: middle;
            word-break: break-all;
            overflow-wrap: break-word;
          }
          .goods-title {
            font-weight: 600;
            line-height: 1.35;
          }
          .goods-specs {
            font-size: 11px;
            color: #444;
            margin-top: 2px;
          }
          .check-box-square {
            display: inline-block;
            width: 14px;
            height: 14px;
            border: 1.5px solid #000;
            border-radius: 2px;
          }
        }

        .inv-summary-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 8px 12px;
          background: #f9fafb;
          border: 1px solid #000;
          border-top: none;
          margin-top: -1px;
          margin-bottom: 16px;
          font-size: 12px;
          box-sizing: border-box !important;

          .inv-summary-left {
            color: #222;
            font-weight: 600;
          }
          .inv-summary-right {
            display: flex;
            gap: 16px;
            align-items: baseline;

            .sum-item {
              display: flex;
              align-items: baseline;
              gap: 4px;
            }
            .sum-total {
              font-size: 15px;
              font-weight: 700;
              color: #000;
            }
          }
        }

        .inv-sign-area {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 12px;
          padding: 12px 6px 8px;
          border-top: 1px dashed #666;
          font-size: 12px;
          color: #222;
          margin-bottom: 8px;

          .sign-line {
            border-bottom: 1px solid #000;
            display: inline-block;
            width: 85px;
            height: 16px;
            vertical-align: middle;
            margin-left: 4px;
          }
        }

        .inv-footer-note {
          text-align: center;
          font-size: 11px;
          color: #666;
          padding-top: 6px;
          border-top: 1px solid #e5e7eb;
        }
      }
    }
  }

  .dialog-footer-actions {
    display: flex;
    align-items: center;
    justify-content: space-between;

    .print-tip-text {
      font-size: 13px;
      color: #64748b;
    }
  }
}
</style>
