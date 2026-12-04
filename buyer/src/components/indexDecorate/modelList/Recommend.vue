<template>
  <div class="recommend">
    <div class="recommend-left">
      <div class="head-recommend" :style="{ background: msgLeft.bgColor }">
        <span>{{ msgLeft.title }}</span>
        <button type="button" class="head-more-btn hover-pointer" @click="linkTo(msgLeft.url)">{{ msgLeft.secondTitle }}&gt;</button>
      </div>
      <div class="content-left">
        <div>
          <button
            type="button"
            class="featured-img-btn hover-pointer"
            :aria-label="'查看 ' + (msgLeft.list[0].name || '推荐商品')"
            @click="linkTo(msgLeft.list[0].url)"
          >
            <img :src="msgLeft.list[0].img" loading="lazy" decoding="async" width="160" height="160" alt="" />
          </button>
          <div class="margin-left">{{ msgLeft.list[0].name }}</div>
          <div class="margin-left">{{ msgLeft.list[0].describe }}</div>
          <el-button
            size="small"
            :style="{ background: msgLeft.bgColor }"
            @click="linkTo(msgLeft.list[0].url)"
            class="fz_12 view-btn"
            >点击查看</el-button
          >
        </div>
        <div>
          <template v-for="(item, index) in msgLeft.list">
            <button type="button" v-if="index != 0" :key="index" @click="linkTo(item.url)" class="left-sub-card hover-pointer">
              <img :src="item.img" loading="lazy" decoding="async" width="80" height="80" alt="" />
              <div>
                <div>{{ item.name }}</div>
                <div>{{ item.describe }}</div>
              </div>
            </button>
          </template>
        </div>
      </div>
    </div>

    <div class="recommend-right">
      <div class="head-recommend" :style="{ background: msgRight.bgColor }">
        <span>{{ msgRight.title }}</span>
        <button type="button" @click="linkTo(msgRight.url)" class="head-more-btn hover-pointer"
          >{{ msgRight.secondTitle }}&gt;</button>
      </div>
      <div class="content-right">
        <button
          type="button"
          v-for="(item, index) in msgRight.list"
          :key="index"
          @click="linkTo(item.url)"
          class="right-grid-card hover-pointer"
        >
          <div class="right-item">
            <div>
              <span :style="{ background: msgRight.bgColor }">{{item.name}}</span>
              <span>{{ item.describe }}</span>
            </div>
            <div class="right-img">
              <img :src="item.img" loading="lazy" decoding="async" alt="" />
            </div>
          </div>
        </button>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref } from 'vue';

const props = defineProps({
  data: {
    type: Object,
    default: () => ({})
  }
});

const msgLeft = ref(props.data.options.contentLeft); // 左侧数据
const msgRight = ref(props.data.options.contentRight); // 右侧数据
</script>
<style lang="scss" scoped>
.recommend {
  display: flex;
  justify-content: space-between;
  .recommend-left {
    width: 595px;
    .content-left {
      display: flex;
      align-items: stretch;
      padding-top: 10px;
      font-size: 12px;
      box-sizing: content-box;
      > div:nth-child(1) {
        width: 189px;
        border-right: 1px solid #eee;
        height: 360px;
        display: flex;
        flex-direction: column;
        box-sizing: border-box;
        .featured-img-btn {
          border: none;
          background: transparent;
          padding: 0;
          margin: 40px 0 0 15px;
          align-self: flex-start;
          line-height: 0;
          cursor: pointer;

          &:focus-visible {
            outline: 2px solid $theme_color;
            outline-offset: 2px;
          }
        }
        .margin-left {
          margin-left: 15px;
          width: 145px;
        }
        div:nth-of-type(1) {
          font-weight: bold;
          border-top: 1px solid #eee;
          padding-top: 10px;
          padding-bottom: 10px;
        }
        div:nth-of-type(2) {
          color: #606266;
        }
        .view-btn {
          align-self: center;
          width: 145px;
          margin-top: auto;
          margin-bottom: 15px;
          color: #fff;
        }
      }
      > div:nth-child(2) {
        width: 405px;
        height: 360px;
        display: flex;
        flex-wrap: wrap;
        align-content: flex-start;
        box-sizing: border-box;
        > .left-sub-card {
          display: flex;
          align-items: center;
          width: 200px;
          height: 120px;
          border: none;
          background: transparent;
          padding: 0;
          font: inherit;
          color: inherit;
          text-align: left;
          cursor: pointer;

          &:focus-visible {
            outline: 2px solid $theme_color;
            outline-offset: -2px;
          }

          img {
            margin: 0 10px;
          }
          > div:nth-child(2) {
            :nth-child(2) {
              color: #449dae;
            }
          }
        }
      }
    }
  }

  .recommend-right {
    width: 595px;

    .head-recommend {
      background: #a25684;
    }
    .content-right {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      grid-template-rows: repeat(2, 1fr);
      height: 360px;
      padding-top: 10px;
      box-sizing: content-box;

      > .right-grid-card {
        display: block;
        width: 100%;
        height: 100%;
        text-align: center;
        padding: 0;
        background: transparent;
        font: inherit;
        color: inherit;
        border-style: solid;
        border-color: #eee;
        border-width: 0;
        border-right-width: 1px;
        border-bottom-width: 1px;
        box-sizing: border-box;
        cursor: pointer;

        &:focus-visible {
          outline: 2px solid $theme_color;
          outline-offset: -2px;
        }

        &:nth-child(2n) {
          border-right: none;
        }

        &:nth-child(n + 3) {
          border-bottom: none;
        }

        .right-item {
          border-bottom: none;
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 100%;
          margin: 0;
          padding: 10px 15px;
          font-size: 12px;
          box-sizing: border-box;

          > div:nth-child(1) {
            flex: 1;
            min-width: 0;
            margin-top: 0;
            text-align: left;

            span:nth-child(1) {
              color: #fff;
              border-radius: 10px;
              padding: 0 5px;
              background-color: #a25684;
              display: block;
              max-width: 120px;
              overflow: hidden;
              white-space: nowrap;
              margin: 0 0 10px;
            }

            span:nth-child(2) {
              font-size: 12px;
              color: #666;
              display: block;
            }
          }

          .right-img {
            width: 100px;
            height: 100px;
            flex-shrink: 0;
            text-align: center;
            margin: 0;

            img {
              max-height: 100px;
              max-width: 100px;
            }
          }
        }
      }
    }
  }

  .head-recommend {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 50px;
    padding: 0 10px;
    background: #449dae;
    color: #fff;
    span:nth-child(1) {
      font-size: 20px;
    }
    .head-more-btn {
      border: none;
      background: transparent;
      padding: 2px 4px;
      font-family: inherit;
      font-size: 12px;
      color: #fff;
      cursor: pointer;
      border-radius: 3px;

      &:focus-visible {
        outline: 2px solid #fff;
        outline-offset: 2px;
      }
    }
  }
}
</style>
