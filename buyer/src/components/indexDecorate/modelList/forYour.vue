<template>
  <section class="model" v-if="data">
    <h2 class="for-your">{{ data.options.title }}</h2>
    <div class="flex card">
      <button
        type="button"
        class="left hover-pointer"
        :aria-label="data.options.title ? `查看 ${data.options.title} 推荐` : '查看专题推荐'"
        @click="linkTo(data.options.data.image.url)"
      >
        <img :src="data.options.data.image.src" loading="lazy" decoding="async" alt="" />
      </button>
      <div class="right flex">
        <!-- 商品区 -->
        <div class="for-your-goods-list">
          <button
            type="button"
            class="for-your-goods-item"
            :key="index"
            v-for="(item, index) in data.options.data.list"
            @click="linkTo(item.url)"
          >
            <div>
              <div class="goods-name">{{ item.title }}</div>
              <div class="goods-desc">{{ item.desc }}</div>
            </div>
            <img class="goods-img" :src="item.img" loading="lazy" decoding="async" alt="" />
          </button>
        </div>
        <!-- 热卖区 -->
        <div class="hot-list">
          <h3 class="hot-title">{{ data.options.data.hot.title }}</h3>
          <button
            type="button"
            class="hot-item flex flex-a-c"
            v-for="(item, index) in data.options.data.hot.list"
            :key="index"
            @click="linkTo(item.url)"
          >
            <img :src="item.img" loading="lazy" decoding="async" alt="" />
            <div class="hot-goods">
              <div class="hot-goods-title">{{ item.title }}</div>
              <div>
                <div class="hot-price">￥{{ $filters.unitPrice(item.price) }}</div>
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

defineOptions({ name: 'forYour' })

defineProps({
  data: {
    type: Object,
    default: () => ({}),
  },
})

const current = ref('')
</script>

<style scoped lang="scss">
.for-your-goods-list {
  display: flex;
  flex: 0 0 558px;
  width: 558px;
  flex-wrap: wrap;
  column-gap: 0;
}
.for-your-goods-item {
  flex: 0 0 278px;
  width: 278px;
  height: 277px;
  min-width: 0;
  padding: 0;
  border: 0;
  background: transparent;
  font: inherit;
  text-align: center;
  box-sizing: border-box;
  cursor: pointer;
  border-right: 1.4px solid #e2e2e2;
  &:nth-of-type(3) {
    border-top: 1.4px solid #e2e2e2;
  }
  &:nth-of-type(4) {
    border-top: 1.4px solid #e2e2e2;
  }
  &:hover {
    .goods-name,
    .goods-desc {
      color: $theme_color;
    }
  }
  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: -2px;
  }
}


.goods-name {
  margin-top: 23px;
  font-size: 25px;
  font-weight: normal;
  line-height: 30px;
  text-align: center;
  letter-spacing: 0px;

  color: #333333;
}
.goods-img {
  display: block;
  width: 190px;
  height: 156px;
  margin: 19px auto 0;
  border-radius: 10px;
  object-fit: contain;
}
.goods-desc {
  font-size: 14px;
  font-weight: normal;
  line-height: 17px;
  text-align: center;
  margin-top: 11px;
  letter-spacing: 0px;

  color: #333333;
}
.for-your {
  margin: 0 0 32px;
  font-size: 35px;
  font-weight: normal;
  line-height: 42px;
  text-align: center;
  letter-spacing: 0px;

  color: #333333;
}

.card,
.right-card {
  opacity: 1;
  background: #ffffff;
  border-radius: 10px;
  position: relative;
  overflow: hidden;
  flex-shrink: 0;
  box-shadow: 0px 1px 13px 0px #E5E5E5;

  &:hover {
    .setup-box {
      display: block;
    }
  }
}

.modal-tab-bar {
  > .flex {
    align-items: center;
    margin: 10px 0;
  }
}

.draggable {
  > .flex {
    align-items: center;
  }
}
.left {
  flex: 0 0 346px;
  width: 346px;
  height: 554px;
  padding: 0;
  border: 0;
  background: transparent;
  border-radius: 9.8px 0px 0px 9.8px;
  overflow: hidden;
  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: -2px;
  }
  > img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}
.right {
  flex: 0 0 839px;
  width: 839px;
  height: 554px;
  border-radius: 0px 9.8px 9.8px 0px;
  overflow: hidden;
}
.hot-list {
  flex: 0 0 279px;
  width: 279px;
}
.hot-title {
  margin: 0 0 0 25px;
  line-height: 63px;
  font-size: 17px;
  font-weight: normal;

  letter-spacing: 0px;
  color: #333333;
  height: 63px;
}
.hot-item {
  width: 100%;
  border: 0;
  background: transparent;
  font: inherit;
  text-align: left;
  cursor: pointer;
  box-sizing: border-box;
  border-top: 1.4px solid #e2e2e2;
  height: 122px;
  padding:0 14px;
  align-items: center;
  &:hover {
    > .hot-goods {
      > .hot-goods-title {
        color: $theme_color;
      }
    }
  }
  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: -2px;
  }

  > img {
    flex-shrink: 0;
    display: block;
    width: 76.3px;
    height: 77.7px;
    object-fit: contain;
  }
}
.hot-goods {
  margin-left: 14px;
}
.hot-goods-title {
  font-size: 13px;
  font-weight: normal;
  line-height: 16px;
  letter-spacing: 0px;

  color: #333333;
}
.hot-price {
  margin-top: 10.3px;
  font-size: 24px;
  font-weight: normal;
  line-height: 29px;
  letter-spacing: 0px;
  font-variant-numeric: tabular-nums;

  color: $theme_color;
}
</style>
