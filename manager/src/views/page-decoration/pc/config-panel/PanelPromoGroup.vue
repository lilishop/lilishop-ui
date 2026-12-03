<template>
  <div class="panel-promo-group">
    <!-- 1. 活动卡片列表 -->
    <div class="panel-section">
      <div class="section-title flex-between">
        <span>活动卡片 ({{ options.cards?.length || 0 }})</span>
      </div>

      <div class="cards-list" v-if="Array.isArray(options.cards) && options.cards.length">
        <div
          v-for="(card, idx) in options.cards"
          :key="idx"
          class="promo-card-item"
        >
          <!-- 顶部序号与工具按钮 -->
          <div class="card-header">
            <span class="card-idx-badge">活动卡 {{ idx + 1 }}{{ card.title ? ` · ${card.title}` : '' }}</span>
            <div class="card-actions">
              <el-button
                link
                size="small"
                :disabled="idx === 0"
                @click="moveCard(idx, -1)"
                title="上移"
              >
                <el-icon><Top /></el-icon>
              </el-button>
              <el-button
                link
                size="small"
                :disabled="idx === options.cards.length - 1"
                @click="moveCard(idx, 1)"
                title="下移"
              >
                <el-icon><Bottom /></el-icon>
              </el-button>
              <el-button
                link
                type="danger"
                size="small"
                @click="options.cards.splice(idx, 1)"
                title="删除活动卡"
              >
                <el-icon><Delete /></el-icon>
              </el-button>
            </div>
          </div>

          <!-- 卡片属性输入 -->
          <div class="card-inputs">
            <div
              v-for="field in IMAGE_FIELDS"
              :key="field.key"
              class="input-row"
            >
              <span class="field-label">{{ field.label }}</span>
              <div class="picker-flex-wrap">
                <div
                  class="thumb-preview-box"
                  @click="handleSelectImage(card, field)"
                  :title="card[field.key] ? '点击更换图片' : '点击选择图片'"
                >
                  <template v-if="card[field.key]">
                    <img :src="card[field.key]" :alt="field.label" class="preview-img" />
                    <span class="thumb-clear-btn" @click.stop="card[field.key] = ''" title="清除图片">
                      <el-icon><Close /></el-icon>
                    </span>
                  </template>
                  <template v-else>
                    <el-icon class="thumb-empty-icon"><Picture /></el-icon>
                    <span class="thumb-empty-tip">选图</span>
                  </template>
                </div>

                <div class="input-with-action">
                  <el-input
                    v-model="card[field.key]"
                    size="small"
                    placeholder="图片 URL，可直接粘贴或选择"
                    clearable
                  />
                  <el-button
                    size="small"
                    class="action-picker-btn"
                    @click="handleSelectImage(card, field)"
                  >
                    <el-icon class="mr-4"><Picture /></el-icon>
                    <span>选择图片</span>
                  </el-button>
                </div>
              </div>
            </div>

            <div class="input-row">
              <span class="field-label">活动标题</span>
              <el-input v-model="card.title" size="small" placeholder="如：新品首发" maxlength="20" clearable />
            </div>

            <div class="input-row">
              <span class="field-label">角标</span>
              <el-input v-model="card.tag" size="small" placeholder="如：抢先体验、HOT（为空不显示）" maxlength="8" clearable />
            </div>

            <div class="input-row">
              <span class="field-label">活动说明</span>
              <el-input v-model="card.desc" size="small" placeholder="如：首单专享特惠" maxlength="30" clearable />
            </div>

            <div class="input-row inline">
              <span class="field-label">主题色</span>
              <div class="color-wrap">
                <el-color-picker v-model="card.themeColor" size="small" :predefine="PREDEFINE_COLORS" />
                <span class="color-val">{{ card.themeColor || DEFAULT_PROMO_THEME_COLOR }}</span>
              </div>
            </div>

            <div class="input-row">
              <span class="field-label">链接</span>
              <div class="link-picker-wrap">
                <el-input
                  v-model="card.url"
                  size="small"
                  placeholder="跳转链接（如 /goodsList?keyword=新品）"
                  clearable
                >
                  <template #prefix>
                    <el-icon class="link-input-icon"><Link /></el-icon>
                  </template>
                </el-input>
                <el-button
                  type="primary"
                  plain
                  size="small"
                  class="action-picker-btn link-btn"
                  @click="handleSelectLink(card)"
                >
                  <el-icon class="mr-4"><Link /></el-icon>
                  <span>选择链接</span>
                </el-button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="empty-cards-tip" v-else>
        <span>暂无活动卡，请点击下方“添加活动卡”</span>
      </div>

      <el-button class="add-card-btn" size="small" @click="handleAddCard">
        <el-icon class="mr-4"><Plus /></el-icon> 添加活动卡
      </el-button>
    </div>

    <!-- 2. 卡片样式 -->
    <div class="panel-section">
      <div class="section-title">卡片样式</div>
      <div class="form-item">
        <span class="item-label">图片圆角</span>
        <el-input-number
          v-model="options.radius"
          :min="0"
          :max="50"
          size="small"
          controls-position="right"
        />
      </div>
      <div class="form-item">
        <span class="item-label">间距</span>
        <el-input-number
          v-model="options.gap"
          :min="0"
          :max="60"
          size="small"
          controls-position="right"
        />
      </div>
      <div class="form-item">
        <span class="item-label">每行最多</span>
        <el-radio-group :model-value="options.columns || 0" size="small" @change="handleColumnsChange">
          <el-radio-button :label="0">自动</el-radio-button>
          <el-radio-button :label="2">2</el-radio-button>
          <el-radio-button :label="3">3</el-radio-button>
          <el-radio-button :label="4">4</el-radio-button>
        </el-radio-group>
      </div>
      <div class="form-tip">按卡片数量自动排列，每行最多 4 张；组件宽度较窄时自动减少列数并换行。</div>
    </div>
  </div>
</template>

<script setup>
import { inject, watch } from 'vue';
import { Plus, Delete, Link, Picture, Close, Top, Bottom } from '@element-plus/icons-vue';
import { ElMessageBox } from 'element-plus';
import {
  DEFAULT_PROMO_GAP,
  DEFAULT_PROMO_RADIUS,
  DEFAULT_PROMO_THEME_COLOR
} from '../template/promoGroupUtils';

const props = defineProps({
  component: {
    type: Object,
    required: true
  },
  options: {
    type: Object,
    required: true
  }
});

/** 卡片图片类字段：活动图片与可选的卡片背景图 */
const IMAGE_FIELDS = [
  { key: 'image', label: '图片' },
  { key: 'bgImg', label: '卡片背景图（可选）' }
];

/** 主题色预设 */
const PREDEFINE_COLORS = ['#FF6600', '#FF3B30', '#F5A623', '#22C55E', '#2F80ED', '#7B61FF', '#EC4899'];

/** 全局图片选择器（来自 pc/index.vue） */
const openImagePicker = inject('openImagePicker', null);
/** 全局链接选择器（来自 pc/index.vue） */
const openLinkPicker = inject('openLinkPicker', null);

watch(() => props.options, migrateOptions, { immediate: true });

/**
 * 兼容旧数据：subtitle 迁移为活动说明 desc，补齐角标、主题色、图片、圆角与间距缺省值。
 * 旧 columns 保留，作为每行最多列数上限。
 * @param {Object} options 组件业务配置
 */
function migrateOptions(options) {
  if (!options) return;
  if (options.radius === undefined || options.radius === null) options.radius = DEFAULT_PROMO_RADIUS;
  if (options.gap === undefined || options.gap === null) options.gap = DEFAULT_PROMO_GAP;
  if (!Array.isArray(options.cards)) return;
  options.cards.forEach((card) => {
    if (!card) return;
    if (card.desc === undefined) {
      card.desc = card.subtitle || '';
      delete card.subtitle;
    }
    if (card.tag === undefined) card.tag = '';
    if (card.image === undefined) card.image = '';
    if (card.bgImg === undefined) card.bgImg = '';
    if (!card.themeColor) card.themeColor = DEFAULT_PROMO_THEME_COLOR;
  });
}

/**
 * 选择卡片图片（活动图片或卡片背景图）
 * @param {Object} card 当前卡片
 * @param {{key: string, label: string}} field 图片字段
 */
function handleSelectImage(card, field) {
  if (openImagePicker) {
    openImagePicker((url) => {
      if (url) card[field.key] = url;
    });
    return;
  }
  ElMessageBox.prompt(`请输入${field.label} URL 地址：`, `选择${field.label}`, {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    inputValue: card[field.key] || '',
    inputPattern: /^\S+$/,
    inputErrorMessage: '图片地址不能为空'
  })
    .then(({ value }) => {
      card[field.key] = value.trim();
    })
    .catch(() => {});
}

/**
 * 选择跳转链接，卡片无标题时使用链接标题回填
 * @param {Object} card 当前卡片
 */
function handleSelectLink(card) {
  if (openLinkPicker) {
    openLinkPicker(({ url, title }) => {
      if (url) card.url = url;
      if (!card.title && title) card.title = title;
    });
    return;
  }
  ElMessageBox.prompt('请输入跳转链接（如 /goodsList 或完整网址）：', '设置跳转链接', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    inputValue: card.url || '',
    inputPattern: /^\S+$/,
    inputErrorMessage: '链接不能为空'
  })
    .then(({ value }) => {
      card.url = value.trim();
    })
    .catch(() => {});
}

/**
 * 上移/下移卡片
 * @param {number} index 当前下标
 * @param {number} direction -1 上移，1 下移
 */
function moveCard(index, direction) {
  const cards = props.options.cards;
  const newIdx = index + direction;
  if (!Array.isArray(cards) || newIdx < 0 || newIdx >= cards.length) return;
  const [item] = cards.splice(index, 1);
  cards.splice(newIdx, 0, item);
}

/**
 * 添加一张空白活动卡
 */
function handleAddCard() {
  if (!Array.isArray(props.options.cards)) props.options.cards = [];
  props.options.cards.push({
    image: '',
    bgImg: '',
    title: '活动标题',
    tag: '',
    desc: '活动说明',
    themeColor: DEFAULT_PROMO_THEME_COLOR,
    url: ''
  });
}

/**
 * 设置每行最多列数：0 表示自动（删除 columns，最多 4 列）
 * @param {number} value 列数
 */
function handleColumnsChange(value) {
  if (value) {
    props.options.columns = value;
  } else {
    delete props.options.columns;
  }
}
</script>

<style lang="scss" scoped>
.panel-promo-group {
  .panel-section {
    margin-bottom: 20px;
    padding-bottom: 16px;
    border-bottom: 1px dashed #e2e8f0;

    .section-title {
      font-size: 13px;
      font-weight: 600;
      color: #0f172a;
      margin-bottom: 12px;

      &.flex-between {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
    }

    .form-item {
      display: flex;
      align-items: center;
      justify-content: space-between;

      .item-label {
        font-size: 12px;
        color: #475569;
      }
    }
  }

  .cards-list {
    display: flex;
    flex-direction: column;
    gap: 14px;

    .promo-card-item {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      padding: 12px;
      transition: border-color 0.2s, box-shadow 0.2s;

      &:hover {
        border-color: #cbd5e1;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
      }

      .card-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 10px;
        padding-bottom: 8px;
        border-bottom: 1px solid #edf2f7;

        .card-idx-badge {
          font-size: 12px;
          font-weight: 600;
          color: #334155;
        }

        .card-actions {
          display: flex;
          align-items: center;
          gap: 4px;
        }
      }

      .card-inputs {
        display: flex;
        flex-direction: column;
        gap: 10px;

        .input-row {
          display: flex;
          flex-direction: column;
          gap: 4px;

          .field-label {
            font-size: 11px;
            font-weight: 500;
            color: #64748b;
          }
        }

        .picker-flex-wrap {
          display: flex;
          align-items: center;
          gap: 8px;

          .thumb-preview-box {
            position: relative;
            width: 58px;
            height: 40px;
            border-radius: 4px;
            border: 1px dashed #cbd5e1;
            background: #ffffff;
            cursor: pointer;
            overflow: hidden;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
            transition: border-color 0.2s;

            &:hover {
              border-color: #409EFF;
            }

            .preview-img {
              width: 100%;
              height: 100%;
              object-fit: cover;
              display: block;
            }

            .thumb-empty-icon {
              font-size: 15px;
              color: #94a3b8;
            }

            .thumb-empty-tip {
              font-size: 10px;
              color: #94a3b8;
              line-height: 1;
              margin-top: 2px;
            }

            .thumb-clear-btn {
              position: absolute;
              top: 2px;
              right: 2px;
              background: rgba(0, 0, 0, 0.65);
              color: #ffffff;
              width: 14px;
              height: 14px;
              border-radius: 50%;
              display: flex;
              align-items: center;
              justify-content: center;
              font-size: 10px;
              cursor: pointer;

              &:hover {
                background: #ef4444;
              }
            }
          }

          .input-with-action {
            flex: 1;
            display: flex;
            align-items: center;
            gap: 6px;

            .action-picker-btn {
              flex-shrink: 0;
              padding: 0 10px;
            }
          }
        }

        .link-picker-wrap {
          display: flex;
          align-items: center;
          gap: 6px;

          .link-input-icon {
            color: #94a3b8;
          }

          .action-picker-btn {
            flex-shrink: 0;
            padding: 0 10px;

            &.link-btn {
              background: #ecf5ff;
              border-color: #b3d8ff;
              color: #409EFF;

              &:hover {
                background: #409EFF;
                color: #ffffff;
              }
            }
          }
        }

        .link-current-tag {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 11px;
          background: #eff6ff;
          border: 1px solid #dbeafe;
          border-radius: 4px;
          padding: 2px 8px;
          margin-top: 2px;
          overflow: hidden;

          .tag-label {
            color: #3b82f6;
            flex-shrink: 0;
            font-weight: 500;
          }

          .tag-val {
            color: #1e40af;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            font-family: monospace;
          }
        }
      }
    }
  }

  .empty-cards-tip {
    text-align: center;
    padding: 20px;
    color: #94a3b8;
    font-size: 12px;
    border: 1px dashed #cbd5e1;
    border-radius: 6px;
    background: #f8fafc;
  }

  .form-item + .form-item {
    margin-top: 10px;
  }

  .form-tip {
    margin-top: 8px;
    font-size: 11px;
    line-height: 16px;
    color: #94a3b8;
  }

  .input-row.inline {
    flex-direction: row !important;
    align-items: center;
    justify-content: space-between;
  }

  .color-wrap {
    display: flex;
    align-items: center;
    gap: 6px;

    .color-val {
      font-size: 11px;
      color: #64748b;
      font-family: monospace;
    }
  }

  .add-card-btn {
    width: 100%;
    margin-top: 10px;
    border-style: dashed;
  }

  .mr-4 {
    margin-right: 4px;
  }
}
</style>
