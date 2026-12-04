<template>
  <div class="search member-list-page">
    <el-card shadow="never" class="mgmt-filter-card">
      <el-form
        ref="searchFormRef"
        :model="searchForm"
        label-width="70px"
        class="search-form member-filter-form"
        @submit.prevent
        @keyup.enter="handleSearch"
      >
        <el-row :gutter="16">
          <el-col :xs="24" :sm="12" :lg="8">
            <el-form-item label="客户ID" prop="id">
              <el-input
                v-model="searchForm.id"
                name="member-search-id"
                autocomplete="off"
                :spellcheck="false"
                placeholder="请输入客户ID"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :lg="8">
            <el-form-item label="客户名称" prop="username">
              <el-input
                v-model="searchForm.username"
                name="member-search-username"
                autocomplete="off"
                :spellcheck="false"
                placeholder="请输入客户名称"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :lg="8">
            <el-form-item label="客户昵称" prop="nickName">
              <el-input
                v-model="searchForm.nickName"
                name="member-search-nickname"
                autocomplete="off"
                placeholder="请输入客户昵称"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :lg="8">
            <el-form-item label="联系方式" prop="mobile">
              <el-input
                v-model="searchForm.mobile"
                name="member-search-mobile"
                type="tel"
                inputmode="tel"
                autocomplete="off"
                :spellcheck="false"
                placeholder="请输入客户手机号"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :lg="8">
            <el-form-item label="客户分组" prop="groupId">
              <el-select v-model="searchForm.groupId" placeholder="全部分组" clearable filterable>
                <el-option
                  v-for="item in memberGroupList"
                  :key="item.id"
                  :value="item.id"
                  :label="item.groupName"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :lg="8">
            <el-form-item label="客户标签">
              <el-select v-model="searchForm.tagId" clearable filterable placeholder="全部标签" @visible-change="loadClassificationChoices">
                <el-option v-for="item in classificationChoices.tags || []" :key="item.id" :label="item.name" :value="String(item.id)" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :lg="8">
            <el-form-item label="客户等级" prop="gradeId">
              <el-select v-model="searchForm.gradeId" placeholder="全部等级" clearable filterable>
                <el-option
                  v-for="item in memberGradeList"
                  :key="item.id"
                  :value="item.id"
                  :label="item.gradeName"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :lg="16" class="form-actions">
            <el-form-item label-width="0">
              <el-button type="primary" class="search-btn" @click="handleSearch">搜索</el-button>
              <el-button @click="handleReset">重置</el-button>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <el-card shadow="never" class="mt_10">
      <div v-if="!selectedMember" class="mgmt-tab-bar">
        <el-tabs v-model="memberStatus" class="mgmt-tabs" @tab-change="handleStatusChange">
          <el-tab-pane label="全部" name="ALL" />
          <el-tab-pane label="启用" name="OPEN" />
          <el-tab-pane label="禁用" name="CLOSE" />
        </el-tabs>
      </div>
      <list-action-bar v-if="!selectedMember">
        <el-button type="primary" @click="addMember">添加客户</el-button>
        <el-button :disabled="!selectMember.length" @click="operateSelected">运营选中客户（{{selectMember.length}}）</el-button>
        <el-button @click="advancedOpen=true">高级筛选</el-button>
        <el-button :disabled="!searchForm.classificationRule" @click="operateFiltered">运营全部高级筛选结果</el-button>
        <template #right>
          <span class="mgmt-total-count" style="margin-right: 12px">共 <span class="mgmt-total-num">{{ total }}</span> 位客户</span>
          <el-button @click="recordsOpen=true">批量操作记录</el-button>
        </template>
      </list-action-bar>

      <el-table
        ref="table"
        v-loading="loading"
        border
        stripe
        :data="data"
        empty-text="暂无客户数据"
        class="mt_10"
        style="width: 100%"
        row-key="id"
        @selection-change="onSelectionChange"
      >
        <el-table-column
          v-if="!selectedMember || checkboxSelect"
          type="selection"
          width="48"
          align="center"
          :reserve-selection="!selectedMember || checkboxSelect"
        />
        <el-table-column label="客户信息" min-width="230">
          <template #default="{ row }">
            <div v-if="row" class="member-identity">
              <img
                :src="row.face || defaultPic"
                alt="客户头像"
                width="36"
                height="36"
                loading="lazy"
                class="member-avatar"
              />
              <div class="member-identity-text">
                <div class="member-name-row">
                  <span class="member-name" :title="row.nickName || row.username || '—'">{{ row.nickName || row.username || "—" }}</span>
                  <el-tag v-if="row.gradeName" class="member-grade" size="small" type="primary" effect="light" :title="row.gradeName">{{ row.gradeName }}</el-tag>
                </div>
                <div class="member-account" :title="row.username || '—'">账号：{{ row.username || "—" }}</div>
                <div class="member-account tabular-num" :title="row.id ? `客户ID：${row.id}` : '—'">ID：{{ row.id || "—" }}</div>
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="联系方式 / 状态" width="136">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-cell-stack">
              <span class="mgmt-cell-primary tabular-num">{{ row.mobile || "—" }}</span>
              <div v-if="!selectedMember">
                <el-tag size="small" effect="light" :type="row.disabled ? 'success' : 'info'">{{ row.disabled ? '启用' : '禁用' }}</el-tag>
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="客户标签" min-width="140">
          <template #default="{ row }">
            <div v-if="row?.tagNames?.length" class="member-tag-pills">
              <el-tag
                v-for="(tag, idx) in row.tagNames.slice(0, 2)"
                :key="`${row.id}-tag-${idx}`"
                size="small"
                type="info"
                effect="light"
                class="member-tag-pill"
                :title="tag"
              >
                {{ tag }}
              </el-tag>
              <el-tooltip v-if="row.tagNames.length > 2" :content="row.tagNames.join('、')" placement="top" :show-after="250">
                <el-tag size="small" type="info" effect="plain" class="member-tag-more">
                  +{{ row.tagNames.length - 2 }}
                </el-tag>
              </el-tooltip>
            </div>
            <span v-else class="member-tag-empty">—</span>
          </template>
        </el-table-column>
        <el-table-column label="资产 / 积分" width="150" align="right">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-cell-stack member-asset-stack">
              <priceColorScheme :value="row.memberWallet" :color="Number(row.memberWallet) === 0 ? '#606266' : $mainColor" />
              <span class="mgmt-cell-secondary tabular-num">
                积分 {{ row.point == void 0 ? "0" : row.point }} · 经验 {{ row.experience == null ? "0" : row.experience }}
              </span>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="注册 / 最后登录" width="186">
          <template #default="{ row }">
            <div class="mgmt-time-stack">
              <div class="mgmt-time-line">
                <span class="mgmt-time-label">注册</span>
                <span class="tabular-num">{{ row?.createTime || "—" }}</span>
              </div>
              <div class="mgmt-time-line is-sub">
                <span class="mgmt-time-label">登录</span>
                <span class="tabular-num">{{ row?.lastLoginDate || "—" }}</span>
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          v-if="!selectedMember || !checkboxSelect"
          label="操作"
          width="124"
          align="center"
          fixed="right"
        >
          <template #default="{ row }">
            <div v-if="row" style="display: flex; justify-content: center; align-items: center">
              <template v-if="selectedMember && !checkboxSelect">
                <button type="button" class="link-text" @click="callback(row)">
                  {{ row.___selected ? "已选择" : "选择" }}
                </button>
              </template>
              <template v-else>
                <router-link
                  v-slot="{ href }"
                  :to="{ name: 'member-detail', query: { id: row.id } }"
                  custom
                >
                  <a :href="href" class="link-text" @click="handleDetailClick($event, row)">查看</a>
                </router-link>
                <span class="op-split" aria-hidden="true">|</span>
                <el-dropdown trigger="click" @command="(cmd) => handleMoreCommand(cmd, row)">
                  <button type="button" class="link-text link-dropdown-trigger">
                    更多
                    <el-icon style="margin-left: 4px" aria-hidden="true"><ArrowDown /></el-icon>
                  </button>
                  <template #dropdown>
                    <el-dropdown-menu>
                      <el-dropdown-item command="edit">编辑会员</el-dropdown-item>
                      <el-dropdown-item command="increaseWallet">增加余额</el-dropdown-item>
                      <el-dropdown-item command="updatePoint">修改积分</el-dropdown-item>
                      <el-dropdown-item command="disabled">{{ row.disabled ? '禁用会员' : '启用会员' }}</el-dropdown-item>
                    </el-dropdown-menu>
                  </template>
                </el-dropdown>
              </template>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <div class="mt_10" style="display: flex; justify-content: flex-end">
        <el-pagination
          v-model:current-page="searchForm.pageNumber"
          v-model:page-size="searchForm.pageSize"
          :page-sizes="[20, 50, 100]"
          :total="total"
          layout="total, sizes, prev, pager, next, jumper"
          size="small"
          @current-change="changePage"
          @size-change="changePageSize"
        />
      </div>
    </el-card>

    <el-dialog
      v-model="addFlag"
      title="添加会员"
      width="min(500px, 95vw)"
      destroy-on-close
      :before-close="handleAddDialogBeforeClose"
      class="member-dialog add-member-dialog"
    >
      <el-form
        ref="addMemberFormRef"
        :model="addMemberForm"
        :rules="addRule"
        label-width="100px"
        autocomplete="off"
        scroll-to-error
        @submit.prevent="addMemberSubmit"
      >
        <el-form-item label="手机号码" prop="mobile" style="width: 90%">
          <el-input
            v-model="addMemberForm.mobile"
            name="member-mobile"
            type="tel"
            inputmode="tel"
            maxlength="11"
            placeholder="请输入手机号码"
            autocomplete="off"
            :spellcheck="false"
          />
        </el-form-item>
        <el-form-item label="客户名称" prop="username" style="width: 90%">
          <el-input
            v-model="addMemberForm.username"
            maxlength="15"
            placeholder="请输入客户名称"
            autocomplete="off"
            :spellcheck="false"
            name="member-username"
          />
        </el-form-item>
        <el-form-item label="会员密码" prop="password" style="width: 90%">
          <el-input
            v-model="addMemberForm.password"
            type="password"
            show-password
            maxlength="20"
            placeholder="请输入会员密码"
            autocomplete="new-password"
            name="member-password"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button :disabled="addMemberLoading" @click="requestCloseAddDialog">取消</el-button>
        <el-button type="primary" :loading="addMemberLoading" @click="addMemberSubmit">确定</el-button>
      </template>
    </el-dialog>

    <el-dialog
      v-model="descFlag"
      :title="descTitle"
      width="min(500px, 95vw)"
      destroy-on-close
      :before-close="handleEditDialogBeforeClose"
      class="member-dialog"
    >
      <el-form
        ref="formRef"
        :model="form"
        :rules="ruleValidate"
        label-width="80px"
        scroll-to-error
        @submit.prevent="handleSubmitModal"
      >
        <el-form-item label="头像">
          <img alt="会员头像" :src="form.face || defaultPic" width="60" height="60" class="face" />
          <el-button
            type="primary"
            link
            class="upload"
            @click="openPicSelector"
          >修改</el-button>
        </el-form-item>
        <el-form-item label="用户名" prop="username">
          <el-input v-model="form.username" name="edit-username" style="width: 200px" disabled />
        </el-form-item>
        <el-form-item label="用户昵称" prop="nickName">
          <el-input v-model="form.nickName" name="edit-nickname" autocomplete="off" style="width: 200px" />
        </el-form-item>
        <el-form-item label="性别" prop="sex">
          <el-radio-group v-model="form.sex">
            <el-radio-button :value="1">男</el-radio-button>
            <el-radio-button :value="0">女</el-radio-button>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="修改密码" prop="newPassword">
          <el-input
            v-model="form.newPassword"
            name="edit-new-password"
            type="password"
            autocomplete="new-password"
            show-password
            style="width: 220px"
          />
        </el-form-item>
        <el-form-item label="生日" prop="birthday">
          <el-date-picker v-model="form.birthday" type="date" value-format="YYYY-MM-DD" style="width: 220px" />
        </el-form-item>
        <el-form-item label="所在地" prop="region">
          {{ form.region || "暂无地址" }}
          <el-button style="margin-left: 10px" @click="$refs.map.open()">选择地区</el-button>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button :disabled="editMemberLoading" @click="requestCloseEditDialog">取消</el-button>
        <el-button type="primary" :loading="editMemberLoading" @click="handleSubmitModal">确定</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="walletIncreaseFlag" title="增加余额" width="min(420px, 95vw)" destroy-on-close class="member-dialog">
      <el-form ref="walletIncreaseFormRef" :model="walletIncreaseForm" :rules="walletIncreaseRule" label-width="90px" @submit.prevent="submitWalletIncrease">
        <el-form-item label="充值金额" prop="rechargeMoney">
          <el-input-number v-model="walletIncreaseForm.rechargeMoney" :min="0.01" :precision="2" style="width: 240px" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button :disabled="walletIncreaseLoading" @click="walletIncreaseFlag = false">取消</el-button>
        <el-button type="primary" :loading="walletIncreaseLoading" @click="submitWalletIncrease">确定</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="memberPointFlag" title="修改积分" width="min(420px, 95vw)" destroy-on-close class="member-dialog">
      <el-form ref="memberPointFormRef" :model="memberPointForm" :rules="memberPointRule" label-width="90px" @submit.prevent="submitMemberPoint">
        <el-form-item label="类型" prop="type">
          <el-radio-group v-model="memberPointForm.type">
            <el-radio-button value="INCREASE">增加</el-radio-button>
            <el-radio-button value="REDUCE">减少</el-radio-button>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="积分" prop="point">
          <el-input-number v-model="memberPointForm.point" :min="1" :precision="0" style="width: 240px" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button :disabled="memberPointLoading" @click="memberPointFlag = false">取消</el-button>
        <el-button type="primary" :loading="memberPointLoading" @click="submitMemberPoint">确定</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="picModelFlag" width="min(1200px, 95vw)" class="member-dialog">
      <ossManage ref="ossManageRef" @callback="callbackSelected" :isComponent="true" :initialize="picModelFlag" />
    </el-dialog>
    <multipleMap ref="map" @callback="selectedRegion" />
    <OperationDrawer v-if="!selectedMember" v-model="operationOpen" :initial-source="operationSource" @created="getData" />
    <OperationRecordsDrawer v-if="!selectedMember" v-model="recordsOpen" />
    <el-drawer v-model="advancedOpen" title="客户高级筛选" size="min(900px,100vw)" append-to-body :close-on-click-modal="false">
      <RuleEditor v-model="advancedRule" :choices="classificationChoices" />
      <template #footer><el-button @click="clearAdvanced">清除高级筛选</el-button><el-button @click="advancedOpen=false">取消</el-button><el-button type="primary" @click="applyAdvanced">应用筛选</el-button></template>
    </el-drawer>
  </div>
</template>

<script setup>
import { ref, watch, nextTick, onMounted, defineAsyncComponent } from "vue";
import { useRoute } from "vue-router";
import { ArrowDown } from "@element-plus/icons-vue";
import multipleMap from "@/components/map/multiple-map";
import * as API_Member from "@/api/member.js";
import ossManage from "@/views/sys/oss-manage/ossManage";
import * as RegExp from "@/libs/RegExp.js";
import { ElMessage, ElMessageBox } from "element-plus";
import { customRouterPush } from "@/utils/filters";
import { md5 } from "@/utils/md5.js";
import defaultPic from "@/assets/default.png";
import ListActionBar from "@/components/list-action-bar.vue";

const OperationDrawer=defineAsyncComponent(()=>import("@/views/member/classification/OperationDrawer.vue"));
const OperationRecordsDrawer=defineAsyncComponent(()=>import("@/views/member/classification/OperationRecordsDrawer.vue"));
const recordsOpen = ref(false);
import RuleEditor from "@/views/member/classification/RuleEditor.vue";
import * as Classification from "@/api/member-classification";
defineOptions({ name: "member" });

const route = useRoute();

const props = defineProps({
  snapshotId: { type: String, default: "" },
  initialRule: { type: String, default: "" },
  selectedMember: {
    type: Boolean,
    default: false,
  },
  selectedList: {
    type: null,
    default: () => [],
  },
  checkboxSelect: {
    type: Boolean,
    default: false,
  },
});
const emit = defineEmits(["callback"]);

// 模板 el-form/el-table 的模板 ref（原 ref="searchForm"/"addMemberForm"/"form" 等与 data 同名会互相覆盖，
// 改名为 xxxRef；ossManage 与 import 同名，改名 ossManageRef）
const searchFormRef = ref(null);
const table = ref(null);
const addMemberFormRef = ref(null);
const formRef = ref(null);
const walletIncreaseFormRef = ref(null);
const memberPointFormRef = ref(null);
const ossManageRef = ref(null);

const descTitle = ref("");
const descFlag = ref(false);
const loading = ref(true);
const addFlag = ref(false);
const addMemberLoading = ref(false);
const editMemberLoading = ref(false);
const editInitialSnapshot = ref("");
const addMemberForm = ref({
  mobile: "",
  username: "",
  password: "",
});
const memberStatus = ref("ALL");
const searchForm = ref({
  pageNumber: 1,
  pageSize: 20,
  order: "desc",
  id: "",
  username: "",
  nickName: "",
  mobile: "",
  disabled: props.selectedMember ? "OPEN" : "",
  groupId: "",
  gradeId: "",
  tagId: "",
  snapshotId: props.snapshotId || "",
  classificationRule: props.initialRule || "",
});
const picModelFlag = ref(false);
const form = ref({});
const walletIncreaseFlag = ref(false);
const walletIncreaseLoading = ref(false);
const walletIncreaseForm = ref({
  memberId: "",
  rechargeMoney: null,
});
const walletIncreaseRule = ref({
  rechargeMoney: [
    { required: true, type: "number", message: "请输入充值金额", trigger: "change" },
    {
      validator: (rule, value, callback) => {
        if (typeof value !== "number" || value <= 0) {
          callback(new Error("充值金额必须大于0"));
          return;
        }
        callback();
      },
      trigger: "change",
    },
  ],
});
const memberPointFlag = ref(false);
const memberPointLoading = ref(false);
const memberPointForm = ref({
  memberId: "",
  point: null,
  type: "INCREASE",
});
const memberGroupList = ref([]);
const memberGradeList = ref([]);
const memberPointRule = ref({
  type: [{ required: true, message: "请选择类型", trigger: "change" }],
  point: [
    { required: true, type: "number", message: "请输入积分", trigger: "change" },
    {
      validator: (rule, value, callback) => {
        if (typeof value !== "number" || value <= 0) {
          callback(new Error("积分必须大于0"));
          return;
        }
        callback();
      },
      trigger: "change",
    },
  ],
});
const addRule = ref({
  mobile: [
    { required: true, message: "请输入手机号码" },
    { pattern: RegExp.mobile, message: "请输入正确的手机号" },
  ],
  username: [{ required: true, message: "请输入客户名称" }],
  password: [{ required: true, message: "请输入密码" }],
});
const ruleValidate = ref({});
const data = ref([]);
const total = ref(0);
const selectMember = ref([]);
const operationOpen=ref(false),operationSource=ref({type:"IDS",ids:[]}),advancedOpen=ref(false),advancedRule=ref({match:"AND",conditions:[]}),classificationChoices=ref({});
/** 共用运营入口，手选名单和全部高级筛选结果明确区分。 */
function operateSelected(){operationSource.value={type:"IDS",ids:selectMember.value.map(item=>String(item.id))};operationOpen.value=true;}
function operateFiltered(){operationSource.value={type:"FILTER",rule:JSON.parse(searchForm.value.classificationRule),filter:{...searchForm.value}};operationOpen.value=true;}
function applyAdvanced(){searchForm.value.classificationRule=JSON.stringify(advancedRule.value);advancedOpen.value=false;handleSearch();}
function clearAdvanced(){searchForm.value.classificationRule="";advancedRule.value={match:"AND",conditions:[]};advancedOpen.value=false;handleSearch();}
async function loadClassificationChoices(visible){if(!visible)return;try{classificationChoices.value=await Classification.options();}catch(e){ElMessage.error(e.message);}}
watch(advancedOpen,async value=>{if(value){try{classificationChoices.value=await Classification.options();}catch(e){ElMessage.error(e.message);}}});
watch(()=>props.snapshotId,value=>{searchForm.value.snapshotId=value;handleSearch();});
watch(()=>[route.query.tagId,route.query.snapshotId],()=>{if(props.selectedMember)return;searchForm.value.tagId=String(route.query.tagId||"");searchForm.value.snapshotId=props.snapshotId||String(route.query.snapshotId||"");handleSearch();});

watch(
  () => props.selectedList,
  (val) => {
    selectMember.value = JSON.parse(JSON.stringify(val));
    init(data.value);
  },
  { deep: true, immediate: true }
);

function handleMoreCommand(name, row) {
  if (name === "edit") editPerm(row);
  if (name === "disabled") disabled(row);
  if (name === "increaseWallet") openWalletIncrease(row);
  if (name === "updatePoint") openMemberPoint(row);
}
/** 仅在复用为多选会员选择器时更新选中数据，管理页不再提供批量选择。 */
let syncingClassificationSelection=false;
/** 跨页保留已选项，仅替换当前页勾选状态；程序回显不修改确认名单。 */
function onSelectionChange(selection) {
  if(syncingClassificationSelection || (props.selectedMember && !props.checkboxSelect))return;
  const pageIds=new Set(data.value.map(item=>String(item.id)));
  selectMember.value=[...selectMember.value.filter(item=>!pageIds.has(String(item.id))),...(selection||[]).filter(item=>pageIds.has(String(item.id)))];
}
function getSelection(){return selectMember.value||[];}
function syncTableSelection(){
  if(props.selectedMember&&!props.checkboxSelect)return;
  nextTick(()=>{syncingClassificationSelection=true;try{table.value?.clearSelection();for(const row of data.value)if(selectMember.value.some(member=>String(member.id)===String(row.id)))table.value?.toggleRowSelection(row,true);}finally{syncingClassificationSelection=false;}});
}
function loadMemberGroupList() {
  API_Member.getMemberGroupByPage({ pageNumber: 1, pageSize: 1000 }).then((res) => {
    if (res && res.success && res.result) {
      memberGroupList.value = res.result.records || [];
    }
  });
}
function loadMemberGradeList() {
  API_Member.getMemberGradeByPage({ pageNumber: 1, pageSize: 1000 }).then((res) => {
    if (res && res.success && res.result) {
      memberGradeList.value = res.result || [];
    }
  });
}
function clearSelection() {
  table.value?.clearSelection();
}
function callback(val) {
  selectMember.value.forEach((item) => {
    item.___selected = false;
  });
  val.___selected = !val.___selected;
  let findUser = selectMember.value.find((item) => item.id == val.id);
  if (!findUser) {
    selectMember.value.push(val);
  } else {
    selectMember.value.map((item, index) => {
      if (item.id == findUser.id) {
        selectMember.value.splice(index, 1);
      }
    });
  }
  emit("callback", val);
}
function init(list) {
  list.forEach((item) => {
    if (selectMember.value.length != 0) {
      selectMember.value.forEach((member) => {
        if (member.id == item.id) {
          item.___selected = true;
        }
      });
    } else {
      item.___selected = false;
    }
  });
  data.value = list;
}
function changePage() {
  getData();
}
function changePageSize() {
  searchForm.value.pageNumber = 1;
  getData();
}
function handleSearch() {
  searchForm.value.pageNumber = 1;
  searchForm.value.pageSize = 20;
  getData();
}
/** 清空用户筛选并从第一页查询，保留状态页签、选择器启用范围及路由指定的分组。 */
function handleReset() {
  Object.assign(searchForm.value, {
    id: "",
    username: "",
    nickName: "",
    mobile: "",
    groupId: route.query.groupId ? String(route.query.groupId) : "",
    gradeId: "",
    disabled: props.selectedMember ? "OPEN" : memberStatus.value === "ALL" ? "" : memberStatus.value,
    pageNumber: 1,
  });
  searchFormRef.value?.clearValidate();
  getData();
}
function handleStatusChange(status) {
  searchForm.value.disabled = status === "ALL" ? "" : status;
  searchForm.value.pageNumber = 1;
  getData();
}
/** 提取编辑弹窗中可编辑字段快照，用于关闭前判断是否存在未保存修改。 */
function getEditFormSnapshot(source) {
  const target = source || {};
  return JSON.stringify({
    face: target.face || "",
    nickName: target.nickName || "",
    sex: target.sex ?? null,
    newPassword: target.newPassword || "",
    birthday: target.birthday || "",
    region: target.region || "",
    regionId: target.regionId || "",
  });
}
function hasUnsavedAddForm() {
  const { mobile, username, password } = addMemberForm.value;
  return Boolean((mobile && mobile.trim()) || (username && username.trim()) || password);
}
function handleAddDialogBeforeClose(done) {
  if (addMemberLoading.value) return;
  if (!hasUnsavedAddForm()) {
    done();
    return;
  }
  ElMessageBox.confirm("当前表单有未保存的内容，确定关闭吗？", "提示", {
    type: "warning",
    confirmButtonText: "确定关闭",
    cancelButtonText: "继续编辑",
  })
    .then(() => done())
    .catch(() => {});
}
function requestCloseAddDialog() {
  handleAddDialogBeforeClose(() => {
    addFlag.value = false;
  });
}
function handleEditDialogBeforeClose(done) {
  if (editMemberLoading.value) return;
  if (!editInitialSnapshot.value || getEditFormSnapshot(form.value) === editInitialSnapshot.value) {
    done();
    return;
  }
  ElMessageBox.confirm("当前修改尚未保存，确定关闭吗？", "提示", {
    type: "warning",
    confirmButtonText: "确定关闭",
    cancelButtonText: "继续编辑",
  })
    .then(() => done())
    .catch(() => {});
}
function requestCloseEditDialog() {
  handleEditDialogBeforeClose(() => {
    descFlag.value = false;
  });
}
function editPerm(val) {
  descTitle.value = `查看用户 ${val.username}`;
  editInitialSnapshot.value = "";
  form.value = {};
  descFlag.value = true;
  getMemberInfo(val.id);
}
function addMember() {
  addMemberForm.value = {
    mobile: "",
    username: "",
    password: "",
  };
  addFlag.value = true;
  nextTick(() => {
    addMemberFormRef.value?.clearValidate();
  });
}
function getMemberInfo(id) {
  API_Member.getMemberInfoData(id).then((res) => {
    if (res.result) {
      form.value = { ...res.result, newPassword: "" };
      editInitialSnapshot.value = getEditFormSnapshot(form.value);
    }
  });
}
let memberListRequestId = 0;
function getData() {
  const requestId = ++memberListRequestId;
  loading.value = true;
  API_Member.getMemberListData({ ...searchForm.value })
    .then((res) => {
      if (requestId !== memberListRequestId) return;
      if (res.success && res.result) {
        init(res.result.records || []);
        total.value = res.result.total || 0;
        syncTableSelection();
      }
    })
    .catch(() => {})
    .finally(() => {
      if (requestId === memberListRequestId) loading.value = false;
    });
}
function openPicSelector() {
  picModelFlag.value = true;
  nextTick(() => {
    if (ossManageRef.value) {
      ossManageRef.value.selectImage = true;
    }
  });
}
function callbackSelected(val) {
  picModelFlag.value = false;
  form.value.face = val.url;
}
function addMemberSubmit() {
  if (addMemberLoading.value) return;
  addMemberFormRef.value.validate((valid) => {
    if (!valid) return;
    addMemberLoading.value = true;
    const payload = {
      ...addMemberForm.value,
      password: md5(addMemberForm.value.password),
    };
    API_Member.addMember(payload)
      .then((res) => {
        if (res && res.result) {
          addMemberFormRef.value.resetFields();
          getData();
          ElMessage.success("添加成功！");
          addFlag.value = false;
        }
      })
      .finally(() => {
        addMemberLoading.value = false;
      });
  });
}
function selectedRegion(val) {
  if (val.type === "select") {
    const paths = val.data.map((item) => item.name).join(",");
    const ids = val.data.map((item) => item.id).join(",");
    form.value.region = paths;
    form.value.regionId = ids;
  } else {
    form.value.region = val.data.addr;
    form.value.regionId = val.data.addrId;
  }
}
function detail(row) {
  customRouterPush({ name: "member-detail", query: { id: row.id } });
}
/** 保留浏览器原生的中键及组合键新标签页打开，普通左键沿用系统路由打开策略。 */
function handleDetailClick(event, row) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
    return;
  }
  event.preventDefault();
  detail(row);
}
function disabled(v) {
  const action = v.disabled ? "禁用" : "启用";
  let params = {
    memberIds: [v.id],
    disabled: !v.disabled,
  };
  ElMessageBox.confirm(`确认${action}此会员？`, "提示", { type: "warning" }).then(() => {
    API_Member.updateMemberStatus(params).then((res) => {
      if (res.success) {
        ElMessage.success(`${action}成功`);
        getData();
      }
    });
  }).catch(() => {});
}
function openWalletIncrease(row) {
  walletIncreaseLoading.value = false;
  walletIncreaseForm.value = { memberId: row.id, rechargeMoney: null };
  walletIncreaseFlag.value = true;
  nextTick(() => {
    walletIncreaseFormRef.value && walletIncreaseFormRef.value.resetFields();
  });
}
function submitWalletIncrease() {
  walletIncreaseFormRef.value.validate((valid) => {
    if (!valid) return;
    walletIncreaseLoading.value = true;
    API_Member.increaseMemberWallet({
      memberId: walletIncreaseForm.value.memberId,
      rechargeMoney: walletIncreaseForm.value.rechargeMoney,
    })
      .then((res) => {
        if (res && res.success) {
          ElMessage.success("充值成功");
          walletIncreaseFlag.value = false;
          getData();
        } else {
          ElMessage.error((res && res.message) || "充值失败");
        }
      })
      .finally(() => {
        walletIncreaseLoading.value = false;
      });
  });
}
function openMemberPoint(row) {
  memberPointLoading.value = false;
  memberPointForm.value = { memberId: row.id, point: null, type: "INCREASE" };
  memberPointFlag.value = true;
  nextTick(() => {
    memberPointFormRef.value && memberPointFormRef.value.resetFields();
  });
}
function submitMemberPoint() {
  memberPointFormRef.value.validate((valid) => {
    if (!valid) return;
    memberPointLoading.value = true;
    API_Member.updateMemberPoint({
      memberId: memberPointForm.value.memberId,
      point: memberPointForm.value.point,
      type: memberPointForm.value.type,
    })
      .then((res) => {
        if (res && res.success) {
          ElMessage.success("修改成功");
          memberPointFlag.value = false;
          getData();
        } else {
          ElMessage.error((res && res.message) || "修改失败");
        }
      })
      .finally(() => {
        memberPointLoading.value = false;
      });
  });
}
/** 将生日字段规范为 YYYY-MM-DD，空值或非法日期返回空字符串。 */
function formatBirthdayValue(rawBirthday) {
  if (!rawBirthday) return "";
  if (typeof rawBirthday === "string" && /^\d{4}-\d{2}-\d{2}$/.test(rawBirthday)) {
    return rawBirthday;
  }
  const time = new Date(rawBirthday);
  if (Number.isNaN(time.getTime())) return "";
  const year = time.getFullYear();
  const month = String(time.getMonth() + 1).padStart(2, "0");
  const day = String(time.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
function handleSubmitModal() {
  if (editMemberLoading.value) return;
  const { nickName, sex, face, newPassword, id, regionId, region } = form.value;
  const submit = {
    regionId,
    region,
    nickName,
    sex,
    birthday: formatBirthdayValue(form.value.birthday),
    face,
    id,
  };
  if (newPassword) {
    submit.password = md5(newPassword);
  }
  editMemberLoading.value = true;
  API_Member.updateMember(submit)
    .then((res) => {
      if (res && res.result) {
        ElMessage.success("修改成功！");
        editInitialSnapshot.value = getEditFormSnapshot(form.value);
        descFlag.value = false;
        getData();
      }
    })
    .finally(() => {
      editMemberLoading.value = false;
    });
}

onMounted(() => {
  if(!props.selectedMember){searchForm.value.tagId=String(route.query.tagId||"");searchForm.value.snapshotId=props.snapshotId||String(route.query.snapshotId||"");}
  if (route.query && route.query.groupId) {
    searchForm.value.groupId = String(route.query.groupId);
  }
  getData();
  loadMemberGroupList();
  loadMemberGradeList();
});

watch(
  () => route.query.groupId,
  (val) => {
    if (val !== undefined) {
      searchForm.value.groupId = val ? String(val) : "";
      searchForm.value.pageNumber = 1;
      getData();
    }
  }
);

// 外部通过 ref 调用（promotions/coupon-activity/coupon-publish.vue 的 memberLayoutRef.getSelection()）
defineExpose({ getSelection });
</script>
<style lang="scss" scoped>
.member-list-page .member-filter-form {
  display: block;
  :deep(.el-form-item) {
    margin-right: 0;
    margin-bottom: 16px;
  }
  :deep(.el-input),
  :deep(.el-select) {
    width: 100%;
  }
}
.member-asset-stack {
  align-items: flex-end;
}
.member-identity {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}
.member-avatar {
  width: 36px;
  height: 36px;
  flex-shrink: 0;
  border-radius: 50%;
  object-fit: cover;
}
.member-identity-text {
  min-width: 0;
  flex: 1;
}
.member-name-row {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.member-grade {
  flex-shrink: 0;
  max-width: 110px;
  :deep(.el-tag__content) {
    overflow: hidden;
    text-overflow: ellipsis;
  }
}
.member-name,
.member-account {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.member-name {
  color: #303133;
  font-weight: 600;
  line-height: 20px;
}
.member-account {
  margin-top: 2px;
  color: #606266;
  font-size: 12px;
  line-height: 18px;
}
.face {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  object-fit: cover;
}
.tabular-num {
  font-variant-numeric: tabular-nums;
}
.link-text {
  display: inline-flex;
  align-items: center;
  padding: 0;
  border: none;
  background: transparent;
  color: #2d8cf0;
  font: inherit;
  line-height: 1.4;
  cursor: pointer;
  text-decoration: none;

  &:hover {
    color: #57a3f3;
  }

  &:focus-visible {
    outline: 2px solid var(--el-color-primary, #409eff);
    outline-offset: 2px;
    border-radius: 2px;
  }
}
.op-split {
  margin: 0 8px;
  color: #dcdee2;
}

.member-tag-pills {
  display: flex;
  align-items: center;
  flex-wrap: nowrap;
  gap: 4px;
  min-width: 0;
}

.member-tag-pill {
  max-width: 84px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  background-color: #eef4ff;
  border-color: #c8dcff;
  color: #2b5ce6;
  font-weight: 500;
}

.member-tag-more {
  flex-shrink: 0;
  cursor: default;
  background-color: #f5f8ff;
  border-color: #c8dcff;
  color: #2b5ce6;
  font-weight: 500;
}

.member-tag-empty {
  color: var(--el-text-color-placeholder);
}

.member-dialog {
  :deep(.el-dialog__body) {
    overscroll-behavior: contain;
  }
}

.add-member-dialog {
  :deep(.el-input__wrapper) {
    background-color: #fff !important;
    box-shadow: 0 0 0 1px var(--el-border-color) inset !important;

    &.is-focus {
      box-shadow: 0 0 0 1px var(--el-color-primary, #409eff) inset !important;
    }
  }

  :deep(.el-input__inner) {
    background-color: transparent !important;

    &:-webkit-autofill,
    &:-webkit-autofill:hover,
    &:-webkit-autofill:focus,
    &:-webkit-autofill:active {
      -webkit-box-shadow: 0 0 0 1000px #fff inset !important;
      box-shadow: 0 0 0 1000px #fff inset !important;
      -webkit-text-fill-color: #606266 !important;
      caret-color: #606266;
      transition: background-color 99999s ease-out;
    }
  }
}
</style>
