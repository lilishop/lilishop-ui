<!-- 缺货SKU登记及取消，复用商品详情操作区；作者 Bulbasaur；创建日期 2026-11-22。 -->
<template>
  <el-button v-if="eligible" class="goods-action-btn" :loading="busy" @click="toggle">
    {{ failed ? '重试查询到货登记' : registered ? '已登记 · 取消提醒' : '到货提醒' }}
  </el-button>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import storage from '@/plugins/storage';
import { Message } from '@/utils/message';
import { getArrivalState, registerArrival, cancelArrival } from '@/api/arrival-notice';
import { canShowArrivalNotice } from '@/constants/goodsType';

const props = defineProps({ sku: { type: Object, required: true } });
const route = useRoute();
const router = useRouter();
const busy = ref(false), registered = ref(false), failed = ref(false);
const eligible = computed(() => canShowArrivalNotice(props.sku, route.query.way));
let version = 0, alive = true, loadedOwner = '';
/** 用会员会话快照隔离退出、换号及迟到响应。 */
function owner() { return storage.getItem('accessToken') ? storage.getItem('userInfo') || '' : ''; }
/** 切换规格或重新进入页面后查询登记；失败提供明确重试入口。 */
async function refresh() {
  const request = ++version, account = owner(), skuId = props.sku.id;
  loadedOwner = account;
  registered.value = false;
  failed.value = false;
  busy.value = false;
  if (!eligible.value || !account) return;
  busy.value = true;
  try {
    const res = await getArrivalState(skuId);
    if (!alive || request !== version || account !== owner()) return;
    if (!res?.success) throw new Error(res?.message || '查询失败');
    registered.value = !!res.result?.registered;
  } catch {
    if (alive && request === version && account === owner()) failed.value = true;
  } finally {
    if (alive && request === version) busy.value = false;
  }
}
/** 只操作点击时的账号和SKU，迟到响应不覆盖另一规格。 */
async function toggle() {
  if (busy.value) return;
  if (!owner()) { router.push({ path: '/login', query: { rePath: route.path, query: JSON.stringify(route.query || {}) } }); return; }
  if (failed.value || loadedOwner !== owner()) { await refresh(); return; }
  const account = owner(), skuId = props.sku.id, request = ++version, cancelling = registered.value;
  busy.value = true;
  try {
    const res = await (cancelling ? cancelArrival(skuId) : registerArrival(skuId));
    if (!alive || request !== version || account !== owner()) return;
    if (!res?.success) throw new Error(res?.message || '操作失败，请重试');
    registered.value = !cancelling;
    Message.success(cancelling ? '已取消到货提醒' : '登记成功，到货后将通过站内信提醒');
  } catch (error) {
    if (alive && request === version && account === owner()) Message.error(error?.message || '操作失败，请重试');
  } finally {
    if (alive && request === version) busy.value = false;
  }
}
watch(() => [props.sku.id, eligible.value], refresh, { immediate: true });
onMounted(() => window.addEventListener('focus', refresh));
onBeforeUnmount(() => { alive = false; version++; window.removeEventListener('focus', refresh); });
</script>
