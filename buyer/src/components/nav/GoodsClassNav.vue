<template>
  <div class="item-class-show" ref="rootEl">
    <nav class="head-bar" aria-label="分类筛选导航">
      <!-- 有商品分类展示商品分类 -->
      <template v-if="$route.query.categoryId">
        <button type="button" class="head-cate-btn" @click="cateClick(tabBar, 1)">{{ tabBar.name }}</button>
        <template v-if="tabBar.first && tabBar.first.name">
          <el-icon aria-hidden="true"><ArrowRight /></el-icon>
          <div class="bar">
            <button type="button" class="bar-trigger" aria-haspopup="menu">
              {{ tabBar.first.name }} <el-icon aria-hidden="true"><ArrowDown /></el-icon>
            </button>
            <ul role="menu">
              <li v-for="item in tabBar.children" :key="item.id" role="none">
                <button type="button" role="menuitem" class="bar-option-btn" @click="cateClick(item, 2)">
                  {{ item.name }}
                </button>
              </li>
            </ul>
          </div>
        </template>
        <template v-if="tabBar.second && tabBar.second.name">
          <el-icon aria-hidden="true"><ArrowRight /></el-icon>
          <div class="bar">
            <button type="button" class="bar-trigger" aria-haspopup="menu">
              {{ tabBar.second.name }} <el-icon aria-hidden="true"><ArrowDown /></el-icon>
            </button>
            <ul role="menu">
              <li v-for="item in tabBar.first.children" :key="item.id" role="none">
                <button type="button" role="menuitem" class="bar-option-btn" @click="cateClick(item, 3)">
                  {{ item.name }}
                </button>
              </li>
            </ul>
          </div>
        </template>
      </template>
      <!-- 无商品分类，展示搜索结果 -->
      <template v-else>
        <div class="result-label">全部结果</div>
        <template v-if="params.keyword">
          <el-icon aria-hidden="true"><ArrowRight /></el-icon>
          <div class="result-keyword">“{{ params.keyword }}”</div>
        </template>
      </template>
      <!-- 所选分类 -->
      <button
        type="button"
        class="selected-item"
        @click="cancelSelected(item, index)"
        v-for="(item, index) in selectedItem"
        :key="index"
        :title="item.name"
        :aria-label="'移除筛选 ' + item.type + '：' + item.name"
      >
        <span>{{ item.type }}：</span><span>{{ item.name }}</span><el-icon aria-hidden="true"><Close /></el-icon>
      </button>
    </nav>

    <!-- 筛选主体 -->
    <div class="content">
      <!-- 品牌， 有图片，独立出来 -->
      <div class="brand" v-show="tagsContent[0].show && tagsContent[0].values.length">
        <div>
          {{ tagsContent[0].key }}：
        </div>
        <div>
          <ul :class="{ 'show-more': tagsContent[0].more }">
            <li :class="{ 'is-active': !isGroupSelected(0) }">
              <button type="button" class="filter-option-btn" :aria-pressed="!isGroupSelected(0)" @click="selectAll(0)">全部</button>
            </li>
            <li
              v-for="(item, index) in tagsContent[0].values"
              :key="index"
            >
              <button type="button" class="filter-option-btn" @click="selectBrand(item.name, 0)">{{ item.name }}</button>
            </li>
          </ul>

          <div class="btn" v-show="rowOverflow[0]">
            <button type="button" class="more-toggle-btn" :aria-expanded="!!tagsContent[0].more" @click="moreBrand(0)"
              >{{ tagsContent[0].more ? "收起" : "更多"
              }}<el-icon aria-hidden="true"><ArrowUp v-if="tagsContent[0].more" /><ArrowDown v-else /></el-icon></button>
          </div>
        </div>
      </div>

      <!-- 其他筛选项 -->
      <template v-for="(tag, tagIndex) in tagsContent">
        <div class="other" v-if="tag.show && tagIndex !== 0" v-show="tagIndex < showTagCount" :key="tagIndex">
          <div>
            {{ tag.key }}：
          </div>
          <div>
            <ul
              :class="{ 'show-more': tag.more }"
              :data-index="tagIndex"
              class="list"
            >
              <li
                class="item"
                :class="{ 'is-active': !isGroupSelected(tagIndex) }"
              >
                <button type="button" class="filter-option-btn" :aria-pressed="!isGroupSelected(tagIndex)" @click="selectAll(tagIndex)">全部</button>
              </li>
              <li
                class="item"
                v-for="(item, index) in tag.values"
                :key="index"
              >
                <button type="button" class="filter-option-btn" @click="selectBrand(item, tagIndex)">{{ item }}</button>
              </li>
            </ul>

            <div class="btn" v-show="rowOverflow[tagIndex]">
              <button type="button" class="more-toggle-btn" :aria-expanded="!!tag.more" @click="moreBrand(tagIndex)"
                >{{ tag.more ? "收起" : "更多"
                }}<el-icon aria-hidden="true"><ArrowUp v-if="tag.more" /><ArrowDown v-else /></el-icon></button>
            </div>
          </div>
        </div>
      </template>
      <div v-if="tagsContent.length>4" class="more-options-wrap">
        <button type="button" class="more-options" :aria-expanded="showTagCount !== 5" @click="moreOptions">
          {{showTagCount===5?'更多筛选项':'收起筛选项'}}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { ArrowDown, ArrowRight, ArrowUp, Close } from '@element-plus/icons-vue';
import * as APIGoods from '@/api/goods';
import { useAppStore } from '@/stores/app';

defineOptions({ name: 'GoodsClassNav' });

const emit = defineEmits(['getParams']);

const route = useRoute();
const router = useRouter();
const appStore = useAppStore();

const tabBar = ref({
  name: '',
  children: [],
  first: null,
  second: null
});
const showTagCount = ref(5); // 展示的搜索项数量
const tagsContent = ref([
  // 标签
  {
    key: '品牌',
    more: false,
    show: true,
    values: []
  }
]);
const selectedItem = ref([]); // 已选分类集合 顶部展示
const brandIds = ref([]); // 品牌id合集
const params = reactive({}); // 请求参数
const rowOverflow = ref({}); // 一行排不下时才显示更多
const rootEl = ref(null); // 根元素，用于测量行溢出
let navRetryTimer = null;
let navRetryCount = 0;
let filterReqSeq = 0;
let suppressSelectedWatch = false;

const cateList = computed(() => appStore.category || []); // 商品分类

/**
 * 同步路由 query 到筛选参数，清空已不存在的旧参数并重置已选筛选项
 * @param {Object} query 路由查询参数
 * @param {boolean} resetSelected 是否重置已选品牌/属性标签
 */
function syncParamsFromQuery (query, resetSelected = false) {
  Object.keys(params).forEach((key) => {
    delete params[key];
  });
  Object.assign(params, query || {});
  if (query && query.categoryId) {
    const cateId = String(query.categoryId).split(',');
    params.categoryId = cateId[cateId.length - 1];
  } else {
    params.categoryId = '';
  }
  if (resetSelected) {
    suppressSelectedWatch = true;
    selectedItem.value = [];
    brandIds.value = [];
    nextTick(() => {
      suppressSelectedWatch = false;
    });
  }
}

// 监听已选条件，来调用列表接口
watch(selectedItem, (val) => {
  if (suppressSelectedWatch) return;
  let classification = [];
  params.brandId = '';
  params.prop = '';
  val.forEach((item) => {
    if (item.type === '品牌') {
      params.brandId = brandIds.value.join('@');
    } else {
      const nameArr = item.name.split('、');
      nameArr.forEach((name) => {
        classification.push(item.type + '_' + name);
      });
    }
  });
  params.prop = classification.join('@');
  getFilterList(params);
  emit('getParams', { brandId: params.brandId, prop: params.prop });
}, { deep: true });

// 监听路由变化，重置失效条件后重新加载筛选项
watch(() => route.query, (query) => {
  if (route.path !== '/goodsList') return;
  syncParamsFromQuery(query, true);
  navRetryCount = 0;
  getFilterList(params);
  getNav();
}, { deep: true });

function getNav () { // 获取商品分类，分类下展示
  if (navRetryTimer) {
    clearTimeout(navRetryTimer);
    navRetryTimer = null;
  }
  if (!route.query.categoryId) return;
  if (!cateList.value.length) { // 商品分类接口未返回前有限次数重试
    if (navRetryCount >= 10) return;
    navRetryCount += 1;
    navRetryTimer = setTimeout(() => {
      getNav();
    }, 500);
    return;
  }
  const arr = String(route.query.categoryId).split(',');
  const source = cateList.value.find((e) => e.id === arr[0]);
  if (!source) return;
  const newTabBar = {
    id: source.id,
    name: source.name,
    parentId: source.parentId,
    children: source.children || [],
    first: null,
    second: null,
  };
  if (arr.length > 1) {
    newTabBar.first = newTabBar.children.find((e) => e.id === arr[1]) || null;
  }
  if (arr.length > 2 && newTabBar.first && newTabBar.first.children) {
    newTabBar.second = newTabBar.first.children.find((e) => e.id === arr[2]) || null;
  }
  tabBar.value = newTabBar;
}

function cateClick (item, index) { // 点选分类
  switch (index) {
    case 1:
      router.push({
        path: '/goodsList',
        query: {categoryId: item.id}
      })
      break;
    case 2:
      router.push({
        path: '/goodsList',
        query: {categoryId: [item.parentId, item.id].toString()}
      })
      break;
    case 3:
      router.push({
        path: '/goodsList',
        query: {categoryId: [tabBar.value.id, item.parentId, item.id].toString()}
      })
      break;
  }
}

function isGroupSelected (index) {
  const group = tagsContent.value[index];
  if (!group) return false;
  return selectedItem.value.some((selected) => selected.type === group.key);
}

function selectAll (index) {
  const group = tagsContent.value[index];
  if (!group) return;
  const selectedIndex = selectedItem.value.findIndex((selected) => selected.type === group.key);
  if (selectedIndex === -1) return;
  cancelSelected(selectedItem.value[selectedIndex], selectedIndex);
}

function selectBrand (item, index) {
  const type = tagsContent.value[index].key;
  if (selectedItem.value.some((selected) => selected.type === type)) {
    return;
  }
  selectedItem.value.push({
    type,
    name: item
  });
  tagsContent.value[index].show = false;
  if (index === 0) {
    appendBrandIdsByNames([item]);
  }
}

function cancelSelected (item, index) {
  // 顶部栏 取消已选中的项
  selectedItem.value.splice(index, 1);

  tagsContent.value.forEach((tag, index) => {
    if (tag.key === item.type) {
      tag.show = true;
      tag.more = false;
    }
  });
  if (item.type === '品牌') {
    brandIds.value = [];
  }
}

function moreBrand (index) {
  // 更多按钮
  const flag = !tagsContent.value[index].more
  tagsContent.value[index]['more'] = flag
  nextTick(() => measureRows())
}

function measureRows () {
  if (!rootEl.value) return
  const next = {}
  const brand = rootEl.value.querySelector('.brand ul')
  if (brand && brand.offsetParent) {
    next[0] = !!(tagsContent.value[0] && tagsContent.value[0].more) || brand.scrollHeight > brand.clientHeight + 1
  }
  rootEl.value.querySelectorAll('.other .list').forEach((list) => {
    if (!list.offsetParent) return
    const index = Number(list.dataset.index)
    const tag = tagsContent.value[index]
    next[index] = !!(tag && tag.more) || list.scrollHeight > list.clientHeight + 1
  })
  const prev = rowOverflow.value
  const keys = new Set([...Object.keys(prev), ...Object.keys(next)])
  const changed = [...keys].some((key) => !!prev[key] !== !!next[key])
  if (changed) rowOverflow.value = next
}

function appendBrandIdsByNames (names) {
  const selectedNames = names || [];
  const brands = tagsContent.value[0] && tagsContent.value[0].values ? tagsContent.value[0].values : [];
  brands.forEach((val) => {
    if (selectedNames.includes(val.name) && val.value && !brandIds.value.includes(val.value)) {
      brandIds.value.push(val.value);
    }
  });
}

/** 过滤缺失品牌名或退化为纯雪花数字 ID 的异常品牌筛选项 */
function filterValidBrands (brands) {
  return (Array.isArray(brands) ? brands : []).filter((item) => {
    const name = typeof item?.name === 'string' ? item.name.trim() : '';
    if (!name) return false;
    if (/^\d{10,}$/.test(name)) return false;
    return true;
  });
}

function getFilterList (queryParams) {
  // 筛选、分类列表（使用请求序号防过期响应覆盖）
  const seq = ++filterReqSeq;
  APIGoods.filterList(queryParams).then((res) => {
    if (seq !== filterReqSeq) return;
    if (res && res.success) {
      const data = res.result || {};
      const hiddenKeys = new Set(selectedItem.value.map((item) => item.type));
      tagsContent.value = [{
        key: '品牌',
        more: false,
        show: !hiddenKeys.has('品牌'),
        values: filterValidBrands(data.brands)
      }].concat(data.paramOptions || []);
      tagsContent.value.forEach((item) => {
        item.show = !hiddenKeys.has(item.key);
        item.more = false;
      });
      nextTick(() => measureRows());
    }
  }).catch(() => {
    // 筛选项加载失败不阻塞主商品列表
  });
}

// 展示更多搜索项
function moreOptions () {
  showTagCount.value = showTagCount.value === 5 ? 100 : 5
  nextTick(() => measureRows())
}

onMounted(() => {
  syncParamsFromQuery(route.query, false);
  getFilterList(params);
  getNav();
  window.addEventListener('resize', measureRows);
});

onBeforeUnmount(() => {
  if (navRetryTimer) {
    clearTimeout(navRetryTimer);
    navRetryTimer = null;
  }
  window.removeEventListener('resize', measureRows);
});
</script>

<style scoped lang="scss">
/** 头部展示筛选项 */
.head-bar {
  width: 100%;
  background: #fff;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  min-height: 48px;
  align-items: center;
  padding: 8px 16px;
  border: 1px solid #eef0f3;
  border-bottom: none;
  border-radius: 8px 8px 0 0;
  color: #6b7280;
  font-size: 14px;
  box-sizing: border-box;

  .head-cate-btn {
    border: none;
    background: transparent;
    padding: 0;
    font-family: inherit;
    font-size: 14px;
    font-weight: 400;
    color: #606266;
    cursor: pointer;
    border-radius: 3px;

    &:hover {
      color: $theme_color;
    }

    &:focus-visible {
      outline: 2px solid $theme_color;
      outline-offset: 2px;
    }
  }

  .result-label {
    color: #666;
  }

  .result-keyword {
    margin-left: 4px;
    color: #171A26;
    font-size: 15px;
    font-weight: 600;
  }

  > .el-icon {
    color: #ccc;
    font-size: 12px;
  }

  .bar {
    position: relative;
    display: inline-flex;
    align-items: center;
    height: 28px;
    margin: 0 4px;
    border: 1px solid #e5e5e5;
    border-radius: 4px;
    background: #fff;
    color: #171A26;
    font-size: 14px;
    line-height: 26px;

    .bar-trigger {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      height: 100%;
      border: none;
      background: transparent;
      padding: 0 10px;
      font: inherit;
      color: inherit;
      cursor: pointer;
      border-radius: 3px;

      &:focus-visible {
        outline: 2px solid $theme_color;
        outline-offset: 1px;
      }
    }

    &:hover,
    &:focus-within {
      border-color: $theme_color;
      color: $theme_color;

      ul {
        display: flex;
      }

      .bar-trigger > .el-icon {
        transform: rotate(180deg);
      }
    }

    ul {
      display: none;
      position: absolute;
      top: calc(100% + 6px);
      left: 0;
      z-index: 5;
      width: 280px;
      margin: 0;
      padding: 8px;
      flex-wrap: wrap;
      list-style: none;
      background: #fff;
      border: 1px solid #eee;
      border-radius: 4px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);

      li {
        width: 33.33%;
        box-sizing: border-box;
      }

      .bar-option-btn {
        display: block;
        width: 100%;
        border: none;
        background: transparent;
        padding: 6px 8px;
        font-family: inherit;
        color: #171A26;
        font-size: 14px;
        line-height: 20px;
        text-align: left;
        cursor: pointer;
        border-radius: 3px;

        &:hover,
        &:focus-visible {
          color: $theme_color;
        }

        &:focus-visible {
          outline: 2px solid $theme_color;
          outline-offset: -2px;
        }
      }
    }
  }
  //所选分类
  .selected-item {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    max-width: 240px;
    height: 28px;
    margin: 0;
    padding: 0 8px;
    border: 1px solid #ffd0cb;
    border-radius: 4px;
    background: #fff5f4;
    color: #666;
    font-size: 13px;
    line-height: 26px;
    text-decoration: none;
    box-sizing: border-box;
    cursor: pointer;

    span:first-child {
      flex-shrink: 0;
      color: #666;
    }

    span:nth-child(2) {
      min-width: 0;
      overflow: hidden;
      color: $theme_color;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .el-icon {
      position: static;
      flex-shrink: 0;
      width: 14px;
      height: 14px;
      color: #606266;
      font-size: 12px;
      line-height: 1;
      background: transparent;
    }

    &:hover {
      border-color: $theme_color;
      background: #fff5f4;

      .el-icon {
        color: $theme_color;
        background: transparent;
      }
    }

    &:focus-visible {
      outline: 2px solid $theme_color;
      outline-offset: 2px;
    }
  }
}
/** 筛选主体 */
.content {
  background: #fff;
  border: 1px solid #eef0f3;
  border-top: none;
  margin: 0 0 14px;
  border-radius: 0 0 8px 8px;
}
/** 品牌 start */
.brand {
  border-bottom: 1px solid #f0f0f0;
  display: flex;
  min-height: 44px;
  font-size: 14px;
  > div:first-child {
    width: 88px;
    background: transparent;
    padding-left: 16px;
    line-height: 44px;
    color: #666;
    font-weight: 400;
    flex-shrink: 0;
  }
  > div:last-child {
    flex: 1;
    min-width: 0;
    width: auto;
    padding: 0 16px;
    position: relative;
    ul {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      width: calc(100% - 72px);
      height: 44px;
      margin: 0;
      padding: 0;
      overflow: hidden;
      list-style: none;
      li {
        flex: 0 0 auto;
        width: auto;
        max-width: none;
        height: 44px;
        margin: 0 40px 0 0;
        line-height: 44px;
        overflow: visible;
        padding: 0;
        cursor: pointer;

        &.is-active .filter-option-btn {
          color: $theme_color;
          font-weight: 400;
        }
      }
    }
    .show-more {
      height: auto;
      max-height: none;
      overflow: visible;
    }
    .btn {
      position: absolute;
      right: 16px;
      top: 8px;
    }
  }
}
/** 品牌 end */
/** 其他筛选项  start */
.other {
  border-bottom: 1px solid #f0f0f0;
  display: flex;
  min-height: 44px;
  font-size: 14px;
  &:last-child {
    border: none;
  }
  > div:first-child {
    width: 88px;
    background: transparent;
    padding-left: 16px;
    line-height: 44px;
    color: #666;
    font-weight: 400;
    flex-shrink: 0;
  }
  > div:last-child {
    flex: 1;
    min-width: 0;
    width: auto;
    padding: 0 16px;
    position: relative;
    .list {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      width: calc(100% - 72px);
      height: 44px;
      margin: 0;
      padding: 0;
      overflow: hidden;
      list-style: none;
      .item {
        flex: 0 0 auto;
        width: auto;
        max-width: none;
        height: 44px;
        margin: 0 40px 0 0;
        line-height: 44px;
        color: #171A26;
        overflow: visible;
        white-space: nowrap;
        text-overflow: clip;
        font-size: 14px;
        font-weight: 400;
        padding: 0;
        cursor: pointer;
        &.is-active .filter-option-btn {
          color: $theme_color;
          font-weight: 400;
        }
      }
    }

    .show-more {
      height: auto;
      max-height: none;
      overflow: visible;
    }

    .btn {
      position: absolute;
      right: 16px;
      top: 8px;
    }
  }
}

.filter-option-btn {
  display: block;
  border: none;
  background: transparent;
  padding: 0;
  font-family: inherit;
  color: #171A26;
  text-align: left;
  font-size: 14px;
  font-weight: 400;
  line-height: 44px;
  white-space: nowrap;
  cursor: pointer;
  border-radius: 3px;

  &:hover {
    color: $theme_color;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: -2px;
  }
}

.more-toggle-btn {
  margin-left: 12px;
  color: #6b7280;
  background: transparent;
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 0 2px;
  border: none;
  font-family: inherit;
  font-size: 13px;
  line-height: 28px;
  cursor: pointer;
  border-radius: 3px;

  &:hover {
    color: $theme_color;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
  }
}

.more-options-wrap {
  padding: 10px 16px;
  text-align: right;
}

.more-options {
  border: none;
  background: transparent;
  margin: 0;
  padding: 0 2px;
  font-family: inherit;
  color: #6b7280;
  font-size: 13px;
  cursor: pointer;
  border-radius: 3px;

  &:hover {
    color: $theme_color;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
  }
}
/** 其他筛选项  end */
</style>
