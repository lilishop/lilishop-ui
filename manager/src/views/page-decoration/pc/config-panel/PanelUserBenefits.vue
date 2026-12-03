<template>
  <div class="panel-user-benefits">
    <!-- 1. 用户问候与头像设置 -->
    <div class="panel-section">
      <div class="section-title">问候与头像设置</div>
      <div class="form-item">
        <span class="item-label">状态标签（未登录头像文字）</span>
        <el-input v-model="options.badgeText" size="small" placeholder="如：请登录" clearable />
      </div>
      <div class="form-item mt-10">
        <span class="item-label">欢迎主标语</span>
        <el-input v-model="options.welcomeText" size="small" placeholder="如：欢迎来到商城" clearable />
      </div>
      <div class="form-item mt-10">
        <span class="item-label">副标语提示</span>
        <el-input v-model="options.subtitle" size="small" placeholder="如：登录后查看专属权益" clearable />
      </div>

      <!-- 头像图片选择器 -->
      <div class="form-item mt-10">
        <span class="item-label">未登录头像</span>
        <div class="avatar-upload-box">
          <div class="avatar-preview-wrap" @click="pickImage(options, 'avatar')" title="点击选择/更换头像">
            <img v-if="options.avatar" :src="options.avatar" alt="avatar" class="avatar-img" />
            <div v-else class="avatar-empty">
              <el-icon><Picture /></el-icon>
              <span>选头像</span>
            </div>
            <div class="avatar-hover-tip" v-if="options.avatar">换图</div>
          </div>
          <div class="avatar-right-controls">
            <div class="avatar-input-row">
              <el-input v-model="options.avatar" size="small" placeholder="留空展示系统默认头像" clearable />
              <el-button size="small" class="action-picker-btn" @click="pickImage(options, 'avatar')">
                <el-icon class="mr-4"><Picture /></el-icon>
                <span>选择图片</span>
              </el-button>
            </div>
            <div class="sub-tip-text">推荐比例 1:1 圆形头像，建议尺寸 100x100px；登录后展示会员头像</div>
          </div>
        </div>
      </div>
    </div>

    <!-- 2. 登录 / 注册 / 退出按钮 -->
    <div class="panel-section">
      <div class="section-title">登录 / 注册 / 退出按钮</div>
      <div class="form-item">
        <span class="item-label">登录按钮文案</span>
        <el-input v-model="options.loginText" size="small" placeholder="登录" />
      </div>
      <div class="form-item mt-10">
        <span class="item-label">登录跳转链接</span>
        <div class="link-picker-wrap">
          <el-input v-model="options.loginUrl" size="small" placeholder="/login" clearable>
            <template #prefix><el-icon class="link-input-icon"><Link /></el-icon></template>
          </el-input>
          <el-button type="primary" plain size="small" class="action-picker-btn link-btn" @click="pickLink(options, 'loginUrl', '登录跳转链接')">
            <el-icon class="mr-4"><Link /></el-icon>
            <span>选择链接</span>
          </el-button>
        </div>
      </div>
      <div class="style-grid mt-10">
        <div class="style-cell">
          <span class="sub-label">登录文字色</span>
          <el-color-picker v-model="options.loginBtnColor" size="small" show-alpha />
        </div>
        <div class="style-cell">
          <span class="sub-label">登录背景色</span>
          <el-color-picker v-model="options.loginBtnBgColor" size="small" show-alpha />
        </div>
        <div class="style-cell">
          <span class="sub-label">登录字号(px)</span>
          <el-input-number v-model="options.loginBtnFontSize" size="small" :min="10" :max="24" controls-position="right" />
        </div>
      </div>

      <div class="form-item mt-10">
        <span class="item-label">注册按钮文案</span>
        <el-input v-model="options.registerText" size="small" placeholder="注册" />
      </div>
      <div class="form-item mt-10">
        <span class="item-label">注册跳转链接</span>
        <div class="link-picker-wrap">
          <el-input v-model="options.registerUrl" size="small" placeholder="/signUp" clearable>
            <template #prefix><el-icon class="link-input-icon"><Link /></el-icon></template>
          </el-input>
          <el-button type="primary" plain size="small" class="action-picker-btn link-btn" @click="pickLink(options, 'registerUrl', '注册跳转链接')">
            <el-icon class="mr-4"><Link /></el-icon>
            <span>选择链接</span>
          </el-button>
        </div>
      </div>
      <div class="style-grid mt-10">
        <div class="style-cell">
          <span class="sub-label">注册文字色</span>
          <el-color-picker v-model="options.registerBtnColor" size="small" show-alpha />
        </div>
        <div class="style-cell">
          <span class="sub-label">注册背景色</span>
          <el-color-picker v-model="options.registerBtnBgColor" size="small" show-alpha />
        </div>
        <div class="style-cell">
          <span class="sub-label">注册字号(px)</span>
          <el-input-number v-model="options.registerBtnFontSize" size="small" :min="10" :max="24" controls-position="right" />
        </div>
      </div>

      <div class="form-item mt-10">
        <span class="item-label">退出按钮文案</span>
        <el-input v-model="options.logoutText" size="small" placeholder="退出登录" />
        <div class="sub-tip-text">买家登录后，左按钮为“会员中心”（登录按钮样式），右按钮为退出（注册按钮样式）</div>
      </div>
    </div>

    <!-- 3. 权益入口（有序指标） -->
    <div class="panel-section">
      <div class="section-title">权益入口</div>
      <div v-if="!options.metrics.length" class="empty-tip">暂无权益入口，可在下方添加</div>
      <div v-for="(metric, mIdx) in options.metrics" :key="metric.key" class="metric-config-card" :class="{ 'mt-10': mIdx > 0 }">
        <div class="metric-config-head">
          <span class="metric-title">{{ metricName(metric.key) }}</span>
          <div class="head-actions">
            <el-switch v-model="metric.enabled" size="small" />
            <el-button link size="small" :disabled="mIdx === 0" title="上移" @click="moveItem(options.metrics, mIdx, -1)">
              <el-icon><ArrowUp /></el-icon>
            </el-button>
            <el-button link size="small" :disabled="mIdx === options.metrics.length - 1" title="下移" @click="moveItem(options.metrics, mIdx, 1)">
              <el-icon><ArrowDown /></el-icon>
            </el-button>
            <el-button link size="small" type="danger" title="删除" @click="options.metrics.splice(mIdx, 1)">
              <el-icon><Delete /></el-icon>
            </el-button>
          </div>
        </div>
        <div class="metric-inputs" v-if="metric.enabled !== false">
          <div class="sub-field">
            <span class="sub-label">展示文案</span>
            <el-input v-model="metric.label" size="small" :placeholder="metricName(metric.key)" />
          </div>
          <div class="sub-field mt-6">
            <span class="sub-label">跳转链接</span>
            <div class="link-picker-wrap">
              <el-input v-model="metric.url" size="small" :placeholder="metricDefaultUrl(metric.key)" clearable>
                <template #prefix><el-icon class="link-input-icon"><Link /></el-icon></template>
              </el-input>
              <el-button type="primary" plain size="small" class="action-picker-btn link-btn" @click="pickLink(metric, 'url', `${metricName(metric.key)}跳转链接`)">
                <el-icon class="mr-4"><Link /></el-icon>
                <span>选择链接</span>
              </el-button>
            </div>
          </div>
          <div class="style-grid mt-6">
            <div class="style-cell">
              <span class="sub-label">背景色</span>
              <el-color-picker v-model="metric.bgColor" size="small" show-alpha />
            </div>
            <div class="style-cell">
              <span class="sub-label">边框色</span>
              <el-color-picker v-model="metric.borderColor" size="small" show-alpha />
            </div>
          </div>
        </div>
      </div>
      <div v-if="missingMetricKeys.length" class="add-row mt-10">
        <el-button v-for="key in missingMetricKeys" :key="key" size="small" plain @click="addMetric(key)">
          <el-icon class="mr-4"><Plus /></el-icon>{{ metricName(key) }}
        </el-button>
      </div>
    </div>

    <!-- 4. 用户服务入口 -->
    <div class="panel-section">
      <div class="section-title">用户服务入口</div>
      <div v-if="!options.services.length" class="empty-tip">已全部删除，前台不展示服务入口</div>
      <div class="services-list">
        <div v-for="(srv, sIdx) in options.services" :key="sIdx" class="service-config-item">
          <div class="service-header-row">
            <span class="service-idx">{{ sIdx + 1 }}.</span>
            <el-input v-model="srv.name" size="small" placeholder="名称" style="width: 80px;" />
            <el-select v-model="srv.icon" size="small" style="width: 80px;">
              <el-option label="收藏" value="Star" />
              <el-option label="足迹" value="Clock" />
              <el-option label="红包" value="Present" />
              <el-option label="客服" value="Service" />
            </el-select>
            <div class="head-actions">
              <el-button link size="small" :disabled="sIdx === 0" title="上移" @click="moveItem(options.services, sIdx, -1)">
                <el-icon><ArrowUp /></el-icon>
              </el-button>
              <el-button link size="small" :disabled="sIdx === options.services.length - 1" title="下移" @click="moveItem(options.services, sIdx, 1)">
                <el-icon><ArrowDown /></el-icon>
              </el-button>
              <el-button link size="small" type="danger" title="删除" @click="options.services.splice(sIdx, 1)">
                <el-icon><Delete /></el-icon>
              </el-button>
            </div>
          </div>
          <div class="service-link-row mt-6">
            <div class="link-picker-wrap flex-1">
              <el-input v-model="srv.url" size="small" placeholder="跳转路径" clearable>
                <template #prefix><el-icon class="link-input-icon"><Link /></el-icon></template>
              </el-input>
              <el-button type="primary" plain size="small" class="action-picker-btn link-btn" @click="pickLink(srv, 'url', `【${srv.name || '服务入口'}】跳转链接`)">
                <el-icon class="mr-4"><Link /></el-icon>
                <span>选链接</span>
              </el-button>
            </div>
          </div>
        </div>
      </div>
      <el-button class="mt-10 full-btn" size="small" plain @click="addService">
        <el-icon class="mr-4"><Plus /></el-icon>添加服务入口
      </el-button>
    </div>

    <!-- 5. 底部扩展卡片 -->
    <div class="panel-section">
      <div class="section-title section-title-row">
        <span>底部扩展卡片</span>
        <el-switch v-model="options.extCard.enabled" size="small" />
      </div>
      <template v-if="options.extCard.enabled">
        <div class="form-item">
          <span class="item-label">卡片图片</span>
          <div class="avatar-upload-box">
            <div class="avatar-preview-wrap square" @click="pickImage(options.extCard, 'image')" title="点击选择/更换图片">
              <img v-if="options.extCard.image" :src="options.extCard.image" alt="" class="avatar-img" />
              <div v-else class="avatar-empty">
                <el-icon><Picture /></el-icon>
                <span>选图片</span>
              </div>
            </div>
            <div class="avatar-right-controls">
              <div class="avatar-input-row">
                <el-input v-model="options.extCard.image" size="small" placeholder="留空展示默认图标" clearable />
              </div>
              <div class="sub-tip-text">建议 1:1，尺寸 80x80px</div>
            </div>
          </div>
        </div>
        <div class="form-item mt-10">
          <span class="item-label">卡片标题</span>
          <el-input v-model="options.extCard.title" size="small" placeholder="品牌团" />
        </div>
        <div class="form-item mt-10">
          <span class="item-label">副标题</span>
          <el-input v-model="options.extCard.subtitle" size="small" placeholder="精选品牌权益专区" clearable />
        </div>
        <div class="form-item mt-10">
          <span class="item-label">角标（留空不显示）</span>
          <el-input v-model="options.extCard.badge" size="small" placeholder="HOT" clearable />
        </div>
        <div class="form-item mt-10">
          <span class="item-label">右侧文案（留空不显示）</span>
          <el-input v-model="options.extCard.moreText" size="small" placeholder="查看全部" clearable />
        </div>
        <div class="style-grid mt-10">
          <div class="style-cell">
            <span class="sub-label">背景色</span>
            <el-color-picker v-model="options.extCard.bgColor" size="small" show-alpha />
          </div>
        </div>
        <div class="form-item mt-10">
          <span class="item-label">跳转链接（留空跳转商品列表）</span>
          <div class="link-picker-wrap">
            <el-input v-model="options.extCard.url" size="small" placeholder="/goodsList" clearable>
              <template #prefix><el-icon class="link-input-icon"><Link /></el-icon></template>
            </el-input>
            <el-button type="primary" plain size="small" class="action-picker-btn link-btn" @click="pickLink(options.extCard, 'url', '扩展卡片跳转链接')">
              <el-icon class="mr-4"><Link /></el-icon>
              <span>选择链接</span>
            </el-button>
          </div>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup>
import { computed, inject, watch } from 'vue';
import { Picture, Link, ArrowUp, ArrowDown, Delete, Plus } from '@element-plus/icons-vue';
import { ElMessageBox } from 'element-plus';
import {
  METRIC_KEYS,
  METRIC_META,
  LEGACY_METRIC_URLS,
  DEFAULT_SERVICES,
  DEFAULT_EXT_CARD,
  DEFAULT_BUTTON_STYLE,
  createMetric,
  legacyMetrics,
  normalizeService
} from '../template/userBenefitsOptions';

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

// 全局选择器注入
const openImagePicker = inject('openImagePicker', null);
const openLinkPicker = inject('openLinkPicker', null);

/**
 * 补齐面板编辑所需字段；旧数据的 showCart/cartText 等分散字段迁移为有序 metrics（旧字段保留但不再读取），
 * services 缺失时写入默认入口，已有空数组表示商家主动删光，不再回填
 */
function ensureOptions() {
  const o = props.options;
  const textDefaults = {
    badgeText: '请登录',
    welcomeText: '欢迎来到商城',
    subtitle: '登录后查看专属权益',
    loginText: '登录',
    registerText: '注册',
    logoutText: '退出登录',
    loginUrl: '/login',
    registerUrl: '/signUp',
    ...DEFAULT_BUTTON_STYLE
  };
  Object.keys(textDefaults).forEach(key => {
    if (o[key] === undefined) o[key] = textDefaults[key];
  });
  if (!Array.isArray(o.metrics)) {
    o.metrics = legacyMetrics(o).map(item => ({ ...item, url: LEGACY_METRIC_URLS[item.url] || item.url }));
  }
  if (!Array.isArray(o.services)) {
    o.services = DEFAULT_SERVICES.map(normalizeService);
  }
  if (!o.extCard || typeof o.extCard !== 'object') {
    o.extCard = { ...DEFAULT_EXT_CARD };
  } else {
    Object.keys(DEFAULT_EXT_CARD).forEach(key => {
      if (o.extCard[key] === undefined) o.extCard[key] = DEFAULT_EXT_CARD[key];
    });
  }
}

ensureOptions();
// 面板实例被复用到另一个用户权益组件时重新补齐字段
watch(() => props.options, ensureOptions);

const missingMetricKeys = computed(() => METRIC_KEYS.filter(key => !props.options.metrics.some(item => item.key === key)));

/**
 * 指标默认名称
 * @param {string} key 指标类型
 * @returns {string} 名称
 */
function metricName(key) {
  return (METRIC_META[key] || {}).label || key;
}

/**
 * 指标默认跳转地址，用于输入框占位提示
 * @param {string} key 指标类型
 * @returns {string} 默认路由
 */
function metricDefaultUrl(key) {
  return (METRIC_META[key] || {}).url || '';
}

/**
 * 添加一个已删除的指标到列表末尾（每种指标最多一个）
 * @param {string} key 指标类型
 */
function addMetric(key) {
  if (props.options.metrics.some(item => item.key === key)) return;
  props.options.metrics.push(createMetric(key));
}

/** 添加一个空白服务入口 */
function addService() {
  props.options.services.push({ name: '入口', url: '', icon: 'Star' });
}

/**
 * 列表项上移/下移
 * @param {Array} list 目标列表
 * @param {number} index 当前下标
 * @param {number} step -1 上移，1 下移
 */
function moveItem(list, index, step) {
  const target = index + step;
  if (target < 0 || target >= list.length) return;
  const [item] = list.splice(index, 1);
  list.splice(target, 0, item);
}

/**
 * 选择图片写入目标对象字段，无全局图片选择器时退化为输入地址
 * @param {Object} target 目标对象
 * @param {string} key 字段名
 */
function pickImage(target, key) {
  if (openImagePicker) {
    openImagePicker((url) => {
      if (url) target[key] = url;
    });
    return;
  }
  ElMessageBox.prompt('请输入图片 URL 地址：', '选择图片', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    inputValue: target[key] || '',
    inputPattern: /^\S+$/,
    inputErrorMessage: '图片地址不能为空'
  })
    .then(({ value }) => {
      target[key] = value.trim();
    })
    .catch(() => {});
}

/**
 * 选择链接写入目标对象字段，无全局链接选择器时退化为输入地址
 * @param {Object} target 目标对象
 * @param {string} key 字段名
 * @param {string} title 弹窗标题
 */
function pickLink(target, key, title) {
  if (openLinkPicker) {
    openLinkPicker(({ url }) => {
      if (url) target[key] = url;
    });
    return;
  }
  ElMessageBox.prompt(`请输入${title}（如 /home 或外部网址）：`, `设置${title}`, {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    inputValue: target[key] || '',
    inputPattern: /^\S+$/,
    inputErrorMessage: '链接不能为空'
  })
    .then(({ value }) => {
      target[key] = value.trim();
    })
    .catch(() => {});
}
</script>

<style lang="scss" scoped>
.panel-user-benefits {
  padding: 8px 4px;

  .panel-section {
    margin-bottom: 20px;
    padding-bottom: 16px;
    border-bottom: 1px dashed #e2e8f0;

    .section-title {
      font-size: 13px;
      font-weight: 600;
      color: #0f172a;
      margin-bottom: 10px;
    }

    .form-item {
      display: flex;
      flex-direction: column;
      gap: 6px;

      .item-label {
        font-size: 12px;
        color: #475569;
        font-weight: 500;
      }
    }
  }

  .mt-6 {
    margin-top: 6px;
  }
  .mt-10 {
    margin-top: 10px;
  }
  .mr-4 {
    margin-right: 4px;
  }
  .flex-1 {
    flex: 1;
  }

  .avatar-upload-box {
    display: flex;
    align-items: center;
    gap: 12px;
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 6px;
    padding: 8px 10px;

    .avatar-preview-wrap {
      position: relative;
      width: 52px;
      height: 52px;
      border-radius: 50%;
      overflow: hidden;
      border: 2px solid #cbd5e1;
      cursor: pointer;
      flex-shrink: 0;

      .avatar-img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      .avatar-empty {
        width: 100%;
        height: 100%;
        background: #e2e8f0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        color: #64748b;
        font-size: 10px;
        gap: 2px;
      }

      .avatar-hover-tip {
        position: absolute;
        inset: 0;
        background: rgba(15, 23, 42, 0.65);
        color: #ffffff;
        font-size: 10px;
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        transition: opacity 0.2s;
      }

      &:hover .avatar-hover-tip {
        opacity: 1;
      }
    }

    .avatar-right-controls {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 4px;

      .avatar-input-row {
        display: flex;
        gap: 6px;
        align-items: center;

        .action-picker-btn {
          flex-shrink: 0;
        }
      }

      .sub-tip-text {
        font-size: 11px;
        color: #94a3b8;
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
        color: #409eff;

        &:hover {
          background: #409eff;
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
    padding: 3px 8px;
    margin-top: 4px;
    overflow: hidden;

    .tag-label {
      color: #3b82f6;
      font-weight: 500;
      flex-shrink: 0;
    }

    .tag-val {
      color: #1e40af;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      flex: 1;
    }

    .url-clear-icon {
      font-size: 12px;
      color: #94a3b8;
      cursor: pointer;
      flex-shrink: 0;

      &:hover {
        color: #ef4444;
      }
    }
  }

  .metric-config-card {
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 6px;
    padding: 10px;

    .metric-config-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 6px;

      .metric-title {
        font-size: 12px;
        font-weight: 600;
        color: #1e293b;
      }
    }

    .metric-inputs {
      .sub-field {
        display: flex;
        flex-direction: column;
        gap: 4px;

        .sub-label {
          font-size: 11px;
          color: #64748b;
        }
      }
    }
  }

  .services-list {
    display: flex;
    flex-direction: column;
    gap: 8px;

    .service-config-item {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 6px;
      padding: 8px 10px;

      .service-header-row {
        display: flex;
        align-items: center;
        gap: 6px;

        .service-idx {
          font-size: 12px;
          font-weight: 600;
          color: #64748b;
          width: 16px;
        }
      }
    }
  }

  .sub-tip-text {
    font-size: 11px;
    color: #94a3b8;
  }

  .section-title-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .style-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 12px;

    .style-cell {
      display: flex;
      flex-direction: column;
      gap: 4px;

      .sub-label {
        font-size: 11px;
        color: #64748b;
      }

      :deep(.el-input-number) {
        width: 90px;
      }
    }
  }

  .head-actions {
    display: flex;
    align-items: center;
    gap: 2px;
    margin-left: auto;

    .el-button {
      margin-left: 4px;
      padding: 0 2px;
    }
  }

  .add-row {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;

    .el-button {
      margin-left: 0;
    }
  }

  .full-btn {
    width: 100%;
  }

  .empty-tip {
    padding: 8px 10px;
    margin-bottom: 8px;
    border: 1px dashed #cbd5e1;
    border-radius: 6px;
    font-size: 12px;
    color: #94a3b8;
    text-align: center;
  }

  .avatar-preview-wrap.square {
    border-radius: 6px;
  }
}
</style>
