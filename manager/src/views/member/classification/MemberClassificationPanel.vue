<!-- 客户详情分类摘要及统一运营入口。@author Bulbasaur @since 2026-11-27 -->
<template>
  <div v-loading="loading" class="classification-page">
    <el-alert v-if="error" :title="error" type="error" :closable="false"><el-button link @click="load">重试</el-button></el-alert>
    <el-descriptions :column="1" border>
      <el-descriptions-item label="人工分组"><span v-if="!data.groups?.length">暂无分组</span><el-tag v-for="item in data.groups" :key="item.id" class="classification-tag">{{item.name}}</el-tag></el-descriptions-item>
      <el-descriptions-item label="客户标签"><span v-if="!data.tags?.length">暂无标签</span><el-tag v-for="item in data.tags" :key="item.id" class="classification-tag">{{item.name}}{{item.enabled?'':'（停用）'}}</el-tag></el-descriptions-item>
      <el-descriptions-item label="已发布分群"><span v-if="!data.segments?.length">暂无命中结果</span><span v-for="item in data.segments" :key="item.id" class="classification-tag">{{item.name}}（{{formatDateTime(item.complete_time)}}）</span></el-descriptions-item>
    </el-descriptions>
    <div class="classification-panel-actions"><el-button type="primary" @click="open=true">维护分类或发券</el-button><el-button :loading="loading" @click="load">刷新分类</el-button></div>
    <OperationDrawer v-model="open" :initial-source="{type:'IDS',ids:[memberId]}" @created="load" />
  </div>
</template>
<script setup>
import { ref,watch } from "vue";
import OperationDrawer from "./OperationDrawer.vue";
import { memberClassification, formatDateTime } from "@/api/member-classification";
const props=defineProps({memberId:{type:String,required:true}}),data=ref({}),loading=ref(false),error=ref(""),open=ref(false);let request=0;
/** 客户切换时丢弃旧请求。 */
async function load(){if(!props.memberId)return;const current=++request;loading.value=true;error.value="";try{const result=await memberClassification(props.memberId);if(current===request)data.value=result;}catch(e){if(current===request){error.value=e.message;data.value={};}}finally{if(current===request)loading.value=false;}}
watch(()=>props.memberId,load,{immediate:true});
</script>
<style lang="scss" src="./classification.scss"></style>
<style scoped>.classification-panel-actions{display:flex;gap:12px;flex-wrap:wrap;margin-top:16px}.classification-panel-actions .el-button+.el-button{margin-inline-start:0}.classification-tag { display:inline-block;max-width:100%;height:auto;white-space:normal;overflow-wrap:anywhere;line-height:1.6;margin:4px 8px 4px 0; }.classification-tag :deep(.el-tag__content){white-space:normal;overflow-wrap:anywhere}</style>
