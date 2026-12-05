<!--
  商家端商品发布页：价格与规格库存分区组件。
  承接卡密商品提示、单/多规格模式切换、单规格编辑表格、多规格项构建器（含首规格图）、
  批量设置工具栏与多规格 SKU 明细表。

  @author Bulbasaur
  @since 2026-12-05
-->
<template>
  <div class="goods-sku-section">
    <div class="form-item-view">
      <el-alert
        v-if="isECouponGoods"
        class="mb_10"
        type="info"
        show-icon
        :closable="false"
        title="卡密库存不在这里填写。商品保存后，到商品列表的「卡池管理」导入卡密。"
      />

      <!-- 规格模式切换栏（对齐单/多规格设置） -->
      <div class="spec-mode-switch-bar">
        <el-checkbox v-model="isMultiSpec" size="large" @change="(val) => emit('multi-spec-change', val)">
          <span class="spec-checkbox-label">设置商品多规格</span>
        </el-checkbox>
      </div>

      <!-- 单规格模式 -->
      <div v-if="!isMultiSpec" class="single-spec-table-wrapper">
        <el-table :data="[singleSku]" border class="mt_10" style="width: 100%">
          <el-table-column label="图片" width="100" align="center">
            <template #default="{ row }">
              <div class="spec-sku-image-cell">
                <div v-if="row.images && row.images.length > 0" class="spec-sku-image-preview">
                  <img :src="row.images[0]" width="52" height="52" loading="lazy" decoding="async" alt="商品图片" />
                  <button
                    type="button"
                    class="spec-sku-image-mask"
                    aria-label="删除商品图片"
                    @click="row.images = []"
                  >
                    <el-icon aria-hidden="true"><Delete /></el-icon>
                  </button>
                </div>
                <button
                  v-else
                  type="button"
                  class="spec-sku-image-uploader"
                  title="点击选择图片，未选则默认取主图"
                  aria-label="选择商品规格图片"
                  @click="emit('open-single-sku-image')"
                >
                  <el-icon aria-hidden="true"><Plus /></el-icon>
                </button>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="SKU编码" min-width="160">
            <template #default="{ row }">
              <span>{{ row.sn || '保存后自动生成' }}</span>
            </template>
          </el-table-column>
          <el-table-column label="价格" min-width="160">
            <template #default="{ row }">
              <el-input
                v-model="row.price"
                inputmode="decimal"
                aria-label="商品价格"
                placeholder="请输入价格"
                type="number"
                clearable
              >
                <template #append>元</template>
              </el-input>
            </template>
          </el-table-column>
          <el-table-column v-if="needsLogistics" label="物流重量" min-width="150">
            <template #default="{ row }">
              <el-input
                v-model="row.weight"
                inputmode="decimal"
                aria-label="物流重量"
                placeholder="请输入重量"
                type="number"
                clearable
              >
                <template #append>kg</template>
              </el-input>
            </template>
          </el-table-column>
          <el-table-column v-if="!isECouponGoods && !isAppointmentGoods" label="库存" min-width="150">
            <template #default="{ row }">
              <el-input
                v-model="row.quantity"
                inputmode="numeric"
                aria-label="商品库存"
                placeholder="请输入库存"
                type="number"
                clearable
              >
                <template #append>{{ goodsUnit }}</template>
              </el-input>
            </template>
          </el-table-column>
          <el-table-column v-if="isAppointmentGoods" label="预约设置" min-width="160" align="center">
            <template #default="{ row }">
              <el-button link type="primary" @click="emit('open-appointment-capacity', row)">
                设置可预约数量
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>

      <!-- 多规格模式 -->
      <div v-else class="multi-spec-container">
        <!-- 规格项设置区 -->
        <div class="spec-builder-list">
          <div v-for="(item, $index) in skuInfo" :key="$index" class="spec-builder-row">
            <div class="spec-builder-left">
              <span class="spec-star">*</span>
              <el-input
                v-model="item.name"
                placeholder="规格项名称"
                class="spec-name-input"
                @blur="emit('spec-name-change', item, $index)"
              />
              <el-button
                v-if="skuInfo.length > 1"
                link
                type="danger"
                class="spec-del-link"
                @click="emit('remove-spec-item', $index, item)"
              >
                删除
              </el-button>
              <span v-else class="spec-del-disabled">删除</span>
            </div>

            <div class="spec-builder-right">
              <!-- 已添加的规格值标签流 -->
              <div v-for="(val, vIndex) in item.spec_values" :key="vIndex" class="spec-val-tag-wrap">
                <el-tag
                  closable
                  size="large"
                  class="spec-val-tag"
                  @close="emit('remove-spec-value', item, vIndex)"
                >
                  {{ val.value }}
                </el-tag>
                <!-- 若开启规格图片（仅首个规格项生效） -->
                <div v-if="$index === 0 && openImage" class="spec-val-img-box">
                  <div v-if="val.images && val.images.length > 0" class="spec-val-img-preview">
                    <img :src="val.images[0]" width="32" height="32" loading="lazy" decoding="async" alt="规格图" />
                    <button
                      type="button"
                      class="spec-val-img-mask"
                      aria-label="删除规格图片"
                      @click="val.images = []"
                    >
                      <el-icon aria-hidden="true"><Delete /></el-icon>
                    </button>
                  </div>
                  <button
                    v-else
                    type="button"
                    class="spec-val-img-uploader"
                    title="上传规格图片"
                    aria-label="上传规格图片"
                    @click="emit('open-spec-value-image', val)"
                  >
                    <el-icon aria-hidden="true"><Camera /></el-icon>
                  </button>
                </div>
              </div>

              <!-- 输入新规格值 -->
              <div class="spec-val-input-group">
                <el-input
                  v-model="newSkuValues[$index]"
                  placeholder="请输入规格值"
                  class="spec-val-input"
                  maxlength="30"
                  clearable
                  @keyup.enter="emit('add-spec-value', $index, item)"
                />
                <el-button
                  type="primary"
                  plain
                  class="spec-val-add-btn"
                  @click="emit('add-spec-value', $index, item)"
                >
                  添加规格值
                </el-button>
              </div>

              <!-- 首个规格项可开启规格图片 -->
              <div v-if="$index === 0" class="spec-image-checkbox">
                <el-checkbox v-model="openImage" @change="emit('open-image-change')">
                  添加规格图片
                </el-checkbox>
              </div>
            </div>
          </div>

          <!-- 添加规格项按钮 -->
          <div v-if="skuInfo.length < 5" class="spec-add-btn-row">
            <el-button class="add-spec-item-btn" @click="emit('add-sku-item')">
              <el-icon><Plus /></el-icon>
              <span>添加规格项</span>
            </el-button>
          </div>
        </div>

        <!-- 规格详细表格（平铺展示，无多余折叠条） -->
        <div class="multi-spec-table-section">
          <div class="spec-detail-hd">
            <div class="spec-detail-title">规格详细</div>
            <!-- 批量填充快捷工具（仅当有多行且非占位行时展示） -->
            <div v-if="skuTableData.length > 1 && !skuTableData[0]._isPlaceholder" class="spec-batch-fill-bar">
              <span class="batch-title">批量设置：</span>
              <el-input
                v-model="batchFillPrice"
                inputmode="decimal"
                aria-label="批量设置价格"
                placeholder="价格"
                clearable
                class="batch-fill-input"
              >
                <template #append>元</template>
              </el-input>
              <el-input
                v-if="needsLogistics"
                v-model="batchFillWeight"
                inputmode="decimal"
                aria-label="批量设置重量"
                placeholder="重量"
                clearable
                class="batch-fill-input"
              >
                <template #append>kg</template>
              </el-input>
              <el-input
                v-if="!isECouponGoods && !isAppointmentGoods"
                v-model="batchFillQuantity"
                inputmode="numeric"
                aria-label="批量设置库存"
                placeholder="库存"
                clearable
                class="batch-fill-input"
              >
                <template #append>{{ goodsUnit || "件" }}</template>
              </el-input>
              <el-button type="primary" class="batch-apply-btn" @click="emit('batch-apply')">
                应用
              </el-button>
            </div>
          </div>

          <el-table :data="skuTableData" border style="width: 100%">
            <el-table-column
              v-for="(col, colIndex) in skuTableColumn"
              :key="colIndex"
              :label="col.title"
              :prop="col.key"
              :min-width="col.minWidth || 120"
            >
              <template #default="{ row, $index }">
                <span v-if="col.key && !col.slot">{{ row[col.key] }}</span>
                <span v-else-if="col.slot === 'sn'">{{ row.sn || '保存后自动生成' }}</span>
                <el-input
                  v-else-if="col.slot === 'weight' && needsLogistics"
                  v-model="row.weight"
                  inputmode="decimal"
                  aria-label="规格重量"
                  clearable
                  placeholder="请输入重量"
                  @change="emit('update-sku-table', row, 'weight', $index)"
                >
                  <template #append>kg</template>
                </el-input>
                <el-button
                  v-else-if="col.slot === 'appointmentCapacity' && isAppointmentGoods"
                  link
                  type="primary"
                  @click="emit('open-appointment-capacity', row)"
                >
                  设置可预约数量
                </el-button>
                <el-input
                  v-else-if="col.slot === 'quantity' && isECouponGoods"
                  :model-value="row.quantity ?? 0"
                  aria-label="卡密库存"
                  disabled
                  placeholder="库存"
                >
                  <template #append>{{ goodsUnit }}</template>
                </el-input>
                <el-input
                  v-else-if="col.slot === 'quantity'"
                  v-model="row.quantity"
                  inputmode="numeric"
                  aria-label="规格库存"
                  clearable
                  placeholder="请输入库存"
                  @change="emit('update-sku-table', row, 'quantity', $index)"
                >
                  <template #append>{{ goodsUnit }}</template>
                </el-input>
                <el-input
                  v-else-if="col.slot === 'price'"
                  v-model="row.price"
                  inputmode="decimal"
                  aria-label="规格价格"
                  clearable
                  placeholder="请输入价格"
                  @change="emit('update-sku-table', row, 'price', $index)"
                >
                  <template #append>元</template>
                </el-input>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Camera, Delete, Plus } from "@element-plus/icons-vue";

defineOptions({ name: "GoodsSkuSection" });

const isMultiSpec = defineModel("isMultiSpec", { type: Boolean, default: false });
const openImage = defineModel("openImage", { type: Boolean, default: false });
const singleSku = defineModel("singleSku", { type: Object, required: true });
const skuInfo = defineModel("skuInfo", { type: Array, required: true });
const newSkuValues = defineModel("newSkuValues", { type: Array, required: true });
const skuTableData = defineModel("skuTableData", { type: Array, required: true });
const batchFillPrice = defineModel("batchFillPrice", { type: String, default: "" });
const batchFillWeight = defineModel("batchFillWeight", { type: String, default: "" });
const batchFillQuantity = defineModel("batchFillQuantity", { type: String, default: "" });

defineProps({
  skuTableColumn: {
    type: Array,
    default: () => [],
  },
  goodsUnit: {
    type: String,
    default: "",
  },
  needsLogistics: {
    type: Boolean,
    default: true,
  },
  isECouponGoods: {
    type: Boolean,
    default: false,
  },
  isAppointmentGoods: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits([
  "multi-spec-change",
  "open-single-sku-image",
  "open-spec-value-image",
  "open-appointment-capacity",
  "spec-name-change",
  "remove-spec-item",
  "remove-spec-value",
  "add-spec-value",
  "open-image-change",
  "add-sku-item",
  "batch-apply",
  "update-sku-table",
]);
</script>

<style lang="scss" scoped>
/* 单/多规格切换与单规格表格样式 */
.spec-mode-switch-bar {
  display: flex;
  align-items: center;
  margin-bottom: 16px;
  padding: 8px 16px;
  background: #f8f9fb;
  border-radius: 4px;
  border: 1px solid #ebeef5;

  .spec-checkbox-label {
    font-size: 14px;
    font-weight: 600;
    color: #303133;
  }
}

.single-spec-table-wrapper {
  width: 100%;
  margin-bottom: 16px;

  :deep(.el-table) {
    font-variant-numeric: tabular-nums;
  }
}

.spec-sku-image-cell {
  display: flex;
  align-items: center;
  justify-content: center;
}

.spec-sku-image-preview {
  position: relative;
  width: 52px;
  height: 52px;
  border-radius: 4px;
  overflow: hidden;
  border: 1px solid #dcdfe6;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .spec-sku-image-mask {
    position: absolute;
    inset: 0;
    padding: 0;
    border: 0;
    background: rgba(0, 0, 0, 0.55);
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    transition: opacity 0.2s;
    color: #fff;
    cursor: pointer;
    font-size: 16px;

    &:hover {
      color: #f56c6c;
    }

    &:focus-visible {
      opacity: 1;
      outline: 2px solid #fff;
      outline-offset: -3px;
    }
  }

  &:hover .spec-sku-image-mask,
  &:focus-within .spec-sku-image-mask {
    opacity: 1;
  }
}

.spec-sku-image-uploader {
  width: 52px;
  height: 52px;
  padding: 0;
  border: 1px dashed #dcdfe6;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #606266;
  background: #fafafa;
  transition: border-color 0.2s, color 0.2s, background-color 0.2s;

  &:hover {
    border-color: var(--el-color-primary, #409eff);
    color: var(--el-color-primary, #409eff);
    background: #f5f9ff;
  }

  &:focus-visible {
    outline: 2px solid var(--el-color-primary, #409eff);
    outline-offset: 2px;
  }
}

/* 多规格构建器样式 */
.multi-spec-container {
  width: 100%;
  margin-top: 12px;

  .spec-builder-list {
    margin-bottom: 20px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .spec-builder-row {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 16px;
    padding: 12px 16px;
    background: #fbfbfb;
    border: 1px solid #ebeef5;
    border-radius: 6px;
  }

  .spec-builder-left {
    display: inline-flex;
    align-items: center;
    gap: 8px;

    .spec-star {
      color: #f56c6c;
      font-weight: bold;
      font-size: 14px;
    }

    .spec-name-input {
      width: 140px;
    }

    .spec-del-link {
      font-size: 13px;
      padding: 0 4px;
    }

    .spec-del-disabled {
      font-size: 13px;
      color: #c0c4cc;
      cursor: not-allowed;
      padding: 0 4px;
    }
  }

  .spec-builder-right {
    display: inline-flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 10px;
    flex: 1;

    .spec-val-tag-wrap {
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }

    .spec-val-tag {
      font-size: 13px;
      height: 32px;
      line-height: 30px;
      border-radius: 4px;
    }

    .spec-val-img-box {
      width: 32px;
      height: 32px;

      .spec-val-img-preview {
        position: relative;
        width: 32px;
        height: 32px;
        border-radius: 4px;
        overflow: hidden;
        border: 1px solid #dcdfe6;

        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .spec-val-img-mask {
          position: absolute;
          inset: 0;
          padding: 0;
          border: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          opacity: 0;
          cursor: pointer;
          font-size: 14px;
          transition: opacity 0.2s;

          &:hover {
            color: #f56c6c;
          }

          &:focus-visible {
            opacity: 1;
            outline: 2px solid #fff;
            outline-offset: -2px;
          }
        }

        &:hover .spec-val-img-mask,
        &:focus-within .spec-val-img-mask {
          opacity: 1;
        }
      }

      .spec-val-img-uploader {
        width: 32px;
        height: 32px;
        padding: 0;
        border: 1px dashed #c0c4cc;
        border-radius: 4px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        color: #606266;
        font-size: 14px;
        background: #fff;
        transition: border-color 0.2s, color 0.2s;

        &:hover {
          border-color: var(--el-color-primary, #409eff);
          color: var(--el-color-primary, #409eff);
        }

        &:focus-visible {
          outline: 2px solid var(--el-color-primary, #409eff);
          outline-offset: 2px;
        }
      }
    }

    .spec-val-input-group {
      display: inline-flex;
      align-items: center;
      gap: 6px;

      .spec-val-input {
        width: 140px;
      }

      .spec-val-add-btn {
        height: 32px;
      }
    }

    .spec-image-checkbox {
      margin-left: 8px;
    }
  }

  .spec-add-btn-row {
    display: flex;
    align-items: center;

    .add-spec-item-btn {
      border-style: dashed;
      color: var(--el-color-primary, #409eff);
      border-color: var(--el-color-primary, #409eff);
      background: #fdfdfd;

      &:hover {
        background: #ecf5ff;
      }
    }
  }

  .multi-spec-table-section {
    margin-top: 16px;

    :deep(.el-table) {
      font-variant-numeric: tabular-nums;
    }

    .spec-detail-hd {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 12px;

      .spec-detail-title {
        font-size: 14px;
        font-weight: 600;
        color: #303133;
      }

      .spec-batch-fill-bar {
        display: inline-flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 10px;
        background: #f8f9fa;
        padding: 6px 12px;
        border-radius: 6px;
        border: 1px solid #ebeef5;

        .batch-title {
          font-size: 13px;
          font-weight: 500;
          color: #606266;
          white-space: nowrap;
        }

        .batch-fill-input {
          width: 140px;

          :deep(.el-input__inner) {
            text-align: left;
          }

          :deep(.el-input-group__append) {
            padding: 0 10px;
            background-color: #f5f7fa;
            color: #606266;
            font-size: 12px;
          }
        }

        .batch-apply-btn {
          margin-left: 4px;
        }
      }
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .spec-sku-image-preview .spec-sku-image-mask,
  .spec-sku-image-uploader,
  .multi-spec-container .spec-builder-right .spec-val-img-box .spec-val-img-preview .spec-val-img-mask,
  .multi-spec-container .spec-builder-right .spec-val-img-box .spec-val-img-uploader {
    transition: none;
  }
}
</style>
