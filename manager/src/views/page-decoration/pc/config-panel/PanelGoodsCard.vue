<!--
  商品卡片（goodsCard）业务配置面板：维护商品位（选择真实商品、名称/标签/链接覆盖）、一行展示数量、展示字段开关与内部样式。
  买家端价格、库存、上下架一律以服务端实时数据为准，价格文案仅用于编辑器内未选商品的占位展示。
  @author Bulbasaur
  @since 2026-12-02
-->
<template>
  <div class="panel-goods-card">
    <div class="panel-section">
      <div class="section-title flex-between">
        <span>商品位（{{ items.length }}）</span>
        <el-button type="primary" link size="small" @click="handleBatchSelect">批量选品</el-button>
      </div>
      <div class="panel-hint">
        买家端价格、库存与上下架以实时商品数据为准，已下架或不存在的商品不展示；可覆盖的仅有商品名称、标签/卖点和链接。“价格文案”仅用于编辑器中未选择商品的占位预览。
      </div>

      <div v-if="!items.length" class="empty-tip">暂无商品位，请点击下方“添加商品位”</div>

      <div v-for="(item, index) in items" :key="item.key || index" class="slot-item">
        <div class="slot-head">
          <span class="slot-name">商品位 {{ index + 1 }}</span>
          <div class="slot-actions">
            <el-button link size="small" :disabled="index === 0" title="上移" @click="moveItem(index, -1)">
              <el-icon><Top /></el-icon>
            </el-button>
            <el-button link size="small" :disabled="index === items.length - 1" title="下移" @click="moveItem(index, 1)">
              <el-icon><Bottom /></el-icon>
            </el-button>
            <el-button link type="danger" size="small" title="删除" @click="removeItem(index)">
              <el-icon><Delete /></el-icon>
            </el-button>
          </div>
        </div>

        <div class="slot-goods" v-if="item.skuId">
          <div class="goods-thumb">
            <img v-if="item.thumbnail" :src="item.thumbnail" alt="" />
          </div>
          <div class="goods-info">
            <div class="goods-name" :title="item.goodsName">{{ item.goodsName || `SKU：${item.skuId}` }}</div>
            <div class="goods-price" v-if="item.price !== '' && item.price !== null && item.price !== undefined">¥{{ item.price }}（选择时快照）</div>
          </div>
          <div class="goods-ops">
            <el-button link type="primary" size="small" @click="handleSelectGoods(item)">更换</el-button>
            <el-button link type="danger" size="small" @click="clearGoods(item)">取消选择</el-button>
          </div>
        </div>
        <el-button v-else class="select-goods-btn" size="small" type="primary" plain @click="handleSelectGoods(item)">
          <el-icon class="mr-4"><Plus /></el-icon>选择商品
        </el-button>

        <div class="form-item">
          <span class="item-label">商品名称</span>
          <el-input v-model="item.title" size="small" clearable :placeholder="item.goodsName ? '留空使用商品名称' : '可选，覆盖显示的商品名称'" />
        </div>
        <div class="form-item">
          <span class="item-label">价格文案</span>
          <el-input
            v-model="item.priceText"
            size="small"
            clearable
            :disabled="!!item.skuId"
            :placeholder="item.skuId ? '已选商品，价格以实时数据为准' : '仅占位预览使用，如 99.00'"
          />
        </div>
        <div class="form-item">
          <span class="item-label">标签/卖点</span>
          <el-input v-model="item.tag" size="small" clearable maxlength="20" placeholder="如：爆款 / 限时直降" />
        </div>
        <div class="form-item">
          <span class="item-label">自定义链接</span>
          <div class="link-row">
            <el-input v-model="item.url" size="small" clearable placeholder="留空跳转商品详情" />
            <el-button size="small" @click="handleSelectLink(item)">
              <el-icon class="mr-4"><Link /></el-icon>选择
            </el-button>
          </div>
        </div>
      </div>

      <el-button class="add-slot-btn" size="small" @click="addItem">
        <el-icon class="mr-4"><Plus /></el-icon>添加商品位
      </el-button>
    </div>

    <div class="panel-section">
      <div class="section-title">一行展示几个</div>
      <div class="form-item flex-row">
        <el-input-number v-model="options.columns" :min="0" :max="columnLimits.max" :step="1" size="small" controls-position="right" />
        <span class="inline-hint">0 为自动</span>
      </div>
      <div class="panel-hint">
        当前组件宽度 {{ widthRatio }}：自动展示 {{ columnLimits.auto }} 个，最多 {{ columnLimits.max }} 个；实际展示 {{ actualColumns }} 个。
      </div>
    </div>

    <div class="panel-section">
      <div class="section-title">展示字段</div>
      <div class="switch-grid">
        <div v-for="field in GOODS_CARD_FIELD_OPTIONS" :key="field.key" class="switch-item">
          <span>{{ field.label }}</span>
          <el-switch v-model="options.showFields[field.key]" size="small" />
        </div>
      </div>
      <div class="panel-hint">销量、评价、好评率、店铺、优惠在买家端读取实时商品数据，数据缺失时不显示。</div>
    </div>

    <div class="panel-section">
      <div class="section-title">内部样式</div>
      <div class="form-item flex-row">
        <span class="item-label">图片圆角</span>
        <el-input-number v-model="options.imageRadius" :min="0" :max="60" size="small" controls-position="right" />
      </div>
      <div class="form-item flex-row">
        <span class="item-label">卡片间距</span>
        <el-input-number v-model="options.gap" :min="0" :max="60" size="small" controls-position="right" />
      </div>
    </div>

    <el-dialog
      v-if="!openGoodsPicker && showGoodsModal"
      v-model="showGoodsModal"
      title="从商品库选择商品"
      width="1160px"
      append-to-body
      destroy-on-close
    >
      <goods-dialog :selectedWay="tempSelectedGoods" @selected="(val) => { tempSelectedGoods = val; }" />
      <template #footer>
        <el-button @click="showGoodsModal = false">取消</el-button>
        <el-button type="primary" @click="confirmGoodsModal">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed, inject, watch } from 'vue';
import { Plus, Delete, Link, Top, Bottom } from '@element-plus/icons-vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import GoodsDialog from '@/components/lili-dialog/goods-dialog.vue';
import {
  GOODS_CARD_FIELD_OPTIONS,
  createGoodsCardItem,
  snapshotFromGoods,
  migrateGoodsCardOptions,
  resolveColumnLimits,
  resolveGoodsCardColumns
} from '../template/goodsCardShared.js';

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

/** 编辑器注入的全局商品选择器 */
const openGoodsPicker = inject('openGoodsPicker', null);
/** 编辑器注入的全局链接选择器 */
const openLinkPicker = inject('openLinkPicker', null);

const showGoodsModal = ref(false);
const tempSelectedGoods = ref([]);
let pendingGoodsHandler = null;

// 旧版 goodsCard 数据（goods[] / 单品快照）在打开面板时迁移为商品位结构；
// 切换到另一个商品卡片组件时面板实例会被复用，因此监听 options 引用变化再次迁移
watch(() => props.options, (options) => migrateGoodsCardOptions(options), { immediate: true });

const items = computed(() => props.options.items);
const widthRatio = computed(() => props.component?.componentStyle?.widthRatio || '100%');
const columnLimits = computed(() => resolveColumnLimits(widthRatio.value));
const actualColumns = computed(() => resolveGoodsCardColumns(props.options, props.component?.componentStyle || {}));

/**
 * 为单个商品位选择真实商品；多选时仅取第一件。
 * @param {Object} item 商品位
 */
function handleSelectGoods(item) {
  pickGoods((list) => {
    if (!list.length) return;
    if (list.length > 1) ElMessage.info('单个商品位仅使用所选的第一件商品');
    Object.assign(item, snapshotFromGoods(list[0]));
  });
}

/**
 * 批量选品：依次填充未选商品的商品位，剩余商品追加为新商品位，已存在的 SKU 跳过。
 */
function handleBatchSelect() {
  pickGoods((list) => {
    const exists = new Set(props.options.items.map(item => String(item.skuId || '')).filter(Boolean));
    const fresh = list.filter(goods => {
      const id = String(goods.id || goods.skuId || '');
      if (!id || exists.has(id)) return false;
      exists.add(id);
      return true;
    });
    fresh.forEach((goods) => {
      const empty = props.options.items.find(item => !item.skuId);
      if (empty) Object.assign(empty, snapshotFromGoods(goods));
      else props.options.items.push(createGoodsCardItem(snapshotFromGoods(goods)));
    });
    if (list.length && fresh.length < list.length) ElMessage.info('已跳过重复的商品');
  });
}

/**
 * 取消商品位的商品选择，保留运营填写的名称、标签与链接。
 * @param {Object} item 商品位
 */
function clearGoods(item) {
  Object.assign(item, {
    skuId: '',
    goodsId: '',
    goodsName: '',
    thumbnail: '',
    price: '',
    originalPrice: '',
    buyCount: null,
    commentNum: null,
    grade: null,
    storeName: ''
  });
}

/** 添加空商品位 */
function addItem() {
  props.options.items.push(createGoodsCardItem());
}

/**
 * 删除商品位。
 * @param {number} index 商品位下标
 */
function removeItem(index) {
  props.options.items.splice(index, 1);
}

/**
 * 上移/下移商品位。
 * @param {number} index 商品位下标
 * @param {number} offset -1 上移，1 下移
 */
function moveItem(index, offset) {
  const target = index + offset;
  const list = props.options.items;
  if (target < 0 || target >= list.length) return;
  const [moved] = list.splice(index, 1);
  list.splice(target, 0, moved);
}

/**
 * 为商品位选择自定义链接；无全局链接选择器时手动输入。
 * @param {Object} item 商品位
 */
function handleSelectLink(item) {
  if (typeof openLinkPicker === 'function') {
    openLinkPicker(({ url }) => {
      if (url) item.url = url;
    });
    return;
  }
  ElMessageBox.prompt('请输入跳转链接（站内路径或完整网址）：', '设置链接', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    inputValue: item.url || ''
  })
    .then(({ value }) => { item.url = String(value || '').trim(); })
    .catch(() => {});
}

/**
 * 打开商品选择器（优先使用编辑器全局选择器，否则使用面板内弹窗），选择结果交给回调处理。
 * @param {Function} handler 接收所选 SKU 列表的回调
 */
function pickGoods(handler) {
  if (typeof openGoodsPicker === 'function') {
    openGoodsPicker((selected) => handler(Array.isArray(selected) ? selected : []), []);
    return;
  }
  pendingGoodsHandler = handler;
  tempSelectedGoods.value = [];
  showGoodsModal.value = true;
}

/** 确认面板内商品弹窗的选择结果 */
function confirmGoodsModal() {
  if (pendingGoodsHandler) pendingGoodsHandler(Array.isArray(tempSelectedGoods.value) ? tempSelectedGoods.value : []);
  pendingGoodsHandler = null;
  showGoodsModal.value = false;
}
</script>

<style lang="scss" scoped>
.panel-goods-card {
  .panel-section {
    margin-bottom: 20px;
    padding-bottom: 16px;
    border-bottom: 1px dashed #e2e8f0;
  }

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

  .panel-hint {
    font-size: 12px;
    line-height: 1.6;
    color: #94a3b8;
    margin-bottom: 10px;
  }

  .empty-tip {
    padding: 16px;
    font-size: 12px;
    color: #94a3b8;
    text-align: center;
    background: #f8fafc;
    border-radius: 6px;
    margin-bottom: 10px;
  }

  .slot-item {
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    padding: 10px;
    margin-bottom: 10px;
    background: #ffffff;
  }

  .slot-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 8px;

    .slot-name {
      font-size: 12px;
      font-weight: 600;
      color: #334155;
    }

    .slot-actions {
      display: flex;
      align-items: center;
    }
  }

  .slot-goods {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px;
    background: #f8fafc;
    border-radius: 6px;
    margin-bottom: 8px;

    .goods-thumb {
      width: 44px;
      height: 44px;
      flex: none;
      border-radius: 4px;
      overflow: hidden;
      background: #f1f5f9;

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    }

    .goods-info {
      flex: 1;
      min-width: 0;

      .goods-name {
        font-size: 12px;
        color: #1e293b;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .goods-price {
        font-size: 12px;
        color: #e11d48;
        margin-top: 2px;
      }
    }

    .goods-ops {
      display: flex;
      flex-direction: column;
      align-items: flex-end;

      .el-button + .el-button {
        margin-left: 0;
      }
    }
  }

  .select-goods-btn {
    width: 100%;
    margin-bottom: 8px;
  }

  .form-item {
    display: flex;
    flex-direction: column;
    gap: 4px;
    margin-bottom: 8px;

    &.flex-row {
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
    }

    .item-label {
      font-size: 12px;
      color: #64748b;
    }
  }

  .inline-hint {
    font-size: 12px;
    color: #94a3b8;
  }

  .link-row {
    display: flex;
    gap: 6px;
  }

  .add-slot-btn {
    width: 100%;
    border-style: dashed;
  }

  .switch-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px 12px;
    margin-bottom: 8px;
  }

  .switch-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 12px;
    color: #475569;
  }

  .mr-4 {
    margin-right: 4px;
  }
}
</style>
