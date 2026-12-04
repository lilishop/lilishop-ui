<template>
  <div class="model-carousel2">
    <div class="nav-body clearfix">
      <!-- 侧边导航 -->
      <div class="nav-side"></div>
      <div class="nav-content">
        <!-- 轮播图 -->
        <el-carousel height="470px" :interval="5000">
          <el-carousel-item v-for="(item, index) in data.options.list" :key="index">
            <div style="overflow: hidden">
              <img :src="item.img" alt="" width="590" height="470" :loading="index === 0 ? 'eager' : 'lazy'" decoding="async" />
            </div>
          </el-carousel-item>
        </el-carousel>
      </div>
      <div class="nav-content1">
        <el-carousel height="470px" :interval="5000">
          <el-carousel-item v-for="(item, index) in data.options.listRight" :key="index">
            <div class="mb_10">
              <img :src="item[0].img" alt="" width="190" height="150" loading="lazy" decoding="async" />
            </div>
            <div class="mb_10">
              <img :src="item[1].img" alt="" width="190" height="150" loading="lazy" decoding="async" />
            </div>
            <div>
              <img :src="item[2].img" alt="" width="190" height="150" loading="lazy" decoding="async" />
            </div>
          </el-carousel-item>
        </el-carousel>
      </div>
      <div class="nav-right">
        <div class="person-msg">
          <img :src="userInfo.face" v-if="userInfo.face" width="80" height="80" decoding="async" alt="" />
          <el-avatar v-else :size="80" class="mb_10"><el-icon aria-hidden="true"><User /></el-icon></el-avatar>
          <div>Hi，{{ $filters.secrecyMobile(userInfo.nickName || `欢迎来到${config.title}`) }}</div>
          <div v-if="userInfo.id">
            <el-button type="danger">会员中心</el-button>
          </div>
          <div v-else>
            <el-button type="danger">请登录</el-button>
          </div>
        </div>
        <div class="shop-msg">
          <div>
            <span>常见问题</span>
            <ul class="article-list">
              <li v-for="(article, index) in articleList" :key="index">
                <button type="button" class="article-link-btn ellipsis" :title="article.title" @click="goArticle(article.id)">
                  {{article.title}}
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { articleList as getArticleListApi } from '@/api/common.js'
import storage from '@/plugins/storage';
import { User } from '@element-plus/icons-vue';
import config from '@/config';

defineOptions({ name: 'modelCarousel2' })

defineProps(['data'])

const router = useRouter()

const userInfo = ref({}) // 用户信息
const articleList = ref([]) // 常见问题
const params = reactive({ // 请求常见问题参数
  pageNumber: 1,
  pageSize: 10,
  type: 'ANNOUNCEMENT',
  sort: 'sort'
})

function getArticleList () { // 获取常见问题列表
  getArticleListApi(params).then(res => {
    if (res.success) {
      articleList.value = res.result.records
    }
  })
}

function goArticle (id) { // 跳转文章详情
  router.push({
    path: '/article',
    query: {id}
  });
}

onMounted(() => {
  if (storage.getItem('userInfo')) userInfo.value = JSON.parse(storage.getItem('userInfo'));
  getArticleList()
})
</script>

<style scoped lang="scss">
.model-carousel2 {
  width: 1200px;
  height: 470px;
  overflow: hidden;
}

.nav-item li {
  float: left;
  font-size: 16px;
  font-weight: bold;
  margin-left: 30px;
}
.nav-item a {
  text-decoration: none;
  color: #555555;
}
.nav-item a:hover {
  color: $theme_color;
}
/*大的导航信息，包含导航，幻灯片等*/
.nav-body {
  width: 1200px;
  height: 470px;
  margin: 0px auto;
}
.nav-side {
  height: 100%;
  width: 200px;
  padding: 0px;
  color: #fff;
  float: left;
  background-color: #6e6568;
  line-height: 470px;
  text-align: center;
}

/*导航内容*/
.nav-content,.nav-content1 {
  width: 590px;
  height: 470px;
  overflow: hidden;
  float: left;
  position: relative;
  margin-left: 10px;
}
.nav-content1{
  width: 190px;
}
.nav-right {
  float: left;
  width: 190px;
  margin-left: 10px;
  .person-msg {
    display: flex;
    align-items: center;
    flex-direction: column;
    margin: 20px auto;

    button {
      height: 25px !important;
      margin-top: 10px;
    }

    .el-button--default {
      color: $theme_color;
      border-color: $theme_color;
    }

    img {
      margin-bottom: 10px;
      width: 80px;
      height: 80px;
      border-radius: 50%;
    }
  }
  .shop-msg {
    div {
      width: 100%;
      margin: 10px 27px;
      span {
        cursor: pointer;
        text-align: center;
        font-weight: bold;
        margin-left: 5px;
      }
      span:nth-child(1) {
        @include content_color($theme_color);
        margin-left: 0;
      }
      span:nth-child(2) {
        font-weight: normal;
      }
      span:nth-child(3):hover {
        color: $theme_color;
      }
    }
    ul {
      list-style: none;
      margin: 0;
      padding: 0;
      li {
        margin: 5px 0;
        width: 150px;
      }
      .article-link-btn {
        display: block;
        width: 100%;
        border: none;
        background: transparent;
        padding: 0;
        font-family: inherit;
        text-align: left;
        color: #606266;
        font-size: 12px;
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
    }
  }
}
</style>
