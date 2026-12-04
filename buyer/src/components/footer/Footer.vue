<template>
  <div>
    <footer class="footer">
      <div class="clearfix"></div>
      <div class="icon-row">
        <div class="footer-icon flex flex-a-c">
          <span class="footer-icon-child" aria-hidden="true">多</span>
          <span class="footer-icon-text">品类齐全，轻松购物</span>
        </div>
        <div class="footer-icon flex flex-a-c">
          <span class="footer-icon-child footer-icon-child-2" aria-hidden="true">快</span>
          <span class="footer-icon-text">多仓直发，极速配送</span>
        </div>
        <div class="footer-icon flex flex-a-c">
          <span class="footer-icon-child footer-icon-child-3" aria-hidden="true">好</span>
          <span class="footer-icon-text">正品行货，精致服务</span>
        </div>
        <div class="footer-icon flex flex-a-c">
          <span class="footer-icon-child footer-icon-child-4" aria-hidden="true">省</span>
          <span class="footer-icon-text">天天低价，畅选无忧</span>
        </div>
      </div>
      <div class="service-intro">
        <nav class="servece-type" aria-label="帮助中心导航">
          <div class="servece-type-info" v-for="(guide, index) in guideArr" :key="index">
            <ul>
              <li v-for="(item, itemIndex) in guide" :key="itemIndex">
                <button type="button" class="footer-link-btn" @click="goArticle">{{item}}</button>
              </li>
            </ul>
          </div>
        </nav>
        <div class="clearfix"></div>
        <nav class="friend-link flex" aria-label="站内信息链接">
          <div class="friend-link-item">
            <ul>
              <li v-for="(link, index) in moreLink" :key="index">
                <button type="button" class="link-item footer-link-btn" :class="{'link-last-item': index === 4}" @click="goArticle">{{link}}</button>
              </li>

            </ul>

          </div>

          </nav>
        <div class="information footer-bottmom">
          <div class="icp">
            <div v-if="icp" class="footer-bottmom">
              <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer">
                {{icp}}
              </a>
            </div>
          </div>
          <a v-if="companyName" class="flex company-link" :href="companyUrl || undefined">
            <img class="zhizhao" src="@/assets/images/zhizhao.jpg" alt="" width="20" height="20" loading="lazy" decoding="async" />{{companyName}}
          </a>
        </div>

        <div class="clearfix"></div>
        <div class="copyright">
          <p>Copyright © {{year}} {{copyrightOwner}}</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useSiteSettings } from '@/composables/useSiteSettings'

defineOptions({ name: 'Footer' })

const router = useRouter()
const { companyName, companyUrl, icp, copyrightOwner } = useSiteSettings()

const guideArr = ref([
  // 导航链接
  ["购物指南", "购物流程", "会员介绍", "生活旅行", "常见问题"],
  ["配送方式", "上门自提", "配送查询", "收取标准", "物流规则"],
  ["支付方式", "在线支付", "公司转账", "余额支付", "积分支付"],
  ["售后服务", "售后政策", "退款说明", "返修/退货", "取消订单"],
])
const moreLink = ref(["关于我们", "联系我们", "联系客服", "商家帮助", "隐私政策"]) // 更多链接
const year = ref(new Date().getFullYear()) // 当前年份

function goArticle() {
  // 跳转文章页
  router.push("/article")
}
</script>

<style scoped lang="scss">
/*****************************底 部 开 始*****************************/
.footer {
  width: 100%;
  height: 370px;
  background: #FFFFFF;
}
.icon-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 1056px;
  height: 71px;
  margin: 0 auto;
}
.footer-icon {
  float: left;
}
.footer-icon-child {
  overflow: hidden;
  width: 36.4px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18.2px;
  font-weight: normal;
  color: #333;
  height: 36.4px;
  border: 1.4px solid #CECECE;
  border-radius: 50%;
}

.icp {
  margin-right: 30px !important;
  >*{
    margin: 0 4px;
  }
  flex-direction: column;
}
.flex{
  display: flex;
  align-items: center;
  >img{
    margin-right: 4px;
  }
}
.footer-icon-text {
  margin-left: 11px;
  font-size: 16px;

  font-weight: normal;

  text-align: center;
}
.service-intro {
  width: 100%;
  border-top: 1px solid $border_color;
}
.servece-type {
  width: 952px;
  margin: 22px auto 10px auto;
  display: flex;
  flex-direction: row;
  justify-content: space-between;

}
.servece-type-info{

}
.servece-type-info ul {
  list-style: none;
}
.servece-type-info li {
  font-size: 12px;
  font-weight: normal;
  line-height: 15px;
  text-align: center;
  margin-bottom: 13px;
  color: #333;
}

.servece-type-info li:first-child {
  font-size: 14.82px;
  font-weight: normal;
  line-height: 18px;

  letter-spacing: 0px;
  margin-bottom: 17px;
  color: #333333;
}

.footer-link-btn {
  border: none;
  background: transparent;
  padding: 0;
  font: inherit;
  color: inherit;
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

.friend-link {
  display: flex;
  align-items: flex-start;
  justify-content: center;
  width: 908px;
  padding: 10px 0;
  margin: 0px auto;
  border-top: 1px solid $border_color;
}
.information {
  margin-top: 23px;
  margin-bottom: 21px;
  display: flex;
  justify-content: center;

}
a{
  color: #3457FF;
  border-radius: 3px;

  &:focus-visible {
    outline: 2px solid #3457FF;
    outline-offset: 2px;
  }
}
.zhizhao {
  width: 20px;
  height: 20px;
  border-radius: 50%;
}
.friend-link-item ul {
  list-style: none;
}
.friend-link-item li {
  padding: 5px 0px;
  float: left;
  margin-right: 59px;
  font-weight: normal;
  line-height: 13px;
  color: #333333;
}



.link-item {
  padding: 0px 8px;
  cursor: pointer;

}
.link-last-item {
  border: none;
}
.copyright {
  width: 100%;
  text-align: center;
  height:25px;
  opacity: 1;
  margin-bottom: 12px;
  font-size: 12px;
  font-weight: normal;
  line-height: 13px;

  letter-spacing: 0px;

  color: #606266;
}

.footer-icon-text {
  @include title_color($light_title_color);
}
.copyright,
.friend-link,
.servece-type-info {
  @include sub_color($light_sub_color);
}
/*****************************底 部 结 束*****************************/
</style>
