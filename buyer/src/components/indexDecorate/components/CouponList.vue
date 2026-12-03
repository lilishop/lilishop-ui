<template>
  <!-- 优惠券装修组件：展示后端可领取的免费券，领取走真实接口；无可领券时不渲染 -->
  <div
    v-if="coupons.length > 0"
    class="decor-coupon-list"
    :class="`skin-${options.skin || 'red'}`"
    :style="customStyle"
  >
    <div
      class="coupon-grid"
      :style="{ gridTemplateColumns: `repeat(${actualColumns}, 1fr)` }"
    >
      <div
        v-for="cp in coupons"
        :key="cp.id"
        class="coupon-card"
      >
        <div class="card-left">
          <div class="amount-wrap" v-if="cp.couponType === 'DISCOUNT'">
            <span class="amount">{{ cp.couponDiscount || cp.discount }}</span>
            <span class="symbol">折</span>
          </div>
          <div class="amount-wrap" v-else>
            <span class="symbol">￥</span>
            <span class="amount">{{ cp.price }}</span>
          </div>
          <span class="threshold">{{ thresholdText(cp) }}</span>
        </div>
        <div class="card-right">
          <span class="scope">{{ cp.couponName }}</span>
          <button
            type="button"
            class="claim-btn"
            :disabled="isFinished(cp) || claimingId === cp.id"
            @click="handleClaim(cp)"
          >
            {{ isFinished(cp) ? '已领完' : (claimingId === cp.id ? '领取中...' : '立即领取') }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';
import { Modal } from '@/utils/message';
import storage from '@/plugins/storage';
import { couponList, receiveCoupon } from '@/api/member.js';

const props = defineProps({
  options: {
    type: Object,
    default: () => ({})
  },
  componentStyle: {
    type: Object,
    default: () => ({})
  }
});

const route = useRoute();
const router = useRouter();

/** 后端返回的可领取免费券（与领券中心同一接口，getType=FREE） */
const coupons = ref([]);
/** 正在领取的券 ID，防止重复点击产生重复请求 */
const claimingId = ref('');
/** 请求序号，丢弃过期的列表响应 */
let couponRequest = 0;

const actualColumns = computed(() => {
  const baseCols = Number(props.options?.columns) || 4;
  const ratio = props.componentStyle?.widthRatio || '100%';
  if (ratio === '16.67%' || ratio === '16.6%' || ratio === '16.7%') {
    return 1;
  }
  if (ratio === '33.33%' || ratio === '33.3%') {
    return Math.min(baseCols, 2);
  }
  if (ratio === '50%') {
    return Math.min(baseCols, 2);
  }
  if (ratio === '66.67%' || ratio === '66.6%' || ratio === '66.7%') {
    return Math.min(baseCols, 3);
  }
  return baseCols;
});

const customStyle = computed(() => {
  const s = props.componentStyle || {};
  return {
    backgroundColor: s.backgroundColor || 'transparent',
    borderRadius: Array.isArray(s.radius)
      ? `${s.radius[0]}px ${s.radius[1]}px ${s.radius[2]}px ${s.radius[3]}px`
      : '0'
  };
});

/**
 * 拉取可领取的免费优惠券，数量按列数展示一行。
 * 装修配置中的演示券数据不再展示给买家，接口失败或无券时组件不渲染，避免出现无法领取的假券。
 */
async function fetchCoupons() {
  const version = ++couponRequest;
  try {
    const pageSize = Math.max(1, Number(props.options?.columns) || 4);
    const res = await couponList({ getType: 'FREE', pageNumber: 1, pageSize });
    if (version !== couponRequest) return;
    coupons.value = res?.success && Array.isArray(res.result?.records) ? res.result.records : [];
  } catch (error) {
    if (version === couponRequest) coupons.value = [];
  }
}

/**
 * 使用门槛文案，与领券中心保持一致
 * @param {Object} cp 优惠券
 * @returns {string} 门槛说明
 */
function thresholdText(cp) {
  const threshold = Number(cp.consumeThreshold);
  if (!threshold) return '无使用门槛';
  return `满${cp.consumeThreshold}元可用`;
}

/**
 * 发行量已领完（publishNum 为 0 表示不限量）
 * @param {Object} cp 优惠券
 * @returns {boolean} 是否已领完
 */
function isFinished(cp) {
  return Number(cp.publishNum) > 0 && Number(cp.receivedNum) >= Number(cp.publishNum);
}

/**
 * 领取优惠券：未登录引导登录；调用后端领取接口，只有接口返回成功才提示领取成功。
 * 领取资格、限领次数、库存均由后端校验，失败信息由请求拦截器统一提示。
 * @param {Object} cp 优惠券
 */
function handleClaim(cp) {
  if (isFinished(cp) || claimingId.value) return;
  const userInfo = storage.getItem('userInfo');
  let isLogin = false;
  try {
    isLogin = Boolean(userInfo && JSON.parse(userInfo).username);
  } catch (error) {
    isLogin = false;
  }
  if (!isLogin) {
    Modal.confirm({
      title: '温馨提示',
      content: '请登录后领取优惠券',
      okText: '立即登录',
      cancelText: '取消',
      onOk: () => {
        router.push({
          path: '/login',
          query: { rePath: route.path, query: JSON.stringify(route.query) }
        });
      }
    });
    return;
  }
  claimingId.value = cp.id;
  receiveCoupon(cp.id)
    .then((res) => {
      if (!res || !res.success) return;
      ElMessage.success('优惠券领取成功，可到“我的优惠券”查看');
      fetchCoupons();
    })
    .catch((err) => {
      console.warn('领取优惠券失败', err);
    })
    .finally(() => {
      claimingId.value = '';
    });
}

onMounted(() => {
  fetchCoupons();
});

watch(() => props.options?.columns, () => {
  fetchCoupons();
});
</script>

<style lang="scss" scoped>
.decor-coupon-list {
  width: 100%;

  .coupon-grid {
    display: grid;
    gap: 16px;

    .coupon-card {
      display: flex;
      height: 90px;
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
      transition: transform 0.2s;

      &:hover {
        transform: translateY(-2px);
      }

      .card-left {
        width: 120px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        color: #ffffff;
        padding: 8px;

        .amount-wrap {
          display: flex;
          align-items: baseline;

          .symbol { font-size: 14px; font-weight: 700; }
          .amount { font-size: 28px; font-weight: 800; }
        }

        .threshold {
          font-size: 11px;
          opacity: 0.9;
        }
      }

      .card-right {
        flex: 1;
        background: #ffffff;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        padding: 12px 14px;

        .scope {
          font-size: 13px;
          font-weight: 600;
          color: #1e293b;
        }

        .claim-btn {
          align-self: flex-start;
          padding: 4px 12px;
          border-radius: 14px;
          border: none;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: opacity 0.2s;

          &:hover { opacity: 0.85; }

          &:disabled {
            cursor: not-allowed;
            opacity: 0.5;
          }
        }
      }
    }
  }

  &.skin-red {
    .coupon-card .card-left { background: linear-gradient(135deg, #f43f5e, #e11d48); }
    .claim-btn { background: #ffe4e6; color: #e11d48; }
  }

  &.skin-dark {
    .coupon-card .card-left { background: linear-gradient(135deg, #334155, #0f172a); }
    .claim-btn { background: #f1f5f9; color: #0f172a; }
  }

  &.skin-gradient {
    .coupon-card .card-left { background: linear-gradient(135deg, #8b5cf6, #ec4899); }
    .claim-btn { background: #fdf2f8; color: #db2777; }
  }
}
</style>
