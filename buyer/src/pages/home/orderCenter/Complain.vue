
<template>
  <div class="add-eval">
    <UserCenterLayout>
      <div class="title">
      <p>
        <span class="color999">售后单号：</span><span>{{route.query.afterSaleSn}}</span>
        <span class="color999 ml_20">订单号：{{order.orderSn}}</span>
      </p>
      </div>
    <div class="goods-eval">
      <div class="goods-con">
        <button type="button" class="goods-link-btn" @click="goGoodsDetail(orderGoods.skuId, orderGoods.goodsId)">
          <img :src="orderGoods.goodsImage" width="100" height="100" loading="lazy" decoding="async" alt="">
          <span class="goods-link-name">{{orderGoods.goodsName}}</span>
        </button>
        <p class="goods-price-text">{{ $filters.unitPrice(order.applyRefundPrice, '￥') }}</p>
      </div>

      <div class="eval-con">
        <div class="eval-form">
          <div class="topic-row">
            <span class="color999 topic-label">投诉主题：</span>
            <el-select v-model="form.complainTopic" aria-label="投诉主题" class="topic-select">
              <el-option v-for="item in reasonList" :value="item.reason" :key="item.id">{{ item.reason }}</el-option>
            </el-select>
          </div>
          <el-input type="textarea" maxlength="255" show-word-limit :rows="4" aria-label="投诉内容" placeholder="请输入投诉内容" v-model="form.content" />
        </div>
        <div class="upload-section">
          <div class="upload-row">
            <div class="demo-upload-list" v-for="(img, index) in orderGoods.uploadList" :key="index">
              <img :src="img" width="60" height="60" loading="lazy" decoding="async" alt="">
              <div class="demo-upload-list-cover">
                  <button type="button" class="upload-action-btn" aria-label="预览投诉凭证图片" @click="handleView(img)"><el-icon aria-hidden="true"><View /></el-icon></button>
                  <button type="button" class="upload-action-btn" aria-label="删除投诉凭证图片" @click="handleRemove(index)"><el-icon aria-hidden="true"><Delete /></el-icon></button>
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
              <button type="button" class="hover-pointer icon-upload" aria-label="上传投诉凭证图片">
                <el-icon :size="20" aria-hidden="true"><Camera /></el-icon>
              </button>
            </el-upload>
          </div>
          <div class="describe">上传投诉凭证，最多5张</div>
        </div>
        <div class="submit-bar">
          <el-button type="primary" :loading="loading" :disabled="!ready" @click="save">提交</el-button>
        </div>
      </div>
    </div>
    <el-dialog title="图片预览" v-model="visible">
        <img :src="previewImage" alt="投诉凭证预览" loading="lazy" decoding="async" v-if="visible" style="width: 100%">
    </el-dialog>
    </UserCenterLayout>
  </div>
</template>
<script setup>
import { getCurrentInstance, onMounted, reactive, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { Message, Notice } from "@/utils/message";
import { Camera, Delete, View } from '@element-plus/icons-vue';
import { afterSaleReason, handleComplain, afterSaleDetail } from '@/api/member.js';
import { buyerUrl } from '@/plugins/request.js';
import storage from '@/plugins/storage';

const route = useRoute();
const router = useRouter();
const instance = getCurrentInstance();

const order = ref({}); // 订单详情
const ready = ref(false);
const orderGoods = ref({ uploadList: [] }); // 订单商品
const form = reactive({ // 投诉表单
  complainTopic: '',
  content: ''
}); // 表单
const visible = ref(false); // 图片预览
const action = ref(buyerUrl + '/buyer/common/upload/file'); // 上传地址
const accessToken = reactive({}); // 验证token
const previewImage = ref(''); // 图片地址
const loading = ref(false); // 加载状态
const reasonList = ref([]); // 投诉原因

/** 从服务端加载售后快照，旧订单入口及不允许的售后状态不能提交。 */
async function getOrderDetail() {
  ready.value = false;
  if (!route.query.afterSaleSn) {
    Message.warning('请从售后详情发起投诉');
    return;
  }
  try {
    const res = await afterSaleDetail(route.query.afterSaleSn);
    if (!res.success || !res.result) return;
    order.value = res.result;
    orderGoods.value = { ...res.result, uploadList: [] };
    ready.value = ['REFUSE', 'SELLER_TERMINATION'].includes(res.result.serviceStatus);
    if (!ready.value) Message.warning('仅支持投诉商家拒绝或终止的售后单');
  } catch {
    Message.warning('售后详情加载失败，请刷新重试');
  }
  const res = await afterSaleReason('COMPLAIN');
  if (res.success) {
    reasonList.value = res.result || [];
    form.complainTopic = reasonList.value[0]?.reason || '';
  }
}

/** 仅提交售后单号和投诉内容，成交及售后关联由服务端确定。 */
async function save() {
  if (!ready.value || loading.value) return;
  if (!form.complainTopic || !form.content.trim()) {
    Message.warning('请选择投诉主题并填写投诉内容');
    return;
  }
  loading.value = true;
  try {
    const res = await handleComplain({
      afterSaleSn: route.query.afterSaleSn,
      complainTopic: form.complainTopic,
      content: form.content.trim(),
      images: orderGoods.value.uploadList.join(',')
    });
    if (res.success) {
      Message.success('投诉申请已提交');
      router.push({ name: 'ComplainDetail', query: { id: res.result.id } });
    }
  } finally {
    loading.value = false;
  }
}

function goGoodsDetail(skuId, goodsId) { // 跳转商品详情
  let routerUrl = router.resolve({
    path: '/goodsDetail',
    query: {skuId, goodsId}
  })
  window.open(routerUrl.href, '_blank')
}

function handleView(name) { // 预览图片
  previewImage.value = name;
  visible.value = true;
}

function handleRemove(index) { // 移除图片
  orderGoods.value.uploadList.splice(index, 1)
  instance.proxy.$forceUpdate()
}

function handleSuccess(res, file) { // 上传成功回调
  orderGoods.value.uploadList.push(res.result)
  instance.proxy.$forceUpdate()
}

function handleBeforeUpload() { // 上传之前钩子函数
  const check = orderGoods.value.uploadList.length < 6;
  if (!check) {
    Notice.warning({
      title: '最多可以上传五张图片'
    });
    return check;
  }
}

onMounted(() => {
  accessToken.accessToken = storage.getItem('accessToken');
  getOrderDetail()
  window.scrollTo(0, 0)
})
</script>
<style lang="scss" scoped>
.goods-eval{
  display: flex;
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
    box-sizing: border-box;
  }

  .eval-form {
    :deep(.el-textarea) {
      width: 100%;
    }
  }
}

.topic-row {
  display: flex;
  align-items: center;
  margin-bottom: 10px;
}

.topic-label {
  flex-shrink: 0;
  margin-right: 8px;
}

.topic-select {
  width: 200px;
  flex-shrink: 0;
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

.describe{
  font-size: 12px;
  color: #606266;
  margin-top: 8px;
}

.submit-bar {
  display: flex;
  justify-content: flex-end;
  margin-top: 10px;
}
</style>
