<!-- 商家缺货登记页，店铺归属由后端会话限定；作者 Bulbasaur；创建日期 2026-11-23。 -->
<template><GoodsArrivalList :api="arrivalApi" :allow-restock="false" :allow-records="false" :get-session-key="sessionKey" /></template>
<script setup>
import Cookies from 'js-cookie';
import GoodsArrivalList from '../../../../../shared/GoodsArrivalList.vue';
import { arrivalApi } from '@/api/arrival-notice';
defineOptions({name:'seller-goods-arrival'});
/** 按商家账号快照隔离换号前的迟到响应，不读取或展示用户凭证。 */
function sessionKey(){return Cookies.get('userInfoSeller') || '';}
</script>
