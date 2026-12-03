<template>
  <div class="tpl-goods-list">
    <!-- 标题栏：showTitleBar 为 false 时隐藏，未显式设置时仅在有 title 时展示 -->
    <div class="floor-title-bar" v-if="shouldShowTitleBar">
      <div class="title-left">
        <span class="main-title">{{ options.title }}</span>
        <span class="sub-title" v-if="options.subtitle">{{ options.subtitle }}</span>
        <span class="category-tag-badge" v-if="options.dataSource === 'category' && (options.categoryName || options.categoryId)">
          🏷️ {{ options.categoryName || `分类: ${options.categoryId}` }}
        </span>
        <span class="category-tag-badge" v-else-if="options.dataSource === 'latest'">
          🆕 最新商品
        </span>
      </div>
      <span class="more-link" v-if="options.showMoreLink !== false">
        {{ options.moreText || '查看更多' }} &gt;
      </span>
    </div>

    <!-- 商品网格 -->
    <div
      v-if="sampleGoods.length > 0"
      class="goods-flow-grid"
      :class="[isGoodsBar ? 'is-goods-bar' : `cols-${actualColumns}`]"
      :style="isGoodsBar ? {} : { gridTemplateColumns: `repeat(${actualColumns}, 1fr)` }"
    >
      <div
        v-for="(g, idx) in sampleGoods"
        :key="g.id || idx"
        class="goods-flow-card"
      >
        <div class="card-thumb-wrap" :class="{ 'is-logo-placeholder': g._placeholder }">
          <img
            v-if="g._placeholder"
            :src="platformLogo"
            alt="平台 Logo"
            class="placeholder-logo"
          />
          <img v-else :src="g.thumbnail || defaultThumb" :alt="g.goodsName" class="thumb-img" />
          <span class="auto-badge" v-if="g._placeholder">{{ options.dataSource === 'category' ? '类目拉取' : '自动拉取' }}</span>
          <span class="self-tag" v-else-if="options.showTags !== false && g.selfOperated">自营</span>
        </div>

        <div class="card-body">
          <template v-if="g._placeholder">
            <div class="skeleton-line long" v-if="options.showTitle !== false"></div>
            <div class="skeleton-line short" v-if="options.showTitle !== false"></div>
          </template>
          <template v-else>
            <div class="goods-name" v-if="options.showTitle !== false">
              {{ g.goodsName }}
            </div>

            <div class="meta-row" v-if="hasMetaFields(g)">
              <span v-if="options.showSales">{{ formatSales(g.buyCount) }}</span>
              <span v-if="options.showComment">{{ formatComment(g.commentNum) }}</span>
              <span v-if="options.showGoodRate">{{ formatGoodRate(g.grade) }}</span>
            </div>

            <div class="store-line" v-if="options.showStore && g.storeName">
              {{ g.storeName }}
            </div>
          </template>

          <div class="price-row">
            <div class="price-box" :class="{ 'is-placeholder-price': g._placeholder }">
              <template v-if="options.showPrice !== false">
                <span class="symbol">￥</span>
                <span class="price-val">{{ g.price }}</span>
              </template>
              <span class="orig-price" v-if="!g._placeholder && options.showOriginalPrice && g.originalPrice">￥{{ g.originalPrice }}</span>
            </div>
            <button
              type="button"
              class="add-cart-circle"
              v-if="options.showCartBtn !== false"
              title="加入购物车"
            >
              +
            </button>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="goods-empty-tip">
      请在右侧选择商品或切换为关联类目 / 最新商品
    </div>

    <!-- 分页加载提示（按钮加载预览） -->
    <div class="load-more-preview" v-if="(options.dataSource === 'category' || options.dataSource === 'latest') && options.loadMode === 'button'">
      <span class="load-more-btn">加载更多（最多 {{ options.maxPages || 3 }} 页）</span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  component: {
    type: Object,
    default: () => ({})
  },
  options: {
    type: Object,
    default: () => ({})
  },
  componentStyle: {
    type: Object,
    default: () => ({})
  }
});

const defaultThumb = 'https://lilishop-pc.oss-cn-beijing.aliyuncs.com/static/goods/goods_1.png';
/** 平台 Logo：关联类目或最新商品等自动拉取模式下，在编辑器画布中展示居中灰度 Logo 占位 */
const platformLogo = 'https://lilishop-pc.oss-cn-beijing.aliyuncs.com/static/logo/logo.png';

const defaultMockGoods = [
  { id: '1', goodsName: '旗舰 5G 智能手机 12GB+256GB 超光影影像系统', price: '3999.00', originalPrice: '4599.00', thumbnail: 'https://lilishop-pc.oss-cn-beijing.aliyuncs.com/static/goods/goods_1.png', buyCount: 120, commentNum: 38, grade: 99, storeName: '官方旗舰店', selfOperated: true },
  { id: '2', goodsName: '无线头戴式深度主动降噪蓝牙耳机 空间音频Hi-Res', price: '1099.00', originalPrice: '1499.00', thumbnail: 'https://lilishop-pc.oss-cn-beijing.aliyuncs.com/static/goods/goods_2.png', buyCount: 86, commentNum: 21, grade: 98, storeName: '影音专营店', selfOperated: false },
  { id: '3', goodsName: '14英寸 全面屏轻薄商务笔记本电脑 酷睿i7 高刷防眩光', price: '5699.00', originalPrice: '6299.00', thumbnail: 'https://lilishop-pc.oss-cn-beijing.aliyuncs.com/static/goods/goods_3.png', buyCount: 64, commentNum: 19, grade: 99, storeName: '电脑旗舰店', selfOperated: true },
  { id: '4', goodsName: '运动健康专业监测智能手表 心率血氧长续航50米防水', price: '899.00', originalPrice: '1199.00', thumbnail: 'https://lilishop-pc.oss-cn-beijing.aliyuncs.com/static/goods/goods_4.png', buyCount: 210, commentNum: 55, grade: 97, storeName: '智能穿戴店', selfOperated: false },
  { id: '5', goodsName: '奢宠酵母焕活修护精华露 50ml 紧致淡纹抗皱滋养', price: '680.00', originalPrice: '890.00', thumbnail: 'https://lilishop-pc.oss-cn-beijing.aliyuncs.com/static/goods/goods_5.png', buyCount: 145, commentNum: 42, grade: 99, storeName: '美妆官方店', selfOperated: false },
  { id: '6', goodsName: '意式半自动家用复古咖啡机 20Bar高压恒温萃取蒸汽奶泡', price: '899.00', originalPrice: '1280.00', thumbnail: 'https://lilishop-pc.oss-cn-beijing.aliyuncs.com/static/goods/goods_6.png', buyCount: 92, commentNum: 28, grade: 98, storeName: '家电生活馆', selfOperated: true },
  { id: '7', goodsName: '碳板专业竞速轻量缓震跑步鞋 透气防滑男女同款潮鞋', price: '459.00', originalPrice: '699.00', thumbnail: 'https://lilishop-pc.oss-cn-beijing.aliyuncs.com/static/goods/goods_7.png', buyCount: 310, commentNum: 77, grade: 98, storeName: '运动专营店', selfOperated: false },
  { id: '8', goodsName: '极简静音无雾负离子香薰加湿器 大容量客厅卧室通用', price: '299.00', originalPrice: '399.00', thumbnail: 'https://lilishop-pc.oss-cn-beijing.aliyuncs.com/static/goods/goods_8.png', buyCount: 185, commentNum: 49, grade: 99, storeName: '家居优选店', selfOperated: false },
  { id: '9', goodsName: '折叠屏旗舰手机 典藏陶瓷白 悬停双旋水滴铰链', price: '6999.00', originalPrice: '7999.00', thumbnail: 'https://lilishop-pc.oss-cn-beijing.aliyuncs.com/static/goods/goods_1.png', buyCount: 42, commentNum: 12, grade: 100, storeName: '官方旗舰店', selfOperated: true },
  { id: '10', goodsName: '真无线触控降噪蓝牙耳机 超低延迟游戏降噪', price: '599.00', originalPrice: '799.00', thumbnail: 'https://lilishop-pc.oss-cn-beijing.aliyuncs.com/static/goods/goods_2.png', buyCount: 230, commentNum: 61, grade: 97, storeName: '影音专营店', selfOperated: false },
  { id: '11', goodsName: '国AA级减蓝光润眼长臂台灯 智能感光多档色温无极调光', price: '249.00', originalPrice: '359.00', thumbnail: 'https://lilishop-pc.oss-cn-beijing.aliyuncs.com/static/goods/goods_4.png', buyCount: 158, commentNum: 34, grade: 99, storeName: '家居优选店', selfOperated: false },
  { id: '12', goodsName: '航空级铝镁合金静音万向轮拉杆登机箱 20英寸防刮耐磨', price: '499.00', originalPrice: '699.00', thumbnail: 'https://lilishop-pc.oss-cn-beijing.aliyuncs.com/static/goods/goods_7.png', buyCount: 74, commentNum: 19, grade: 98, storeName: '箱包旗舰店', selfOperated: false }
];

const isGoodsBar = computed(() => props.component?.type === 'goodsBar');

const shouldShowTitleBar = computed(() => {
  if (props.options?.showTitleBar === false) return false;
  return Boolean(props.options?.title);
});

const actualColumns = computed(() => {
  const baseCols = Number(props.options?.columns) || 6;
  const ratio = props.componentStyle?.widthRatio || '100%';
  if (ratio === '16.67%' || ratio === '16.6%' || ratio === '16.7%') return 1;
  if (ratio === '33.33%' || ratio === '33.3%') return Math.min(baseCols, 2);
  if (ratio === '50%') return Math.min(baseCols, 3);
  if (ratio === '66.67%' || ratio === '66.6%' || ratio === '66.7%') return Math.min(baseCols, 4);
  return baseCols;
});

const sampleGoods = computed(() => {
  const ds = props.options?.dataSource || 'manual';
  const configuredGoods = Array.isArray(props.options?.goods) ? props.options.goods : [];
  if (ds === 'manual') {
    return configuredGoods;
  }
  // 关联类目 / 最新商品为前台实时自动拉取，编辑器按拉取数量展示平台 Logo 占位卡
  const count = Math.max(1, Number(props.options?.goodsCount) || (actualColumns.value * 2) || 10);
  return Array.from({ length: count }, (_, i) => ({
    id: `auto_goods_${i + 1}`,
    _placeholder: true,
    goodsName: '系统自动拉取商品',
    price: '--.--',
    originalPrice: '',
    thumbnail: ''
  }));
});

/**
 * 是否需要渲染销量/评价/好评率行
 * @returns {boolean} 是否展示元信息行
 */
function hasMetaFields() {
  return Boolean(props.options?.showSales || props.options?.showComment || props.options?.showGoodRate);
}

/**
 * 格式化销量文案
 * @param {number|null} count 销量
 * @returns {string} 销量文案
 */
function formatSales(count) {
  return `${Number(count) || 0}销量`;
}

/**
 * 格式化评价数文案
 * @param {number|null} count 评价数
 * @returns {string} 评价文案
 */
function formatComment(count) {
  const n = Number(count) || 0;
  return n > 0 ? `${n}条评价` : '暂无评价';
}

/**
 * 格式化好评率文案
 * @param {number|null} grade 好评率
 * @returns {string} 好评率文案
 */
function formatGoodRate(grade) {
  return grade != null ? `好评${grade}%` : '好评100%';
}
</script>

<style lang="scss" scoped>
.tpl-goods-list {
  width: 100%;
  user-select: none;
  box-sizing: border-box;

  .floor-title-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 14px;
    padding: 0 4px;

    .title-left {
      display: flex;
      align-items: baseline;
      gap: 10px;

      .main-title {
        font-size: 18px;
        font-weight: 700;
        color: #1e293b;
      }

      .sub-title {
        font-size: 12px;
        color: #94a3b8;
      }

      .category-tag-badge {
        font-size: 11px;
        background: #eff6ff;
        border: 1px solid #bfdbfe;
        color: #2563eb;
        padding: 2px 6px;
        border-radius: 4px;
        font-weight: 500;
      }
    }

    .more-link {
      font-size: 12px;
      color: #64748b;
    }
  }

  .goods-empty-tip {
    padding: 28px 12px;
    text-align: center;
    font-size: 13px;
    color: #94a3b8;
    background: #f8fafc;
    border: 1px dashed #cbd5e1;
    border-radius: 8px;
  }

  .goods-flow-grid {
    display: grid;
    gap: 12px;

    &.is-goods-bar {
      display: flex;
      flex-wrap: nowrap;
      overflow-x: auto;
      padding-bottom: 6px;

      .goods-flow-card {
        flex: 0 0 210px;
      }
    }

    .goods-flow-card {
      background: #ffffff;
      border-radius: 8px;
      border: 1px solid #f1f5f9;
      padding: 10px;
      display: flex;
      flex-direction: column;

      .card-thumb-wrap {
        position: relative;
        width: 100%;
        aspect-ratio: 1 / 1;
        background: #f8fafc;
        border-radius: 6px;
        overflow: hidden;
        margin-bottom: 8px;

        .thumb-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .self-tag {
          position: absolute;
          top: 6px;
          left: 6px;
          background: #e11d48;
          color: #ffffff;
          font-size: 9px;
          font-weight: 700;
          padding: 1px 5px;
          border-radius: 3px;
        }
      }

      .card-body {
        display: flex;
        flex-direction: column;
        flex: 1;

        .goods-name {
          font-size: 14px;
          font-weight: 500;
          color: #1e293b;
          line-height: 1.4;
          height: 40px;
          overflow: hidden;
          text-overflow: ellipsis;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          margin-bottom: 4px;
        }

        .meta-row {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 6px;
          font-size: 11px;
          color: #94a3b8;
          margin-bottom: 4px;
        }

        .store-line {
          font-size: 11px;
          color: #64748b;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          margin-bottom: 4px;
        }

        .price-row {
          margin-top: auto;
          display: flex;
          align-items: center;
          justify-content: space-between;

          .price-box {
            display: flex;
            align-items: baseline;

            .symbol {
              font-size: 11px;
              font-weight: 700;
              color: #e11d48;
            }

            .price-val {
              font-size: 16px;
              font-weight: 800;
              color: #e11d48;
            }

            .orig-price {
              font-size: 10px;
              color: #94a3b8;
              text-decoration: line-through;
              margin-left: 3px;
            }
          }

          .add-cart-circle {
            width: 22px;
            height: 22px;
            border-radius: 50%;
            border: none;
            background: #f1f5f9;
            color: #64748b;
            font-size: 14px;
            font-weight: 700;
            display: flex;
            align-items: center;
            justify-content: center;
          }
        }
      }
    }
  }

  .load-more-preview {
    margin-top: 14px;
    text-align: center;

    .load-more-btn {
      display: inline-block;
      padding: 6px 20px;
      border-radius: 999px;
      border: 1px solid #cbd5e1;
      color: #64748b;
      font-size: 12px;
      background: #ffffff;
    }
  }
}

  .is-logo-placeholder {
    display: flex !important;
    align-items: center;
    justify-content: center;
    background: #f6f4ef !important;

    .placeholder-logo {
      width: 52%;
      height: auto;
      max-height: 44%;
      object-fit: contain;
      opacity: 0.34;
      filter: grayscale(100%);
    }
  }

  .auto-badge {
    position: absolute;
    top: 6px;
    left: 6px;
    background: #e7e2d8;
    color: #57534e;
    font-size: 9px;
    font-weight: 600;
    padding: 1px 5px;
    border-radius: 3px;
  }

  .skeleton-line {
    height: 12px;
    border-radius: 4px;
    background: #efeae0;
    margin-bottom: 8px;

    &.long {
      width: 88%;
    }

    &.short {
      width: 56%;
      margin-bottom: 12px;
    }
  }

  .is-placeholder-price {
    .symbol,
    .price-val {
      color: #a8a29e !important;
      font-weight: 600 !important;
    }
  }
</style>
