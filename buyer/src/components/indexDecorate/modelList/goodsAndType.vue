<template>
  <section class="goods-type-wrapper">
    <div class="flex goods-type-line">
      <h2 class="goods-type-title">{{ paramData.options.title }}</h2>
      <div class="flex goods-type-labels" role="tablist" aria-label="商品分类标签">
        <button
          type="button"
          role="tab"
          :aria-selected="current === item.___index"
          :class="{ active: current === item.___index }"
          class="goods-type-item"
          v-for="(item, index) in paramData.options.labels"
          :key="index"
          @click="handleClickLabel(item, index)"
        >
          {{ item.label }}
        </button>
      </div>
    </div>
    <!-- 商品部分 -->
    <div class="only-goods-list flex-j-sb" v-if="paramData.options">
      <button
        type="button"
        class="only-goods-list-item"
        v-for="(item, index) in paramData.options.list.filter((client) => {
          return client.___index == current;
        })"
        :key="index"
        @click="linkTo(item.url)"
      >
        <div class="goods-img">
          <img :src="item.img" alt="" loading="lazy" decoding="async" />
        </div>
        <div>
          <div class="goods-name wes-2">{{ item.title }}</div>
          <div class="goods-desc">{{ item.desc }}</div>
        </div>
        <div class="goods-price">
          {{ $filters.unitPrice($filters.goodsDisplayPrice(item), "￥") }}
        </div>
        <!-- 查看 -->
        <div class="white-shadow" aria-hidden="true">
          <div class="search">去查看</div>
        </div>
      </button>
    </div>
  </section>
</template>

<script setup>
import { onMounted, ref } from "vue";

defineOptions({ name: "goods" });

const props = defineProps({
  paramData: {
    type: Object,
    default: () => ({}),
  },
});

const current = ref("");

onMounted(() => {
  current.value = props.paramData.options.labels[0].___index;
});

// 筛选出当前分类下的商品
function handleClickLabel(val, index) {
  current.value = index;
}
</script>

<style scoped lang="scss">
.white-shadow {
  width: 287px;
  height: 122px;
  border-radius: 0px 0px 10px 10px;
  opacity: 1;
  position: absolute;
  bottom: 0;
  left: 0;
  opacity: 0;
  display: flex;
  justify-content: center;
  transition: opacity 0.35s ease;
  align-items: center;
  background: linear-gradient(
    180deg,
    rgba(252, 252, 252, 0.58) -50%,
    #ffffff 99%
  );
}
.search {
  width: 143px;
  height: 45px;
  border-radius: 22.5px;
  opacity: 1;
  font-size: 20px;
  font-weight: normal;
  text-align: center;
  letter-spacing: 0px;
  line-height: 45px;
  color: #ffffff;
  background: $theme_color;
}
.only-goods-list{
  display: flex;
  flex-wrap: wrap;

}
.only-goods-list-item {
  display: block;
  border: none;
  padding: 30px 0 0;
  font-family: inherit;
  text-align: center;
  width: 287px;
  height: 343.7px;
  border-radius: 9.8px;
  opacity: 1;
  margin-bottom: 14.3px;
  cursor: pointer;
  background: #ffffff;
  transition: transform 0.4s ease, box-shadow 0.4s ease;
  box-shadow: 0px 1px 13px 0px #e5e5e5;
  position: relative;
  &:hover,
  &:focus-visible {
    transform: translateY(-5px);
    box-shadow: 0px 1px 14px 0px #c5c5c5;
    > .white-shadow {
      opacity: 1;
    }
    > .goods-img {
      > img {
        opacity: 0.8 !important;
      }
    }
  }
  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
  }
}
.goods-img {
  margin-bottom: 9.8px;
  text-align: center;
  > img {
    transition: opacity 0.4s ease;
    width: auto;
    max-height: 183px;
  }
}
.goods-name {
  font-size: 18px;

  font-weight: normal;
  line-height: 22px;
  text-align: center;
  letter-spacing: 0px;
  width: 200px;
  margin: 0 auto 12.4px auto;
  color: #333333;
  -webkit-text-stroke: #979797 0.7px; /* 浏览器可能不支持 */
}
.goods-desc {
  font-size: 14px;
  font-weight: normal;
  line-height: 17px;
  text-align: center;
  letter-spacing: 0px;
  margin-bottom: 12.4px;
  color: #666666;

  -webkit-text-stroke: #979797 0.7px; /* 浏览器可能不支持 */
}
.goods-price {
  font-size: 25.2px;
  font-weight: normal;
  line-height: 30px;
  text-align: center;
  letter-spacing: 0px;
  font-variant-numeric: tabular-nums;

  color: $theme_color;
  -webkit-text-stroke: #979797 0.7px; /* 浏览器可能不支持 */
}
.goods-type-line {
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
}
.goods-type-title {
  margin: 0;
  font-size: 31px;
  font-weight: normal;
  line-height: 37px;
  letter-spacing: 0px;

  color: #333333;
}
.active {
  color: $theme_color;
}
.goods-type-labels {
  font-size: 21px;
  font-weight: normal;
  line-height: 25px;
  letter-spacing: 0px;
}
.goods-type-item {
  margin-left: 28px;
  border: none;
  background: transparent;
  padding: 2px 4px;
  font: inherit;
  color: inherit;
  cursor: pointer;
  border-radius: 4px;

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .only-goods-list-item,
  .goods-img > img,
  .white-shadow {
    transition: none;
  }

  .only-goods-list-item:hover,
  .only-goods-list-item:focus-visible {
    transform: none;
  }
}
</style>
