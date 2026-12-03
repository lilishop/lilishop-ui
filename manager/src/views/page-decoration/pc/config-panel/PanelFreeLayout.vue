<template>
  <div class="panel-free-layout">
    <!-- 1. 画布设置 -->
    <div class="panel-section">
      <div class="section-title">画布设置</div>
      <div class="form-item">
        <span class="item-label">画布高度</span>
        <el-input-number v-model="options.height" :min="20" :max="3000" :step="10" size="small" controls-position="right" />
      </div>
      <div class="form-tip">坐标与尺寸按 {{ designWidth }}px 设计宽度计算，展示时按实际宽度等比缩放</div>
      <div class="form-item">
        <span class="item-label">背景颜色</span>
        <el-color-picker v-model="options.background.color" show-alpha size="small" />
      </div>
      <div class="form-item column">
        <span class="item-label">背景图片</span>
        <div class="input-with-action">
          <el-input v-model="options.background.image" size="small" placeholder="背景图 URL" clearable />
          <el-button size="small" @click="pickImage((url) => (options.background.image = url))">
            <el-icon class="mr-4"><Picture /></el-icon>选择
          </el-button>
        </div>
      </div>
      <div class="form-item">
        <span class="item-label">填充方式</span>
        <el-radio-group v-model="options.background.fit" size="small">
          <el-radio-button label="cover">铺满裁切</el-radio-button>
          <el-radio-button label="contain">完整展示</el-radio-button>
        </el-radio-group>
      </div>
    </div>

    <!-- 2. 添加元素 -->
    <div class="panel-section">
      <div class="section-title">添加元素</div>
      <div class="btn-grid">
        <el-button v-for="t in elementTypes" :key="t.value" size="small" @click="handleAdd(t.value)">
          {{ t.label }}
        </el-button>
        <el-button size="small" type="danger" plain :disabled="!options.elements.length" @click="handleClear">清空</el-button>
      </div>
    </div>

    <!-- 3. 内置模板 -->
    <div class="panel-section">
      <div class="section-title">内置模板</div>
      <div class="btn-grid">
        <el-button v-for="tpl in templates" :key="tpl.key" size="small" @click="handleApplyTemplate(tpl)">
          {{ tpl.label }}
        </el-button>
      </div>
    </div>

    <!-- 4. 图层列表 -->
    <div class="panel-section">
      <div class="section-title">图层列表 ({{ options.elements.length }})</div>
      <div v-if="layerList.length" class="layer-list">
        <div
          v-for="el in layerList"
          :key="el.id"
          class="layer-item"
          :class="{ active: el.id === selectedId }"
          @click="select(el.id)"
        >
          <span class="layer-type">{{ typeLabel(el.type) }}</span>
          <span class="layer-name">{{ el.name || typeLabel(el.type) }}</span>
          <span class="layer-z">z{{ el.zIndex }}</span>
        </div>
      </div>
      <div v-else class="empty-tip">暂无元素，请添加元素或应用内置模板</div>
    </div>

    <!-- 5. 元素属性 -->
    <div v-if="current" class="panel-section">
      <div class="section-title flex-between">
        <span>元素属性</span>
        <div class="layer-actions">
          <el-button link size="small" title="复制" @click="handleDuplicate"><el-icon><CopyDocument /></el-icon></el-button>
          <el-button link size="small" title="置顶" @click="handleBringFront"><el-icon><Top /></el-icon></el-button>
          <el-button link size="small" title="置底" @click="handleSendBack"><el-icon><Bottom /></el-icon></el-button>
          <el-button link size="small" type="danger" title="删除" @click="handleDelete"><el-icon><Delete /></el-icon></el-button>
        </div>
      </div>

      <div class="form-item">
        <span class="item-label">名称</span>
        <el-input v-model="current.name" size="small" class="w-160" />
      </div>
      <div class="form-item">
        <span class="item-label">类型</span>
        <el-select :model-value="current.type" size="small" class="w-160" @change="(v) => switchElementType(current, v)">
          <el-option v-for="t in elementTypes" :key="t.value" :label="t.label" :value="t.value" />
        </el-select>
      </div>

      <!-- 内容 -->
      <template v-if="current.type === 'image'">
        <div class="form-item column">
          <span class="item-label">图片地址</span>
          <div class="input-with-action">
            <el-input v-model="current.src" size="small" placeholder="图片 URL" clearable />
            <el-button size="small" @click="pickImage((url) => (current.src = url))">
              <el-icon class="mr-4"><Picture /></el-icon>选择
            </el-button>
          </div>
        </div>
        <div class="form-item">
          <span class="item-label">图片填充</span>
          <el-radio-group v-model="current.fit" size="small">
            <el-radio-button label="cover">铺满裁切</el-radio-button>
            <el-radio-button label="contain">完整展示</el-radio-button>
          </el-radio-group>
        </div>
      </template>
      <div v-if="isTextType" class="form-item column">
        <span class="item-label">{{ contentLabel }}</span>
        <el-input
          v-model="current.content"
          size="small"
          :type="current.type === 'text' ? 'textarea' : 'text'"
          :autosize="{ minRows: 1, maxRows: 4 }"
          :placeholder="current.type === 'icon' ? '输入 emoji 或字符，如 🔥 ★ ✦' : ''"
        />
        <div v-if="current.type === 'icon'" class="icon-presets">
          <span v-for="ic in iconPresets" :key="ic" class="icon-preset" @click="current.content = ic">{{ ic }}</span>
        </div>
      </div>

      <!-- 文字样式 -->
      <template v-if="isTextType">
        <div class="form-item">
          <span class="item-label">字号</span>
          <el-input-number v-model="current.fontSize" :min="8" :max="200" size="small" controls-position="right" />
        </div>
        <div class="form-item">
          <span class="item-label">文字颜色</span>
          <el-color-picker v-model="current.color" show-alpha size="small" />
        </div>
        <div class="form-item">
          <span class="item-label">对齐</span>
          <el-radio-group v-model="current.align" size="small">
            <el-radio-button label="left">左</el-radio-button>
            <el-radio-button label="center">中</el-radio-button>
            <el-radio-button label="right">右</el-radio-button>
          </el-radio-group>
        </div>
        <div class="form-item">
          <span class="item-label">字重</span>
          <el-radio-group v-model="current.fontWeight" size="small">
            <el-radio-button :label="400">常规</el-radio-button>
            <el-radio-button :label="500">中粗</el-radio-button>
            <el-radio-button :label="700">加粗</el-radio-button>
          </el-radio-group>
        </div>
        <div class="form-item">
          <span class="item-label">行高</span>
          <el-input-number v-model="current.lineHeight" :min="0.8" :max="4" :step="0.1" :precision="1" size="small" controls-position="right" />
        </div>
      </template>

      <!-- 横线 -->
      <template v-if="current.type === 'line'">
        <div class="form-item">
          <span class="item-label">线条颜色</span>
          <el-color-picker v-model="current.color" show-alpha size="small" />
        </div>
        <div class="form-item">
          <span class="item-label">线宽</span>
          <el-input-number v-model="current.lineWidth" :min="1" :max="40" size="small" controls-position="right" />
        </div>
        <div class="form-item">
          <span class="item-label">线型</span>
          <el-radio-group v-model="current.lineStyle" size="small">
            <el-radio-button label="solid">实线</el-radio-button>
            <el-radio-button label="dashed">虚线</el-radio-button>
            <el-radio-button label="dotted">点线</el-radio-button>
          </el-radio-group>
        </div>
      </template>

      <!-- 形状边框 -->
      <template v-if="current.type === 'shape'">
        <div class="form-item">
          <span class="item-label">边框宽度</span>
          <el-input-number v-model="current.borderWidth" :min="0" :max="40" size="small" controls-position="right" />
        </div>
        <div class="form-item">
          <span class="item-label">边框颜色</span>
          <el-color-picker v-model="current.borderColor" show-alpha size="small" />
        </div>
      </template>

      <!-- 通用外观 -->
      <div v-if="current.type !== 'line'" class="form-item">
        <span class="item-label">背景色</span>
        <el-color-picker v-model="current.bgColor" show-alpha size="small" />
      </div>
      <div class="form-item">
        <span class="item-label">圆角</span>
        <el-input-number v-model="current.radius" :min="0" :max="1000" size="small" controls-position="right" />
      </div>
      <div class="form-item">
        <span class="item-label">透明度</span>
        <el-slider v-model="current.opacity" :min="0" :max="1" :step="0.05" class="w-160" />
      </div>
      <div class="form-item">
        <span class="item-label">旋转 (度)</span>
        <el-input-number v-model="current.rotate" :min="-360" :max="360" size="small" controls-position="right" />
      </div>
      <div class="form-item">
        <span class="item-label">阴影</span>
        <el-select v-model="current.shadow" size="small" class="w-160">
          <el-option v-for="s in shadowOptions" :key="s.value" :label="s.label" :value="s.value" />
        </el-select>
      </div>

      <!-- 链接 -->
      <div class="form-item column">
        <span class="item-label">跳转链接</span>
        <div class="input-with-action">
          <el-input v-model="current.link" size="small" placeholder="不填则不可点击" clearable>
            <template #prefix><el-icon><Link /></el-icon></template>
          </el-input>
          <el-button size="small" type="primary" plain @click="handleSelectLink">选择</el-button>
        </div>
      </div>

      <!-- 位置与尺寸 -->
      <div class="geometry-grid">
        <div class="geo-item">
          <span>X</span>
          <el-input-number v-model="current.x" :step="1" size="small" controls-position="right" />
        </div>
        <div class="geo-item">
          <span>Y</span>
          <el-input-number v-model="current.y" :step="1" size="small" controls-position="right" />
        </div>
        <div class="geo-item">
          <span>宽</span>
          <el-input-number v-model="current.w" :min="1" :step="1" size="small" controls-position="right" />
        </div>
        <div class="geo-item">
          <span>高</span>
          <el-input-number v-model="current.h" :min="1" :step="1" size="small" controls-position="right" />
        </div>
      </div>
    </div>
    <div v-else-if="options.elements.length" class="empty-tip">在画布或图层列表中点击元素以编辑属性</div>
  </div>
</template>

<script setup>
/**
 * 自由布局配置面板：画布设置、添加元素、内置模板、图层列表与元素属性编辑。
 * 选中元素通过 free-layout/selection.js 与画布预览共享，不写入 options。
 */
import { computed, inject, watch } from 'vue';
import { ElMessageBox } from 'element-plus';
import { Picture, Link, CopyDocument, Top, Bottom, Delete } from '@element-plus/icons-vue';
import { getSelectedElementId, setSelectedElementId } from '../free-layout/selection.js';
import {
  createFreeLayoutElement,
  ensureFreeLayoutOptions,
  switchElementType,
  getElementTypeLabel,
  maxZIndex,
  minZIndex,
  clampElementToCanvas,
  cloneFreeLayoutElement
} from '../free-layout/elements.js';
import { FREE_LAYOUT_TEMPLATES } from '../free-layout/templates.js';
import {
  FREE_LAYOUT_ELEMENT_TYPES,
  FREE_LAYOUT_DESIGN_WIDTH,
  FREE_LAYOUT_TEXT_TYPES
} from '../../../../../../shared/free-layout/free-layout-core.js';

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

/** 全局图片选择器（pc/index.vue 提供） */
const openImagePicker = inject('openImagePicker', null);
/** 全局链接选择器（pc/index.vue 提供） */
const openLinkPicker = inject('openLinkPicker', null);

// 旧数据（缺 background/elements、元素使用 left/top/text 字段）就地迁移为新结构；新结构不产生修改。
// 面板实例可能在两个自由布局组件间复用，因此监听 options 切换后重新补齐
watch(() => props.options, (opts) => ensureFreeLayoutOptions(opts), { immediate: true });

const elementTypes = FREE_LAYOUT_ELEMENT_TYPES;
const templates = FREE_LAYOUT_TEMPLATES;
const shadowOptions = [
  { value: 'none', label: '无' },
  { value: 'soft', label: '柔和' },
  { value: 'card', label: '卡片' },
  { value: 'strong', label: '强调' }
];
const iconPresets = ['🔥', '⭐', '★', '✦', '❤', '🎁', '⚡', '👑', '✔', '➜', '›', '🛒'];

const designWidth = computed(() => props.options.designWidth || FREE_LAYOUT_DESIGN_WIDTH);
const selectedId = computed(() => getSelectedElementId(props.component?.id));
const current = computed(() => props.options.elements.find(el => el.id === selectedId.value) || null);
const isTextType = computed(() => !!current.value && FREE_LAYOUT_TEXT_TYPES.includes(current.value.type));
const contentLabel = computed(() => ({ text: '文字内容', button: '按钮文字', icon: '图标字符' }[current.value?.type] || '内容'));
const layerList = computed(() => [...props.options.elements].sort((a, b) => (b.zIndex || 0) - (a.zIndex || 0)));

/**
 * 获取元素类型中文名
 * @param {string} type 元素类型
 * @returns {string} 中文名
 */
function typeLabel(type) {
  return getElementTypeLabel(type);
}

/**
 * 选中元素（同步到画布预览）
 * @param {string} id 元素 id，空串取消选中
 */
function select(id) {
  setSelectedElementId(props.component?.id, id);
}

/**
 * 打开图片选择器，无全局选择器时退化为输入框
 * @param {(url: string) => void} callback 选中图片后的回调
 */
function pickImage(callback) {
  if (openImagePicker) {
    openImagePicker((url) => {
      if (url) callback(url);
    });
    return;
  }
  ElMessageBox.prompt('请输入图片 URL 地址：', '选择图片', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    inputPattern: /^\S+$/,
    inputErrorMessage: '图片地址不能为空'
  })
    .then(({ value }) => callback(value.trim()))
    .catch(() => {});
}

/**
 * 为当前元素选择跳转链接，无全局选择器时退化为输入框
 */
function handleSelectLink() {
  const el = current.value;
  if (!el) return;
  if (openLinkPicker) {
    openLinkPicker(({ url }) => {
      if (url) el.link = url;
    });
    return;
  }
  ElMessageBox.prompt('请输入跳转链接（如 /goodsList 或完整网址）：', '设置跳转链接', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    inputValue: el.link || '',
    inputPattern: /^\S+$/,
    inputErrorMessage: '链接不能为空'
  })
    .then(({ value }) => { el.link = value.trim(); })
    .catch(() => {});
}

/**
 * 添加指定类型元素：放在画布居中位置并按已有元素数量错位，层级置顶，并约束在画布内
 * @param {string} type 元素类型
 */
function handleAdd(type) {
  const list = props.options.elements;
  const el = createFreeLayoutElement(type, { zIndex: maxZIndex(list) + 1 });
  const offset = (list.length % 6) * 16;
  el.x = Math.round((designWidth.value - el.w) / 2) + offset;
  el.y = Math.round(((props.options.height || 160) - el.h) / 2) + offset;
  clampElementToCanvas(el, designWidth.value, props.options.height || 160);
  list.push(el);
  select(el.id);
}

/**
 * 清空全部元素（需确认）
 */
function handleClear() {
  ElMessageBox.confirm('确定清空画布中的全部元素吗？', '清空元素', { type: 'warning' })
    .then(() => {
      props.options.elements.splice(0, props.options.elements.length);
      select('');
    })
    .catch(() => {});
}

/**
 * 应用内置模板：替换画布高度、背景与全部元素；已有元素时先确认
 * @param {{label: string, create: Function}} tpl 模板定义
 */
function handleApplyTemplate(tpl) {
  const apply = () => {
    const data = tpl.create();
    props.options.height = data.height;
    props.options.designWidth = FREE_LAYOUT_DESIGN_WIDTH;
    props.options.background = { ...data.background };
    props.options.elements.splice(0, props.options.elements.length, ...data.elements);
    select('');
  };
  if (!props.options.elements.length) {
    apply();
    return;
  }
  ElMessageBox.confirm(`应用「${tpl.label}」模板将替换当前全部元素和画布设置，是否继续？`, '应用模板', { type: 'warning' })
    .then(apply)
    .catch(() => {});
}

/**
 * 复制当前元素：向右下偏移 16px 并置于最上层
 */
function handleDuplicate() {
  if (!current.value) return;
  const copy = cloneFreeLayoutElement(current.value);
  copy.x += 16;
  copy.y += 16;
  copy.zIndex = maxZIndex(props.options.elements) + 1;
  copy.name = `${current.value.name || typeLabel(copy.type)} 副本`;
  clampElementToCanvas(copy, designWidth.value, props.options.height || 160);
  props.options.elements.push(copy);
  select(copy.id);
}

/**
 * 当前元素置顶
 */
function handleBringFront() {
  if (current.value) current.value.zIndex = maxZIndex(props.options.elements) + 1;
}

/**
 * 当前元素置底：层级设为最小值减一，最低不低于 0，必要时整体上移其他元素
 */
function handleSendBack() {
  const el = current.value;
  if (!el) return;
  const others = props.options.elements.filter(item => item !== el);
  if (!others.length) return;
  const min = minZIndex(others);
  if (min > 1) {
    el.zIndex = min - 1;
    return;
  }
  others.forEach((item) => { item.zIndex = (Number(item.zIndex) || 0) + 1; });
  el.zIndex = minZIndex(others) - 1;
}

/**
 * 删除当前元素
 */
function handleDelete() {
  const idx = props.options.elements.findIndex(el => el.id === selectedId.value);
  if (idx < 0) return;
  props.options.elements.splice(idx, 1);
  select('');
}
</script>

<style lang="scss" scoped>
.panel-free-layout {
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
  }

  .form-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 10px;

    &.column {
      flex-direction: column;
      align-items: stretch;
      gap: 4px;
    }

    .item-label {
      font-size: 12px;
      color: #475569;
      flex-shrink: 0;
    }
  }

  .form-tip {
    margin: -4px 0 10px;
    font-size: 11px;
    color: #94a3b8;
  }

  .input-with-action {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .btn-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 6px;

    :deep(.el-button) {
      margin: 0;
      padding: 0 4px;
    }
  }

  .layer-list {
    display: flex;
    flex-direction: column;
    gap: 4px;
    max-height: 240px;
    overflow-y: auto;

    .layer-item {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 6px 8px;
      border: 1px solid #e2e8f0;
      border-radius: 6px;
      background: #f8fafc;
      cursor: pointer;
      font-size: 12px;

      &:hover {
        border-color: #93c5fd;
      }

      &.active {
        border-color: #3b82f6;
        background: #eff6ff;
      }

      .layer-type {
        flex-shrink: 0;
        padding: 0 6px;
        border-radius: 4px;
        background: #e2e8f0;
        color: #475569;
        font-size: 11px;
      }

      .layer-name {
        flex: 1;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
        color: #0f172a;
      }

      .layer-z {
        color: #94a3b8;
        font-size: 11px;
      }
    }
  }

  .layer-actions {
    display: flex;
    gap: 2px;
  }

  .icon-presets {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;

    .icon-preset {
      width: 26px;
      height: 26px;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 1px solid #e2e8f0;
      border-radius: 4px;
      cursor: pointer;
      font-size: 14px;

      &:hover {
        border-color: #3b82f6;
      }
    }
  }

  .geometry-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;

    .geo-item {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 12px;
      color: #475569;

      :deep(.el-input-number) {
        flex: 1;
        width: auto;
      }
    }
  }

  .w-160 {
    width: 160px;
  }

  .empty-tip {
    text-align: center;
    padding: 16px;
    color: #94a3b8;
    font-size: 12px;
    border: 1px dashed #cbd5e1;
    border-radius: 6px;
    background: #f8fafc;
  }

  .mr-4 {
    margin-right: 4px;
  }
}
</style>
