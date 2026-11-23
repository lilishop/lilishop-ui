<!-- 运营缺货登记页，复用共用SKU列表和概览统计的店铺筛选；作者 Bulbasaur；创建日期 2026-11-23。 -->
<template>
  <GoodsArrivalList :api="arrivalApi" :allow-restock="false" platform :store-id="storeId" :view-goods="viewGoods" :get-session-key="sessionKey" @reset="storeId=''">
    <template #store-filter><el-form-item label="店铺"><AffixTime v-model="storeId" store-only /></el-form-item></template>
  </GoodsArrivalList>
</template>
<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import Cookies from 'js-cookie';
import GoodsArrivalList from '../../../../../shared/GoodsArrivalList.vue';
import AffixTime from '@/components/affix-time';
import { arrivalApi } from '@/api/arrival-notice';
defineOptions({name:'manager-goods-arrival'});
const storeId=ref(''),router=useRouter();
/** 按账号快照隔离换号前的迟到响应，不读取或展示用户凭证。 */
function sessionKey(){return Cookies.get('userInfoManager') || '';}
/** 进入既有商品信息页。 */
function viewGoods(row){router.push({name:'goods-detail',query:{id:row.goodsId}});}
</script>
