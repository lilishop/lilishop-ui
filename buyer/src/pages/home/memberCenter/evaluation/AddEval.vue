<template>
  <div class="add-eval">
    <UserCenterLayout>
      <div class="title">
      <p>
        <span class="color999">订单号：</span><span>{{$route.query.sn}}</span>
        <span class="color999 ml_20" v-if="order.order">{{order.order.paymentTime}}</span>
      </p>
      </div>
    <!-- 物流评分、服务评分 -->
    <div class="delivery-rate">
      <div class="fontsize_16">物流服务评价：</div>
      <div class="color999 rate-list">
        <span class="rate-item">物流评价：<el-rate v-model="form.deliveryScore" :colors="rateThemeColors" class="theme-rate" /></span>
        <span class="rate-item">服务评价：<el-rate v-model="form.serviceScore" :colors="rateThemeColors" class="theme-rate" /></span>
        <span class="rate-item">描述评价：<el-rate v-model="form.descriptionScore" :colors="rateThemeColors" class="theme-rate" /></span>
      </div>
    </div>
    <!-- 添加订单评价  左侧商品详情  右侧评价框 -->
    <ul class="goods-eval">
      <li >
        <div class="goods-con">
          <button type="button" class="goods-link-btn" @click="goGoodsDetail(orderGoods.skuId, orderGoods.goodsId)">
            <img :src="orderGoods.image" width="100" height="100" loading="lazy" decoding="async" alt="">
            <span class="goods-link-name">{{orderGoods.goodsName}}</span>
          </button>
          <p class="goods-price-text">{{ $filters.unitPrice(orderGoods.goodsPrice, '￥') }}</p>
        </div>

        <div class="eval-con">
          <div class="goods-grade-row">
            <span class="color999 goods-grade-label">商品评价：</span>
            <el-radio-group v-model="orderGoods.grade">
              <el-radio-button value="GOOD">好评</el-radio-button>
              <el-radio-button value="MODERATE">中评</el-radio-button>
              <el-radio-button value="WORSE">差评</el-radio-button>
            </el-radio-group>
          </div>
          <div>
            <el-input type="textarea" maxlength="500" show-word-limit :rows="4" aria-label="商品评价内容" placeholder="请输入商品评价内容" v-model="orderGoods.content" />
          </div>
          <div class="upload-section">
            <div class="upload-row">
              <div class="demo-upload-list" v-for="(img, index) in orderGoods.uploadList" :key="index">
                <img :src="img" width="60" height="60" loading="lazy" decoding="async" alt="">
                <div class="demo-upload-list-cover">
                  <button type="button" class="upload-action-btn" aria-label="预览评价图片" @click="handleView(img)"><el-icon aria-hidden="true"><View /></el-icon></button>
                  <button type="button" class="upload-action-btn" aria-label="删除评价图片" @click="handleRemove(index)"><el-icon aria-hidden="true"><Delete /></el-icon></button>
                </div>
              </div>
              <el-upload
                class="upload-trigger"
                :show-file-list="false"
                :on-success="handleSuccess"
                :before-upload="handleBeforeUpload"
                :format="['jpg','jpeg','png']"
                :action="action"
                :headers="accessToken"
              >
                <button type="button" class="hover-pointer icon-upload" aria-label="上传评价图片">
                  <el-icon :size="20" aria-hidden="true"><Camera /></el-icon>
                </button>
              </el-upload>
            </div>
            <div class="describe">上传评价图片，最多9张</div>
          </div>
        </div>
      </li>
    </ul>
    <div class="submit-row">
      <el-button type="primary" :loading="loading" @click="save">发表</el-button>
    </div>
    <el-dialog title="图片预览" v-model="visible">
        <img :src="previewImage" alt="评价图片预览" loading="lazy" decoding="async" v-if="visible" style="width: 100%">
    </el-dialog>
    </UserCenterLayout>
  </div>
</template>
<script setup>
import { getCurrentInstance, onMounted, reactive, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { Message, Notice } from "@/utils/message";
import { Camera, Delete, View } from '@element-plus/icons-vue';
import { orderDetail } from '@/api/order.js';
import { addEvaluation } from '@/api/member.js';
import { buyerUrl } from '@/plugins/request.js';
import storage from '@/plugins/storage';

const route = useRoute();
const router = useRouter();
const instance = getCurrentInstance();

const order = ref({}); // 订单详情
const orderGoods = ref({}); // 订单商品
const form = reactive({ // 评分展示
  deliveryScore: 5,
  serviceScore: 5,
  descriptionScore: 5
}); // 表单
const visible = ref(false); // 图片预览
const action = buyerUrl + '/buyer/common/upload/file'; // 上传地址
const accessToken = reactive({}); // 验证token
const previewImage = ref(''); // 预览图片地址
const loading = ref(false); // 提交加载状态
// el-rate SVG 通过 colors 写入 fill-color，跟随平台主题色
const rateThemeColors = ['var(--theme-color)', 'var(--theme-color)', 'var(--theme-color)'];

function getOrderDetail () { // 获取订单详情
  orderDetail(route.query.sn).then(res => {
    order.value = res.result
    orderGoods.value = res.result.orderItems[route.query.index]
    orderGoods.value['grade'] = 'GOOD'
    orderGoods.value.uploadList = []
  })
}

function save () { // 保存评价
  if (!form.serviceScore || !form.deliveryScore) {
    Message.warning('物流服务评价不能为空')
    return false;
  }

  if (!form.descriptionScore) {
    Message.warning('描述评价不能为空')
    return false;
  }

  if (!orderGoods.value.content || !String(orderGoods.value.content).trim()) {
    Message.warning('评论内容不能为空')
    return false;
  }

  loading.value = true;
  let goods = orderGoods.value
  let params = {
    goodsId: goods.goodsId,
    orderItemSn: goods.sn,
    skuId: goods.skuId,
    descriptionScore: form.descriptionScore,
    serviceScore: form.serviceScore,
    deliveryScore: form.deliveryScore,
    grade: goods.grade,
    content: goods.content.trim(),
    images: goods.uploadList.length ? goods.uploadList.join(',') : ''
  }
  addEvaluation(params).then(res => {
    loading.value = false
    if (res.success) {
      Message.success('评价成功')
      router.push('/home/CommentList')
    } else {
      Message.error(res.message || '评价失败，请稍后重试')
    }
  }).catch((err) => {
    loading.value = false;
    Message.error(err?.message || '评价失败，请稍后重试')
  })
}

function goGoodsDetail (skuId, goodsId) { // 跳转商品详情
  let routerUrl = router.resolve({
    path: '/goodsDetail',
    query: {skuId, goodsId}
  })
  window.open(routerUrl.href, '_blank')
}

function handleView (name) { // 预览图片
  previewImage.value = name;
  visible.value = true;
}

function handleRemove (index) { // 移除图片
  orderGoods.value.uploadList.splice(index, 1)
  instance.proxy.$forceUpdate()
}

function handleSuccess (res, file) { // 上传成功回调
  orderGoods.value.uploadList.push(res.result)
  instance.proxy.$forceUpdate()
}

function handleBeforeUpload () { // 上传之前钩子
  const check = orderGoods.value.uploadList.length < 9;
  if (!check) {
    Notice.warning({
      title: '最多可以上传九张图片'
    });
    return check;
  }
}

onMounted(() => {
  window.scrollTo(0, 0)
  accessToken.accessToken = storage.getItem('accessToken');
  getOrderDetail()
})
</script>
<style lang="scss" scoped>
.delivery-rate {
  display: flex;
  align-items: center;
  margin-top: 20px;
  height: 50px;
  border-bottom: 1px solid #eee;
  >div:nth-child(1) {
    width: 120px;
    font-weight: bold;
  }
}
.rate-list {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 18px;
}
.rate-item {
  display: inline-flex;
  align-items: center;
}
.rate-list :deep(.theme-rate.el-rate) {
  --el-rate-fill-color: #{$theme_color};
  --el-rate-disabled-fill-color: #{$theme_color};
}
:deep(.theme-rate .el-rate__icon.is-active) {
  color: $theme_color !important;
}
.goods-eval li{
  display: flex;
  border-bottom: 1px solid #eee;

  .goods-con {
    width: 30%;
    padding: 20px;
    text-align: center;

    .goods-link-btn {
      display: inline-flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
      border: none;
      background: transparent;
      padding: 4px;
      font: inherit;
      color: #606266;
      cursor: pointer;
      border-radius: 4px;

      img {
        object-fit: cover;
        display: block;
      }

      &:hover .goods-link-name {
        color: $theme_color;
      }

      &:focus-visible {
        outline: 2px solid $theme_color;
        outline-offset: 2px;
      }
    }

    .goods-price-text {
      margin-top: 6px;
      font-variant-numeric: tabular-nums;
    }
  }
  .eval-con {
    width: 70%;
    padding: 20px;
  }
}
.goods-grade-row {
  display: flex;
  align-items: center;
  margin-bottom: 8px;
}
.goods-grade-label {
  flex-shrink: 0;
}

.submit-row {
  display: flex;
  justify-content: flex-end;
  margin-top: 10px;
}

.demo-upload-list{
  display: block;
  width: 60px;
  height: 60px;
  text-align: center;
  line-height: 60px;
  border: 1px solid transparent;
  border-radius: 4px;
  overflow: hidden;
  background: #fff;
  position: relative;
  box-shadow: 0 1px 1px rgba(0,0,0,.2);
  flex-shrink: 0;
}
.demo-upload-list img{
  width: 100%;
  height: 100%;
}
.demo-upload-list-cover{
  display: none;
  position: absolute;
  inset: 0;
  align-items: center;
  justify-content: center;
  gap: 6px;
  background: rgba(0,0,0,.6);
}
.demo-upload-list:hover .demo-upload-list-cover,
.demo-upload-list:focus-within .demo-upload-list-cover{
  display: flex;
}
.upload-action-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  background: transparent;
  padding: 2px;
  color: #fff;
  font-size: 18px;
  cursor: pointer;
  border-radius: 3px;

  &:focus-visible {
    outline: 2px solid #fff;
    outline-offset: 1px;
  }
}
.icon-upload {
  width: 60px;
  height: 60px;
  padding: 0;
  background: #fff;
  color: #606266;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px dashed #999;
  border-radius: 4px;
  box-sizing: border-box;
  &:hover{
    cursor: pointer;
    border-color: $theme_color;
    color: $theme_color;
  }
  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
  }
}

.upload-section {
  margin-top: 10px;
}

.upload-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px;
}

.upload-trigger {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;

  :deep(.el-upload) {
    display: inline-flex;
    align-items: center;
  }
}

.describe {
  font-size: 14px;
  color: #606266;
  margin-top: 8px;
}
</style>
