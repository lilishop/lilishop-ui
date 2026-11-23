/**
 * 缺货登记共用后台组件回归，使用真实Vue响应式验证异步隔离、失败恢复与补货请求幂等凭据。
 * @author Bulbasaur
 * @since 2026-11-23
 */
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),{createRequire}=require('node:module');
const requireProject=createRequire(__dirname+'/../manager/package.json');
const {parse,compileScript,compileTemplate}=requireProject('@vue/compiler-sfc');
const {ref,reactive,watch,effectScope,nextTick}=requireProject('vue');
for(const file of ['shared/GoodsArrivalList.vue','manager/src/views/goods/arrival/arrivalManage.vue','seller/src/views/goods/arrival/arrivalManage.vue','manager/src/components/affix-time.vue']){
  const {descriptor,errors}=parse(fs.readFileSync(__dirname+'/../'+file,'utf8'));assert.deepEqual(errors,[]);
  const compiled=compileScript(descriptor,{id:file});
  assert.deepEqual(compileTemplate({source:descriptor.template.content,filename:file,id:file,compilerOptions:{bindingMetadata:compiled.bindings}}).errors,[]);
}
const source=parse(fs.readFileSync(__dirname+'/GoodsArrivalList.vue','utf8')).descriptor.scriptSetup.content.replace(/^import .*? from [^\n]+\n/gm,'');
/** 等待真实响应式监听和Promise完成。 */
async function flush(){await nextTick();await Promise.resolve();await nextTick();}
/** 仅替换请求及平台交互，执行业务组件原脚本。 */
async function mount(apiOverrides={}){
  let account='account-one';const calls=[],scope=effectScope(),mounted=[],disposed=[];
  const props=reactive({platform:false,storeId:'',getSessionKey:()=>account,viewGoods:()=>{},api:{
    summary:async()=>({success:true,result:{records:[],total:0}}),
    records:async()=>({success:true,result:{records:[],total:0}}),
    restock:async(...args)=>{calls.push(args);return{success:true};},...apiOverrides,
  }});
  const deps={ref,reactive,watch,onMounted:fn=>mounted.push(fn),onBeforeUnmount:fn=>disposed.push(fn),defineProps:()=>props,defineEmits:()=>()=>{},Message:{success:()=>{},warning:()=>{},error:()=>{}}};
  const state=scope.run(()=>new Function(...Object.keys(deps),source+'\nreturn {query,rows,error,records,selected,recordsVisible,restockVisible,quantity,load,search,openRecords,openRestock,submitRestock,channelText};')(...Object.values(deps)));
  mounted.forEach(fn=>fn());await flush();
  return{state,props,calls,setAccount:value=>{account=value;},stop:()=>{disposed.forEach(fn=>fn());scope.stop();}};
}
test('旧筛选响应迟到时不能覆盖新筛选',async()=>{
  const pending=[];const app=await mount({summary:()=>new Promise(resolve=>pending.push(resolve))});
  try{app.state.query.goodsName='new';app.state.search();pending[1]({success:true,result:{records:[{skuId:'new'}],total:1}});await flush();pending[0]({success:true,result:{records:[{skuId:'old'}],total:1}});await flush();assert.equal(app.state.rows.value[0].skuId,'new');}finally{app.stop();}
});
test('记录抽屉切换SKU后忽略旧SKU的迟到响应',async()=>{
  const pending=[];const app=await mount({records:()=>new Promise(resolve=>pending.push(resolve))});
  try{app.state.openRecords({skuId:'a'});app.state.openRecords({skuId:'b'});pending[1]({success:true,result:{records:[{id:'b'}],total:1}});await flush();pending[0]({success:true,result:{records:[{id:'a'}],total:1}});await flush();assert.equal(app.state.records.value[0].id,'b');}finally{app.stop();}
});
test('补货失败重试保留同一请求ID，成功才关闭抽屉',async()=>{
  const requests=[];const app=await mount({restock:async(...args)=>{requests.push(args);if(requests.length===1)throw new Error('network');return{success:true};}});
  try{app.state.openRestock({skuId:'sku'});app.state.quantity.value=5;await app.state.submitRestock();assert.equal(app.state.restockVisible.value,true);await app.state.submitRestock();assert.equal(app.state.restockVisible.value,false);assert.equal(requests.length,2);assert.equal(requests[0][2],requests[1][2]);assert.equal(requests[0][1],5);}finally{app.stop();}
});
test('换号后的旧请求不能展示上一个账号的缺货登记',async()=>{
  let resolve;const app=await mount({summary:()=>new Promise(done=>{resolve=done;})});
  try{app.setAccount('account-two');resolve({success:true,result:{records:[{skuId:'old-account'}],total:1}});await flush();assert.deepEqual(app.state.rows.value,[]);}finally{app.stop();}
});
test('查询失败清空旧结果，重新查询后可以恢复',async()=>{
  let count=0;const app=await mount({summary:async()=>{if(++count===2)throw new Error('network');return{success:true,result:{records:[{skuId:'sku'}],total:1}};}});
  try{assert.equal(app.state.rows.value.length,1);await app.state.load();assert.equal(app.state.error.value,true);assert.equal(app.state.rows.value.length,0);await app.state.load();assert.equal(app.state.error.value,false);assert.equal(app.state.rows.value.length,1);}finally{app.stop();}
});
test('等待补货、外部不确定与已发送分别展示正确含义',async()=>{
  const app=await mount();try{assert.equal(app.state.channelText('PENDING',{status:'WAITING'}),'等待补货');assert.equal(app.state.channelText('UNKNOWN',{status:'NOTIFIED'}),'结果不确定');assert.equal(app.state.channelText('SUCCESS',{status:'CANCELLED'}),'已发送');}finally{app.stop();}
});

/** 装配现有统计筛选组件，检验纯店铺扩展不改变默认统计事件。 */
async function mountAffix(overrides={}){
  const {descriptor}=parse(fs.readFileSync(__dirname+'/../manager/src/components/affix-time.vue','utf8'));
  const script=descriptor.scriptSetup.content.replace(/^import .*? from [^\n]+\n/gm,'');
  const props=reactive({closeShop:false,storeOnly:false,modelValue:'',...overrides}),events=[],mounted=[],scope=effectScope();
  const deps={ref,watch,onMounted:fn=>mounted.push(fn),defineProps:()=>props,defineEmits:()=>(...args)=>events.push(args),getShopListData:async()=>({success:true,result:{records:[],total:0}})};
  const state=scope.run(()=>new Function(...Object.keys(deps),script+'\nreturn {storeId,changeshop,dateList,dates};')(...Object.values(deps)));
  mounted.forEach(fn=>fn());await flush();return{props,state,events,stop:()=>scope.stop()};
}
test('纯店铺模式回显、选择和外部重置同步，日期选项不初始化',async()=>{
  const app=await mountAffix({storeOnly:true,modelValue:'shop-1'});
  try{assert.equal(app.state.storeId.value,'shop-1');assert.equal(app.state.dates.value.length,0);app.state.storeId.value='shop-2';app.state.changeshop();assert.deepEqual(app.events[0],['update:modelValue','shop-2']);app.props.modelValue='';await flush();assert.equal(app.state.storeId.value,'');}finally{app.stop();}
});
test('统计页默认保留日期选项和原selected事件',async()=>{
  const app=await mountAffix();try{assert.equal(app.state.dateList.value.length,4);assert.ok(app.state.dates.value.length>0);app.state.storeId.value='shop';app.state.changeshop();assert.equal(app.events.length,1);assert.equal(app.events[0][0],'selected');assert.equal(app.events[0][1].searchType,'LAST_SEVEN');assert.equal(app.events[0][1].storeId,'shop');}finally{app.stop();}
});
