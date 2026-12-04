<template>
  <div class="model-item" v-if="element && element.key">
    <!-- 轮播图模块，包括个人信息，快捷导航模块 -->
    <template v-if="element.type == 'carousel'">
      <div class="carousel-wrap mb_20">
        <model-carousel :key="element.key" :data="element"></model-carousel>
      </div>
    </template>
    <template v-if="element.type == 'carousel1'">
      <model-carousel1 :data="element" class="mb_20"></model-carousel1>
    </template>
    <template v-if="element.type == 'carousel2'">
      <model-carousel2
        :data="element"
        class="mb_20 width_1200_auto"
      ></model-carousel2>
    </template>
    <!-- 热门广告 -->
    <template v-if="element.type == 'hotAdvert'">
      <div class="hot-advert mb_20 width_1200_auto">
        <div class="hot-advert-banner">
          <button
            type="button"
            class="advert-img-btn"
            aria-label="查看热门活动"
            @click="linkTo(element.options.list[0].url)"
          >
            <img
              class="hover-pointer"
              :src="element.options.list[0].img"
              loading="lazy"
              decoding="async"
              alt=""
            />
          </button>
        </div>
        <ul class="advert-list">
          <template v-for="(item, index) in element.options.list" :key="index">
            <li v-if="index !== 0">
              <button
                type="button"
                class="advert-card-btn hover-pointer"
                aria-label="查看热门活动"
                @click="linkTo(item.url)"
              >
                <img :src="item.img" loading="lazy" decoding="async" alt="" />
              </button>
            </li>
          </template>
        </ul>
      </div>
    </template>
    <!-- 限时秒杀 待完善 -->
    <template v-if="element.type == 'seckill' && element.options?.list?.length">
      <seckill :data="element" class="mb_20 width_1200_auto"></seckill>
    </template>
    <!-- 折扣广告 -->
    <template v-if="element.type == 'discountAdvert'">
      <div class="discountAdvert-wrap width_1200_auto mb_20">
        <div
          class="discountAdvert"
          :style="{
            backgroundImage: 'url(' + decorateImg + ')',
          }"
        >
          <div>
            <button
              type="button"
              class="discount-img-btn hover-pointer"
              aria-label="查看折扣分类活动"
              v-for="(item, index) in element.options.classification"
              :key="index"
              @click="linkTo(item.url)"
            >
              <img
                :src="item.img"
                width="190"
                height="210"
                loading="lazy"
                decoding="async"
                alt=""
              />
            </button>
          </div>
          <div>
            <button
              type="button"
              class="discount-img-btn hover-pointer"
              aria-label="查看品牌折扣活动"
              v-for="(item, index) in element.options.brandList"
              :key="'discount' + index"
              @click="linkTo(item.url)"
            >
              <img
                :src="item.img"
                width="240"
                height="105"
                loading="lazy"
                decoding="async"
                alt=""
              />
            </button>
          </div>
        </div>
      </div>
    </template>

    <!-- 好货推荐 -->
    <template v-if="element.type == 'recommend'">
      <recommend :data="element" class="mb_20 width_1200_auto"></recommend>
    </template>

    <!-- 一行三列 -->
    <template v-if="element.type == 'oneRowThreeColumns'">
      <oneRowThreeColumns :data="element" class="mb_20 width_1200_auto"></oneRowThreeColumns>
    </template>
    <!-- 商品模块 -->
    <template v-if="element.type == 'goodsType'">
      <goodsAndType :paramData="element" class="mb_20 width_1200_auto"></goodsAndType>
    </template>
    <!-- 商品模块 -->
    <template v-if="element.type == 'onlyGoodsModel'">
      <onlyGoodsModel :data="element" class="mb_20 width_1200_auto"></onlyGoodsModel>
    </template>
    <!-- 混合模块 -->
    <template v-if="element.type == 'mixModel'">
      <mixModel :data="element" class="mb_20 width_1200_auto"></mixModel>
    </template>
    <!-- 混合模块 -->
    <template v-if="element.type == 'forYour'">
      <forYour :data="element" class="mb_20 width_1200_auto"></forYour>
    </template>
    <!-- 新品排行 -->
    <template v-if="element.type == 'newGoodsSort'">
      <new-goods-sort
        :data="element"
        class="mb_20 width_1200_auto"
      ></new-goods-sort>
    </template>
    <!-- 首页广告 -->
    <template v-if="element.type == 'firstAdvert'">
      <first-page-advert
        :data="element"
        class="mb_20 width_1200_auto"
      ></first-page-advert>
    </template>
    <!-- 横幅广告 -->
    <template v-if="element.type == 'bannerAdvert' && element.options.img">
      <button
        type="button"
        class="horizontal-advert width_1200_auto mb_20 hover-pointer"
        aria-label="查看横幅广告"
        @click="linkTo(element.options.url)"
      >
        <img class="bannerAd" :src="element.options.img" loading="lazy" decoding="async" alt="" />
      </button>
    </template>
    <template v-if="element.type == 'notEnough'"
        >
      <not-enough
        :data="element"
        class="mb_20 width_1200_auto"
      ></not-enough>
    </template>
  </div>
</template>

<script setup>
import { ref } from "vue";
import ModelCarousel from "./modelList/Carousel.vue";
import ModelCarousel1 from "./modelList/Carousel1.vue";
import ModelCarousel2 from "./modelList/Carousel2.vue";
import FirstPageAdvert from "./modelList/FirstPageAdvert.vue";
import NewGoodsSort from "./modelList/NewGoodsSort.vue";
import Recommend from "./modelList/Recommend.vue";
import NotEnough from "./modelList/NotEnough.vue";
import Seckill from "./modelList/Seckill.vue";
import oneRowThreeColumns from "./modelList/oneRowThreeColumns.vue";
import goodsAndType from "./modelList/goodsAndType.vue";
import onlyGoodsModel from "./modelList/onlyGoodsModel.vue";
import mixModel from "./modelList/mixModel.vue";
import forYour from "./modelList/forYour.vue";
import decorateImgUrl from "@/assets/images/decorate.png";

defineOptions({ name: "modelFormItem" });

defineProps(["element", "select", "index", "data"]);

const decorateImg = ref(decorateImgUrl);
const showModal = ref(false); // 控制模态框显隐
const selected = ref({}); // 已选数据
</script>
<style lang="scss" scoped>
.model-item {
  position: relative;
  margin-bottom: 10px;
  width: 100%;
  box-sizing: border-box;
}
.carousel-wrap {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  box-sizing: border-box;
  overflow: hidden;
}
/** 横幅广告 */
.horizontal-advert {
  display: block;
  width: 100%;
  max-width: 1200px;
  border: none;
  background: transparent;
  padding: 0;
  overflow: hidden;
  border-radius: 10px;
  line-height: 0;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
  }
}
.bannerAd {
  display: block;
  width: 100%;
  height: auto;
  max-height: 166px;
  object-fit: cover;
}
/** 热门广告 */
.hot-advert {
  width: 1200px;
  max-width: 100%;
  overflow: hidden;

  .hot-advert-banner {
    line-height: 0;

    .advert-img-btn {
      display: block;
      width: 100%;
      border: none;
      background: transparent;
      padding: 0;
      cursor: pointer;

      &:focus-visible {
        outline: 2px solid $theme_color;
        outline-offset: -2px;
      }
    }

    img {
      display: block;
      width: 100%;
      height: auto;
    }
  }
}
.advert-list {
  width: 100%;
  margin: 0;
  padding: 10px;
  list-style: none;
  box-sizing: border-box;
  background: $theme_color;
  height: 210px;
  display: flex;
  gap: 10px;
  align-items: center;
  > li {
    flex: 1 1 0;
    min-width: 0;
    .advert-card-btn {
      display: block;
      width: 100%;
      border: none;
      background: transparent;
      padding: 0;
      border-radius: 10px;
      cursor: pointer;

      &:focus-visible {
        outline: 2px solid #fff;
        outline-offset: 2px;
      }
    }
    img {
      display: block;
      width: 100%;
      height: 190px;
      cursor: pointer;
      border-radius: 10px;
      transition: transform 150ms ease-in-out, box-shadow 150ms ease-in-out;
      &:hover {
        transform: translateY(-3px);
        box-shadow: rgba(0, 0, 0, 0.4) 0px 5px 20px 0px;
      }
    }
  }
}

/** 折扣广告 */
.discountAdvert-wrap {
  width: 1200px;
  position: relative;
  overflow: visible;
}
.discountAdvert {
  width: 1300px;
  height: 585px;
  margin-left: -100px;
  box-sizing: border-box;
  background-repeat: no-repeat;
  background-size: 1300px 585px;
  background-position: left top;
  position: relative;
  .discount-img-btn {
    border: none;
    background: transparent;
    padding: 0;
    line-height: 0;
    cursor: pointer;

    &:focus-visible {
      outline: 2px solid #fff;
      outline-offset: 2px;
    }

    img {
      display: block;
    }
  }

  > div {
    padding-left: 295px;
    display: flex;
    flex-wrap: wrap;
    box-sizing: border-box;
    &:nth-child(1) .discount-img-btn {
      margin: 10px 10px 0 0;
      img {
        transition: transform 150ms ease-in-out, box-shadow 150ms ease-in-out;
      }
      &:hover img {
        box-shadow: 0 5px 12px 0 rgba(0, 0, 0, 0.4);
        transform: translateY(-2px);
      }
    }
    &:nth-child(2) {
      margin-top: 10px;
      .discount-img-btn {
        margin: 0 10px 0 0;
        img {
          transition: transform 150ms ease-in-out, box-shadow 150ms ease-in-out;
        }
        &:hover img {
          box-shadow: 0 5px 12px 0 rgba(0, 0, 0, 0.4);
          transform: translateY(-2px);
        }
      }
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .advert-list > li img,
  .discountAdvert > div .discount-img-btn img {
    transition: none;
  }

  .advert-list > li img:hover,
  .discountAdvert > div .discount-img-btn:hover img {
    transform: none;
  }
}

</style>
