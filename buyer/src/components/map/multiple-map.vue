<template>
  <el-dialog
    v-model="enableMap"
    title="选择地区"
    width="680px"
    align-center
    class="region-picker-dialog"
  >
    <div v-if="aMapSwitch" class="mode-switch">
      <button
        type="button"
        class="mode-btn"
        :class="{ 'is-active': mapDefault === 'select' }"
        @click="changeMap('select')"
      >
        地区选择
      </button>
      <button
        type="button"
        class="mode-btn"
        :class="{ 'is-active': mapDefault === 'map' }"
        @click="changeMap('map')"
      >
        地图选点
      </button>
    </div>

    <div v-if="mapDefault === 'select'" class="region-selector">
      <!-- 级联面包屑页签 -->
      <div class="region-breadcrumbs" role="tablist" aria-label="地区层级">
        <button
          v-for="tab in breadcrumbTabs"
          :key="tab.levelIndex"
          type="button"
          role="tab"
          class="crumb-tab"
          :class="{
            'is-active': activeLevel === tab.levelIndex,
            'is-placeholder': tab.isPlaceholder,
          }"
          :aria-selected="activeLevel === tab.levelIndex"
          @click="switchLevel(tab.levelIndex)"
        >
          {{ tab.label }}
        </button>
      </div>

      <!-- 当前层级选项网格 -->
      <div class="region-grid-wrap">
        <div v-if="loadingLevel" class="region-state">加载中...</div>
        <div v-else-if="!currentOptions.length" class="region-state">暂无可选下级地区</div>
        <div v-else class="region-grid">
          <button
            v-for="item in currentOptions"
            :key="item.id"
            type="button"
            class="region-option"
            :class="{ 'is-selected': isOptionSelected(item) }"
            :aria-pressed="isOptionSelected(item)"
            :title="item.name"
            @click="selectOption(item)"
          >
            <span class="option-name">{{ item.name }}</span>
          </button>
        </div>
      </div>

      <div class="picker-footer">
        <div class="selected-preview" :title="selectedPathText">
          <template v-if="selectedPathText">
            <span class="preview-label">已选：</span>
            <span class="preview-value">{{ selectedPathText }}</span>
          </template>
          <span v-else class="preview-placeholder">请依次选择省 / 市 / 区 / 街道</span>
        </div>
        <div class="footer-actions">
          <el-button size="small" @click="close">取消</el-button>
          <el-button type="primary" size="small" :disabled="loadingLevel" @click="finished">
            确定
          </el-button>
        </div>
      </div>
    </div>

    <mapping v-if="mapDefault === 'map'" ref="map" @getAddress="getAddress" />
  </el-dialog>
</template>

<script setup>
import { computed, reactive, ref } from "vue";
import { Message } from "@/utils/message";
import { aMapSwitch } from "@/config/index";
import mapping from "@/components/map/index.vue";
import * as API_Setup from "@/api/common.js";

const LEVELS = [
  { key: "province", label: "省份" },
  { key: "city", label: "城市" },
  { key: "area", label: "区县" },
  { key: "street", label: "街道" },
];

const emit = defineEmits(["callback"]);

const enableMap = ref(false);
const mapDefault = ref("select");
const options = reactive({
  province: [],
  city: [],
  area: [],
  street: [],
});
const selected = ref([null, null, null, null]);
const activeLevel = ref(0);
const hasNextChildren = ref(true);
const loadingLevel = ref(false);
let requestSeq = 0;

/** 当前激活层级对应的选项列表 */
const currentOptions = computed(() => {
  const key = LEVELS[activeLevel.value]?.key;
  return key ? options[key] : [];
});

/** 已选层级的拼接展示文案 */
const selectedPathText = computed(() =>
  selected.value
    .filter(Boolean)
    .map((item) => item.name)
    .join(" / ")
);

/** 动态生成顶部可回退面包屑页签 */
const breadcrumbTabs = computed(() => {
  const tabs = [];
  let lastPicked = -1;
  for (let i = 0; i < LEVELS.length; i += 1) {
    if (selected.value[i]) {
      tabs.push({
        levelIndex: i,
        label: selected.value[i].name,
        isPlaceholder: false,
      });
      lastPicked = i;
    } else {
      break;
    }
  }

  const nextLevel = lastPicked + 1;
  if (nextLevel === 0) {
    tabs.push({ levelIndex: 0, label: "请选择省份", isPlaceholder: true });
  } else if (nextLevel < LEVELS.length && hasNextChildren.value) {
    tabs.push({
      levelIndex: nextLevel,
      label: `请选择${LEVELS[nextLevel].label}`,
      isPlaceholder: true,
    });
  }
  return tabs;
});

/**
 * 打开地区选择弹窗；传入已有地区 ID/名称时自动回显对应省/市/区/街道并定位到末级
 * @param {object} [initial] 已有地区回显信息，包含 ids（逗号分隔或数组）与 names（空格/逗号分隔或数组）
 */
function open(initial) {
  enableMap.value = true;
  resetSelection();
  const initialIds = normalizePathList(initial?.ids);
  const initialNames = normalizePathList(initial?.names);
  if (initialIds.length || initialNames.length) {
    hydrateSelection(initialIds, initialNames);
    return;
  }
  if (!options.province.length) {
    fetchChildren(0, 0);
  }
}

/**
 * 将逗号或空格分隔的地区路径标准化为非空字符串数组
 * @param {string|string[]} raw 原始路径
 * @returns {string[]} 清洗后的层级数组
 */
function normalizePathList(raw) {
  if (Array.isArray(raw)) {
    return raw.map((item) => String(item ?? "").trim()).filter(Boolean);
  }
  if (typeof raw === "string") {
    return raw
      .split(/[\s,/]+/)
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
}

/**
 * 按已有地区 ID/名称并行或逐级加载对应列表并回显选中项，方便直接修改末级或任意上级
 * @param {string[]} ids 各级地区 ID 数组
 * @param {string[]} names 各级地区名称数组（ID 缺失时兜底匹配）
 */
async function hydrateSelection(ids, names) {
  const seq = ++requestSeq;
  loadingLevel.value = true;
  try {
    if (!options.province.length) {
      const provRes = await API_Setup.getRegion(0);
      if (seq !== requestSeq) return;
      options.province = Array.isArray(provRes?.result) ? provRes.result : [];
    }

    let lastMatched = -1;
    for (let level = 0; level < LEVELS.length; level += 1) {
      const list = options[LEVELS[level].key];
      const targetId = ids[level];
      const targetName = names[level];
      if (!targetId && !targetName) break;

      const matched =
        (targetId && list.find((item) => String(item.id) === String(targetId))) ||
        (targetName && list.find((item) => item.name === targetName)) ||
        null;
      if (!matched) break;

      selected.value[level] = matched;
      lastMatched = level;

      if (level < LEVELS.length - 1) {
        const nextRes = await API_Setup.getRegion(matched.id);
        if (seq !== requestSeq) return;
        const nextList = Array.isArray(nextRes?.result) ? nextRes.result : [];
        options[LEVELS[level + 1].key] = nextList;
        if (!nextList.length) {
          hasNextChildren.value = false;
          break;
        }
      }
    }

    if (lastMatched === -1) {
      activeLevel.value = 0;
      hasNextChildren.value = true;
    } else if (lastMatched >= LEVELS.length - 1) {
      activeLevel.value = LEVELS.length - 1;
      hasNextChildren.value = false;
    } else {
      const nextList = options[LEVELS[lastMatched + 1].key];
      if (nextList.length > 0) {
        activeLevel.value = lastMatched + 1;
        hasNextChildren.value = true;
      } else {
        activeLevel.value = lastMatched;
        hasNextChildren.value = false;
      }
    }
  } catch {
    if (seq !== requestSeq) return;
  } finally {
    if (seq === requestSeq) {
      loadingLevel.value = false;
    }
  }
}

/**
 * 关闭地区选择弹窗
 */
function close() {
  enableMap.value = false;
}

defineExpose({ open });

/**
 * 重置已选层级与市/区/街道列表
 */
function resetSelection() {
  requestSeq += 1;
  selected.value = [null, null, null, null];
  options.city = [];
  options.area = [];
  options.street = [];
  activeLevel.value = 0;
  hasNextChildren.value = true;
  loadingLevel.value = false;
}

/**
 * 切换地区选择与地图选点模式
 * @param {string} val 模式标识 select | map
 */
function changeMap(val) {
  mapDefault.value = val;
}

/**
 * 点击面包屑页签切换到对应层级重新查看或选择
 * @param {number} levelIndex 目标层级索引 0..3
 */
function switchLevel(levelIndex) {
  activeLevel.value = levelIndex;
}

/**
 * 判断选项在当前层级是否处于已选中状态
 * @param {object} item 地区项
 * @returns {boolean} 是否选中
 */
function isOptionSelected(item) {
  const cur = selected.value[activeLevel.value];
  return Boolean(cur && String(cur.id) === String(item.id));
}

/**
 * 拉取指定父级地区下的子级列表，使用递增序号防止并发响应乱序覆盖
 * @param {string|number} parentId 父级地区 ID（0 表示拉取省份）
 * @param {number} targetLevel 目标写入层级索引 0..3
 */
function fetchChildren(parentId, targetLevel) {
  const seq = ++requestSeq;
  const levelKey = LEVELS[targetLevel]?.key;
  if (!levelKey) return;
  loadingLevel.value = true;
  API_Setup.getRegion(parentId)
    .then((res) => {
      if (seq !== requestSeq) return;
      const list = Array.isArray(res?.result) ? res.result : [];
      options[levelKey] = list;
      if (targetLevel === 0) {
        activeLevel.value = 0;
        hasNextChildren.value = true;
        return;
      }
      if (list.length > 0) {
        hasNextChildren.value = true;
        activeLevel.value = targetLevel;
      } else {
        // 部分行政区无更细下级时直接视为已选完整，无需阻断确认
        hasNextChildren.value = false;
      }
    })
    .catch(() => {
      if (seq !== requestSeq) return;
      options[levelKey] = [];
    })
    .finally(() => {
      if (seq === requestSeq) {
        loadingLevel.value = false;
      }
    });
}

/**
 * 选中当前层级中的某个地区项，清空下级旧选择并自动进入下一级
 * @param {object} item 地区项
 */
function selectOption(item) {
  const level = activeLevel.value;
  selected.value[level] = item;
  for (let i = level + 1; i < LEVELS.length; i += 1) {
    selected.value[i] = null;
    options[LEVELS[i].key] = [];
  }

  if (level >= LEVELS.length - 1) {
    hasNextChildren.value = false;
    return;
  }
  fetchChildren(item.id, level + 1);
}

/**
 * 接收高德地图选点组件回调并向上透传
 * @param {object} center 地图选点数据
 */
function getAddress(center) {
  emit("callback", {
    type: mapDefault.value,
    data: center,
  });
  enableMap.value = false;
}

/**
 * 校验是否已完成必选层级，通过后回传所选地区数组并关闭弹窗
 */
function finished() {
  if (!selected.value[0]) {
    Message.warning("请选择所在地区");
    return;
  }

  const picked = selected.value.filter(Boolean);
  const nextLevel = picked.length;
  if (
    nextLevel < LEVELS.length &&
    hasNextChildren.value &&
    options[LEVELS[nextLevel].key].length > 0
  ) {
    activeLevel.value = nextLevel;
    Message.warning(`请选择${LEVELS[nextLevel].label}`);
    return;
  }

  enableMap.value = false;
  emit("callback", {
    type: mapDefault.value,
    data: picked,
  });
}
</script>

<style lang="scss" scoped>
.mode-switch {
  display: inline-flex;
  gap: 6px;
  padding: 3px;
  margin-bottom: 14px;
  border-radius: 8px;
  background: #f3f4f6;
}

.mode-btn {
  padding: 6px 14px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: #5a606c;
  font-family: inherit;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: color 0.18s ease, background-color 0.18s ease;

  &.is-active {
    background: #fff;
    color: #14171f;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 1px;
  }
}

.region-breadcrumbs {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
  padding-bottom: 2px;
  border-bottom: 1px solid #eef0f3;
}

.crumb-tab {
  position: relative;
  border: none;
  background: transparent;
  padding: 8px 0 11px;
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  color: #14171f;
  cursor: pointer;
  transition: color 0.18s ease;

  &.is-placeholder {
    color: #8c929f;
    font-weight: 400;
  }

  &:hover {
    color: $theme_color;
  }

  &.is-active {
    color: $theme_color;
    font-weight: 600;

    &::after {
      content: "";
      position: absolute;
      left: 0;
      right: 0;
      bottom: -1px;
      height: 2px;
      border-radius: 1px;
      background: $theme_color;
    }
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
    border-radius: 3px;
  }
}

.region-grid-wrap {
  height: 312px;
  margin-top: 14px;
  padding-right: 4px;
  overflow-y: auto;
  scrollbar-width: thin;
  scrollbar-color: #d6dbe3 transparent;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-thumb {
    border-radius: 3px;
    background: #d6dbe3;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }
}

.region-state {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: #8c929f;
  font-size: 13px;
}

.region-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 6px 8px;
}

.region-option {
  display: flex;
  align-items: center;
  width: 100%;
  padding: 9px 10px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: #1f2430;
  font-family: inherit;
  font-size: 13px;
  line-height: 18px;
  text-align: left;
  cursor: pointer;
  transition: color 0.16s ease, background-color 0.16s ease;

  &:hover {
    background: #f5f6f8;
    color: #14171f;
  }

  &.is-selected {
    background: #fff1f3;
    color: $theme_color;
    font-weight: 600;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: -2px;
  }
}

.option-name {
  display: block;
  width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.picker-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: 16px;
  padding-top: 14px;
  border-top: 1px solid #eef0f3;
}

.selected-preview {
  flex: 1;
  min-width: 0;
  font-size: 13px;
  line-height: 20px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.preview-label {
  color: #8c929f;
}

.preview-value {
  color: #14171f;
  font-weight: 500;
}

.preview-placeholder {
  color: #8c929f;
}

.footer-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;

  .el-button {
    margin: 0;
  }
}

@media (max-width: 640px) {
  .region-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .picker-footer {
    flex-direction: column;
    align-items: stretch;
  }

  .footer-actions {
    justify-content: flex-end;
  }
}

@media (prefers-reduced-motion: reduce) {
  .mode-btn,
  .crumb-tab,
  .region-option {
    transition: none;
  }
}
</style>
