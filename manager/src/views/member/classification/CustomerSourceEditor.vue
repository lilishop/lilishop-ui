<!-- 所有批量操作共用的名单来源编辑器，手选复用原客户列表。@author Bulbasaur @since 2026-11-27 -->
<template>
  <div class="classification-source">
    <el-select v-model="source.type" aria-label="客户来源" @change="source.ids = []; selected = []; source.filter = undefined">
      <el-option label="手动选择客户" value="IDS" /><el-option label="客户分组" value="GROUP" /><el-option label="客户标签" value="TAG" /><el-option label="客户分群" value="SEGMENT" /><el-option label="条件筛选" value="FILTER" />
    </el-select>
    <el-button v-if="source.type === 'IDS'" class="source-pick" @click="selecting = true">选择客户（{{ source.ids?.length || 0 }}）</el-button>
    <el-select v-else-if="source.type !== 'FILTER'" v-model="source.ids" multiple collapse-tags collapse-tags-tooltip filterable class="source-pick" :multiple-limit="source.type === 'SEGMENT' ? 1 : 0" placeholder="请选择范围" aria-label="来源对象">
      <el-option v-for="item in candidate" :key="item.id" :label="item.name" :value="String(item.id)" />
    </el-select>
    <RuleEditor v-else v-model="source.rule" :choices="choices" />
    <p v-if="source.type==='FILTER' && source.filter">同时保留原客户列表的基础筛选条件。</p>
    <el-dialog v-model="selecting" title="选择客户" class="classification-drawer" width="min(1100px, 95vw)" append-to-body destroy-on-close>
      <MemberList ref="picker" selected-member checkbox-select :selected-list="selected" />
      <template #footer><el-button @click="selecting = false">取消</el-button><el-button type="primary" :disabled="!picker" @click="confirm">确定</el-button></template>
    </el-dialog>
  </div>
</template>
<script setup>
import { ref, computed, defineAsyncComponent, watch } from "vue";
import RuleEditor from "./RuleEditor.vue";
const MemberList = defineAsyncComponent(() => import("@/views/member/list/index.vue"));
const props = defineProps({ modelValue: { type: Object, required: true }, choices: { type: Object, default: () => ({}) }, segmentChoices: { type: Array, default: () => [] } });
const emit = defineEmits(["update:modelValue"]);
const source = computed({ get: () => props.modelValue, set: value => emit("update:modelValue", value) });
const selected = ref([]), selecting = ref(false), picker = ref(null);
const candidate = computed(() => source.value.type === "SEGMENT" ? props.segmentChoices : props.choices[source.value.type === "GROUP" ? "groups" : "tags"] || []);
watch(()=>props.modelValue.ids,ids=>{if(props.modelValue.type==='IDS')selected.value=(ids||[]).map(id=>selected.value.find(item=>String(item.id)===String(id))||{id:String(id),nickName:String(id)});},{immediate:true,deep:true});
/** 仅确认时替换名单，取消保留上一次已确认值。 */
function confirm() { if (!picker.value?.getSelection) return; selected.value = picker.value.getSelection(); source.value.ids = selected.value.map(item => String(item.id)); selecting.value = false; }
</script>
<style scoped>
.classification-source{display:grid;gap:12px;min-width:0;width:100%}.classification-source>.el-select,.source-pick{width:min(100%,360px)}.classification-source>.el-select:first-child{width:min(100%,260px)}.classification-source>.el-button{justify-self:start}.classification-source>p{margin:0;color:var(--el-text-color-regular);font-size:12px;line-height:1.6}
@media(max-width:600px){.classification-source>.el-select,.source-pick,.classification-source>.el-select:first-child{width:100%}}
</style>
