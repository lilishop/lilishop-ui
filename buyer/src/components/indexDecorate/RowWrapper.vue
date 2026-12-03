<template>

  <div class="row-wrapper" :style="rowWrapperStyle">

    <div class="row-inner-flex" :style="rowInnerFlexStyle">

      <div

        v-for="comp in row.components"

        :key="comp.id"

        class="component-cell"

        :style="getComponentCellStyle(comp.componentStyle, row.rowStyle, row.components ? row.components.length : 1, comp.type)"

      >

        <component

          :is="resolveComponent(comp.type)"

          v-if="resolveComponent(comp.type)"
          :component="comp"

          :options="comp.options || {}"

          :component-style="comp.componentStyle || {}"

          :row-style="row.rowStyle || {}"

        />

        <div v-else class="unknown-component-placeholder">

          未知组件: {{ comp.type }}

        </div>

      </div>

    </div>

  </div>

</template>



<script setup>

import { computed } from 'vue';

import { resolveComponent } from './registry.js';



const props = defineProps({

  row: {

    type: Object,

    required: true

  }

});



/**
 * 行高自适应组件（与管理端 config.js AUTO_HEIGHT_COMPONENT_TYPES 保持一致）：行高只作最小高度，内容超出时随内容撑开。
 * 轮播图、商品分类、用户权益按固定行高铺满，不在此列表。
 */
const AUTO_HEIGHT_COMPONENT_TYPES = [
  'topBar', 'searchHeader', 'footerNav', 'topNav', 'categoryNav', 'channelGrid',
  'brandWall', 'hotZone', 'freeLayout', 'promoGroup', 'video',
  'goodsList', 'gridFloor', 'goodsGrid', 'goodsCard', 'bannerFloor', 'goodsBar', 'channelFloor', 'recommendFeed',
  'couponList', 'titleBar', 'articleContent', 'noticeBar'
];

const hasAutoComp = computed(() => {
  return Array.isArray(props.row.components) && props.row.components.some(c => AUTO_HEIGHT_COMPONENT_TYPES.includes(c?.type));
});

const rowWrapperStyle = computed(() => {
  const s = props.row.rowStyle || {};
  const style = {};

  // 宽度 (width)
  if (s.width !== undefined && s.width !== '') {
    const w = String(s.width).trim();
    if (w && w !== '100%') {
      const num = parseInt(w, 10);
      if (!isNaN(num) && num >= 1920 && !w.endsWith('%')) {
        style.width = '100%';
      } else {
        style.width = /^\d+$/.test(w) ? `${w}px` : w;
        style.maxWidth = '100%';
        // 版心行（宽度 < 1920）最小宽度 1280px（不超过自身宽度），与魔方建站一致，避免窄视口下主体内容被过度压缩
        if (/^\d+$/.test(w)) style.minWidth = `min(100%, ${Math.min(num, 1280)}px)`;
      }
    } else {
      style.width = '100%';
    }
  } else {
    style.width = '100%';
  }

  // 高度 (height)
  if (s.height !== undefined && s.height !== '') {
    const h = String(s.height).trim();
    if (h && Number(h) > 0) {
      const hVal = /^\d+$/.test(h) ? `${h}px` : h;
      if (hasAutoComp.value) {
        style.minHeight = hVal;
      } else {
        style.height = hVal;
        style.minHeight = hVal;
      }
    }
  }

  // 外边距 (margin)
  const isNarrow = style.width !== '100%';
  if (Array.isArray(s.margin)) {
    style.marginTop = `${s.margin[0] || 0}px`;
    style.marginRight = s.margin[1] ? `${s.margin[1]}px` : (isNarrow ? 'auto' : '0px');
    style.marginBottom = `${s.margin[2] || 0}px`;
    style.marginLeft = s.margin[3] ? `${s.margin[3]}px` : (isNarrow ? 'auto' : '0px');
  } else if (isNarrow) {
    style.marginLeft = 'auto';
    style.marginRight = 'auto';
  }

  // 内边距 (padding)
  if (Array.isArray(s.padding)) {
    style.paddingTop = `${s.padding[0] || 0}px`;
    style.paddingRight = `${s.padding[1] || 0}px`;
    style.paddingBottom = `${s.padding[2] || 0}px`;
    style.paddingLeft = `${s.padding[3] || 0}px`;
  }

  // 圆角 (radius)
  if (Array.isArray(s.radius)) {
    style.borderTopLeftRadius = `${s.radius[0] || 0}px`;
    style.borderTopRightRadius = `${s.radius[1] || 0}px`;
    style.borderBottomRightRadius = `${s.radius[2] || 0}px`;
    style.borderBottomLeftRadius = `${s.radius[3] || 0}px`;
  }

  // 行背景色与背景图（支持透明）
  if (s.backgroundColor && s.backgroundColor !== 'transparent') {
    style.backgroundColor = s.backgroundColor;
  }
  if (s.backgroundImage) {
    style.backgroundImage = `url(${s.backgroundImage})`;
    style.backgroundSize = 'cover';
    style.backgroundRepeat = 'no-repeat';
    style.backgroundPosition = 'center';
  }

  return style;
});



/**
 * 行内栅格列数：行按 6 列 CSS Grid 排版（与魔方建站一致），组件按 widthRatio 占用列数。
 * 100%→6、66.67%→4、50%→3、33.33%→2、16.67%→1；auto/未设置时按同行组件数均分。
 * 保存的数据仍是 widthRatio 百分比，旧页面无需迁移。
 * @param {string} widthRatio 组件宽度占比，如 '50%'、'auto'
 * @param {number} totalComps 同行组件数量
 * @returns {number} 占用列数 1~6
 */
function getGridSpan(widthRatio, totalComps = 1) {
  const pct = parseFloat(widthRatio);
  if (!widthRatio || widthRatio === 'auto' || Number.isNaN(pct)) {
    return Math.max(1, Math.floor(6 / Math.max(1, totalComps)));
  }
  return Math.min(6, Math.max(1, Math.round((pct / 100) * 6)));
}

// 行内组件容器：6 列 CSS Grid，行内间距作为行/列间距（与装修编辑器画布一致）
const rowInnerFlexStyle = computed(() => {

  const s = props.row.rowStyle || {};

  const gap = `${Number(s.gap) || 0}px`;

  const styleObj = {

    display: 'grid',

    gridTemplateColumns: 'repeat(6, minmax(0, 1fr))',

    alignItems: s.alignItems || 'stretch',

    width: '100%',

    height: '100%',

    columnGap: gap,

    rowGap: gap

  };

  if (s.height !== undefined && s.height !== '') {
    const h = String(s.height).trim();
    if (h && Number(h) > 0) {
      const hVal = /^\d+$/.test(h) ? `${h}px` : h;
      if (hasAutoComp.value) {
        styleObj.minHeight = hVal;
      } else {
        styleObj.height = hVal;
        styleObj.minHeight = hVal;
      }
    }
  }

  return styleObj;

});



function getComponentCellStyle(style, rowStyle = {}, totalComps = 1, compType = '') {
  const isAutoHeightComp = compType && AUTO_HEIGHT_COMPONENT_TYPES.includes(compType);

  if (!style) return { gridColumn: `span ${getGridSpan('', totalComps)}`, minWidth: '0' };

  const s = {};

  if (rowStyle?.height !== undefined && rowStyle?.height !== '') {
    const rh = String(rowStyle.height).trim();
    if (rh && Number(rh) > 0) {
      const rhVal = /^\d+$/.test(rh) ? `${rh}px` : rh;
      if (isAutoHeightComp) {
        s.minHeight = rhVal;
      } else {
        s.height = rhVal;
        s.minHeight = rhVal;
      }
    }
  }
  // 6 列栅格占位，列间距由行容器 column-gap 处理
  s.gridColumn = `span ${getGridSpan(style.widthRatio, totalComps)}`;

  s.minWidth = '0';



  if (Array.isArray(style.padding)) {

    s.paddingTop = `${style.padding[0] || 0}px`;

    s.paddingRight = `${style.padding[1] || 0}px`;

    s.paddingBottom = `${style.padding[2] || 0}px`;

    s.paddingLeft = `${style.padding[3] || 0}px`;

  }



  if (Array.isArray(style.radius)) {

    s.borderTopLeftRadius = `${style.radius[0] || 0}px`;

    s.borderTopRightRadius = `${style.radius[1] || 0}px`;

    s.borderBottomRightRadius = `${style.radius[2] || 0}px`;

    s.borderBottomLeftRadius = `${style.radius[3] || 0}px`;

  }



  if (Array.isArray(style.margin)) {

    s.marginTop = `${style.margin[0] || 0}px`;

    s.marginRight = `${style.margin[1] || 0}px`;

    s.marginBottom = `${style.margin[2] || 0}px`;

    s.marginLeft = `${style.margin[3] || 0}px`;

  }



  if (style.backgroundColor && style.backgroundColor !== 'transparent') {
    s.backgroundColor = style.backgroundColor;
  }



  if (style.backgroundImage) {

    s.backgroundImage = `url(${style.backgroundImage})`;

    s.backgroundSize = 'cover';

    s.backgroundRepeat = 'no-repeat';

    s.backgroundPosition = 'center';

  }



  return s;

}

</script>



<style lang="scss" scoped>

.row-wrapper {

  box-sizing: border-box;

  display: flex;

  flex-direction: column;



  .row-inner-flex {

    box-sizing: border-box;

    flex: 1;

    height: 100%;

    min-height: 0;



    .component-cell {

      box-sizing: border-box;

      min-width: 0;

      display: flex;

      flex-direction: column;

      height: 100%;

      > * {
        flex: 1;
        height: 100%;
        width: 100%;
        box-sizing: border-box;
      }

    }

  }

}



.unknown-component-placeholder {

  padding: 20px;

  background: #fef2f2;

  border: 1px dashed #f87171;

  color: #dc2626;

  text-align: center;

  font-size: 13px;

  border-radius: 6px;

}

</style>

