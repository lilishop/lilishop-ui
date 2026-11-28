<template>
  <div class="mgmt-page message-template-page">
    <el-card shadow="never" class="mgmt-table-card">
      <div class="toolbar">
        <div>
          <h1 class="toolbar-title">消息模板管理</h1>
          <div class="toolbar-sub">统一维护站内信、短信、微信公众号及小程序订阅消息的触达规则</div>
        </div>
      </div>

      <el-tabs v-model="activeTab" class="msg-tpl-tabs" @tab-change="handleTabChange">
        <el-tab-pane label="会员模板消息" name="MEMBER" />
        <el-tab-pane label="商户模板消息" name="STORE" />
        <el-tab-pane label="平台消息模板" name="PLATFORM" />
        <el-tab-pane label="渠道设置" name="SETTING" />
      </el-tabs>

      <template v-if="activeTab !== 'SETTING'">
        <el-table
          v-loading="loading"
          border
          stripe
          empty-text="暂无消息模板"
          :data="tableRows"
          style="width: 100%"
        >
          <el-table-column prop="index" label="序号" width="64" align="center">
            <template #default="{ row }">
              <span v-if="row" class="mgmt-tabular">{{ row.index }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="noticeNode" label="模板消息描述" min-width="150" show-overflow-tooltip>
            <template #default="{ row }">
              <span v-if="row" class="mgmt-cell-title">{{ row.noticeNode || "—" }}</span>
            </template>
          </el-table-column>

          <!-- 站内信开关（平台端不展示） -->
          <el-table-column v-if="activeTab !== 'PLATFORM'" label="站内信" width="84" align="center">
            <template #default="{ row }">
              <el-switch
                :model-value="isOpen(row.noticeStatus)"
                :loading="Boolean(row._switchLoading?.NOTICE)"
                :label="`${row.noticeNode || '模板'} 站内信开关`"
                :aria-label="`${row.noticeNode || '模板'} 站内信开关`"
                @change="(v) => handleSwitchChange(row, 'NOTICE', v)"
              />
            </template>
          </el-table-column>

          <!-- 短信开关 -->
          <el-table-column label="短信" width="84" align="center">
            <template #default="{ row }">
              <el-switch
                v-if="!['STORE_GOODS_ARRIVAL_REGISTERED', 'GOODS_ARRIVAL'].includes(row.sceneCode)"
                :model-value="isOpen(row.smsStatus)"
                :loading="Boolean(row._switchLoading?.SMS)"
                :label="`${row.noticeNode || '模板'} 短信开关`"
                :aria-label="`${row.noticeNode || '模板'} 短信开关`"
                @change="(v) => handleSwitchChange(row, 'SMS', v)"
              />
              <span v-else class="mgmt-cell-sub">—</span>
            </template>
          </el-table-column>

          <!-- 微信公众号开关（平台端不展示） -->
          <el-table-column v-if="activeTab !== 'PLATFORM'" label="微信公众号" width="104" align="center">
            <template #default="{ row }">
              <el-switch
                v-if="!['STORE_GOODS_ARRIVAL_REGISTERED', 'GOODS_ARRIVAL'].includes(row.sceneCode)"
                :model-value="isOpen(row.oaStatus)"
                :loading="Boolean(row._switchLoading?.WECHAT_OA)"
                :label="`${row.noticeNode || '模板'} 微信公众号开关`"
                :aria-label="`${row.noticeNode || '模板'} 微信公众号开关`"
                @change="(v) => handleSwitchChange(row, 'WECHAT_OA', v)"
              />
              <span v-else class="mgmt-cell-sub">—</span>
            </template>
          </el-table-column>

          <!-- 微信小程序订阅消息开关（仅会员端展示） -->
          <el-table-column v-if="activeTab === 'MEMBER'" label="微信小程序" width="104" align="center">
            <template #default="{ row }">
              <el-switch
                v-if="row.sceneCode !== 'GOODS_ARRIVAL'"
                :model-value="isOpen(row.mpStatus)"
                :loading="Boolean(row._switchLoading?.WECHAT_MP)"
                :label="`${row.noticeNode || '模板'} 微信小程序开关`"
                :aria-label="`${row.noticeNode || '模板'} 微信小程序开关`"
                @change="(v) => handleSwitchChange(row, 'WECHAT_MP', v)"
              />
              <span v-else class="mgmt-cell-sub">—</span>
            </template>
          </el-table-column>

          <!-- 操作列 -->
          <el-table-column
            label="操作"
            :width="activeTab === 'PLATFORM' ? 100 : (activeTab === 'STORE' ? 230 : 290)"
            align="right"
          >
            <template #default="{ row }">
              <div class="mgmt-row-actions" v-if="row.sceneCode === 'GOODS_ARRIVAL'">
                <el-button link type="primary" class="mgmt-action-link" @click="openNoticeModal(row)">站内信</el-button>
              </div>
              <div class="mgmt-row-actions" v-else-if="activeTab === 'MEMBER'">
                <el-button link type="primary" class="mgmt-action-link" @click="openNoticeModal(row)">站内信</el-button>
                <span class="mgmt-action-divider" aria-hidden="true">|</span>
                <el-button link type="primary" class="mgmt-action-link" @click="openSmsModal(row)">短信</el-button>
                <span class="mgmt-action-divider" aria-hidden="true">|</span>
                <el-button link type="primary" class="mgmt-action-link" @click="openOaModal(row)">微信公众号</el-button>
                <span class="mgmt-action-divider" aria-hidden="true">|</span>
                <el-button link type="primary" class="mgmt-action-link" @click="openMpModal(row)">微信小程序</el-button>
              </div>
              <div class="mgmt-row-actions" v-else-if="activeTab === 'STORE' && row.sceneCode === 'STORE_GOODS_ARRIVAL_REGISTERED'">
                <el-button link type="primary" class="mgmt-action-link" @click="openNoticeModal(row)">站内信</el-button>
              </div>
              <div class="mgmt-row-actions" v-else-if="activeTab === 'STORE'">
                <el-button link type="primary" class="mgmt-action-link" @click="openNoticeModal(row)">站内信</el-button>
                <span class="mgmt-action-divider" aria-hidden="true">|</span>
                <el-button link type="primary" class="mgmt-action-link" @click="openSmsModal(row)">短信</el-button>
                <span class="mgmt-action-divider" aria-hidden="true">|</span>
                <el-button link type="primary" class="mgmt-action-link" @click="openOaModal(row)">微信公众号</el-button>
              </div>
              <div class="mgmt-row-actions" v-else>
                <el-button link type="primary" class="mgmt-action-link" @click="openSmsModal(row)">短信</el-button>
              </div>
            </template>
          </el-table-column>
        </el-table>

        <div class="mgmt-pagination-wrap mt_10">
          <el-pagination
            v-model:current-page="searchForm.pageNumber"
            v-model:page-size="searchForm.pageSize"
            :total="total"
            :page-sizes="[20, 50, 100]"
            layout="total, sizes, prev, pager, next, jumper"
            size="small"
            @current-change="loadPage"
            @size-change="changePageSize"
          />
        </div>
      </template>

      <!-- 渠道设置 -->
      <div v-else class="channel-setting">
        <div class="setting-section">
          <h2 class="section-title">公众号通知设置</h2>
          <el-form
            v-loading="oaSettingLoading"
            :model="oaSettingForm"
            label-width="140px"
            class="setting-form"
            @submit.prevent="saveOaSetting"
          >
            <el-form-item label="开启公众号通知">
              <el-switch v-model="oaSettingForm.enabled" />
              <span class="form-tip form-tip--inline">关闭后小程序端不展示公众号通知入口</span>
            </el-form-item>
            <el-form-item label="公众号名称">
              <el-input
                v-model="oaSettingForm.accountName"
                name="accountName"
                autocomplete="off"
                maxlength="30"
                placeholder="如：Lilishop商城"
              />
            </el-form-item>
            <el-form-item label="引导关注文章链接" :required="oaSettingForm.enabled">
              <el-input
                v-model="oaSettingForm.articleUrl"
                name="articleUrl"
                type="url"
                autocomplete="off"
                spellcheck="false"
                placeholder="https://mp.weixin.qq.com/s/xxxxxx"
              >
                <template #append>
                  <el-button :disabled="!oaSettingForm.articleUrl" @click="previewOaArticle">预览</el-button>
                </template>
              </el-input>
            </el-form-item>
            <el-divider content-position="left">服务器配置（公众号后台 → 设置与开发 → 基本配置）</el-divider>
            <el-form-item label="令牌 Token">
              <el-input
                v-model="oaSettingForm.serverToken"
                name="serverToken"
                type="password"
                show-password
                autocomplete="new-password"
                spellcheck="false"
                maxlength="32"
                placeholder="与公众号后台「服务器配置」中的 Token 保持一致"
              />
            </el-form-item>
            <el-form-item label="EncodingAESKey">
              <el-input
                v-model="oaSettingForm.encodingAesKey"
                name="encodingAesKey"
                type="password"
                show-password
                autocomplete="new-password"
                spellcheck="false"
                maxlength="43"
                show-word-limit
                placeholder="安全模式 / 兼容模式必填，明文模式可留空"
              />
            </el-form-item>
            <el-form-item label="关注自动回复">
              <el-input
                v-model="oaSettingForm.subscribeReply"
                type="textarea"
                :autosize="{ minRows: 3, maxRows: 6 }"
                maxlength="300"
                show-word-limit
                placeholder="如：绑定成功，订单发货、售后、提现结果会第一时间通知您"
              />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" native-type="submit" :loading="oaSettingSaving">保存设置</el-button>
            </el-form-item>
          </el-form>
        </div>

        <div class="setting-section">
          <h2 class="section-title">微信模板同步</h2>
          <div class="sync-row">
            <el-button type="primary" plain :loading="syncOaLoading" @click="syncOaTemplates">同步服务号模板</el-button>
            <span class="form-tip">同步微信公众号（服务号）-模板消息，行业类目：电商平台</span>
          </div>
          <div class="sync-row">
            <el-button type="primary" plain :loading="syncMpLoading" @click="syncMpTemplates">同步小程序模板</el-button>
            <span class="form-tip">同步微信小程序订阅消息模板，行业类目：电商平台</span>
          </div>
        </div>
      </div>
    </el-card>

    <!-- 1. 站内信编辑弹窗（可编辑） -->
    <el-dialog
      v-model="noticeModalVisible"
      title="站内信模板编辑"
      width="min(650px, 92vw)"
      class="msg-tpl-dialog"
      :close-on-click-modal="false"
      append-to-body
      align-center
      destroy-on-close
    >
      <el-form
        ref="noticeFormRef"
        :model="formNotice"
        :rules="noticeRules"
        label-width="110px"
        @submit.prevent="saveNoticeModal"
      >
        <el-form-item label="是否开启">
          <el-switch v-model="formNotice.status" active-value="OPEN" inactive-value="CLOSE" />
        </el-form-item>
        <el-form-item label="消息标题" prop="title">
          <el-input v-model="formNotice.title" autocomplete="off" placeholder="请输入站内信标题" />
        </el-form-item>
        <el-form-item label="模板内容" prop="content">
          <el-input
            v-model="formNotice.content"
            type="textarea"
            :autosize="{ minRows: 4, maxRows: 8 }"
            placeholder="请输入站内信正文，支持变量替换"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="noticeModalVisible = false">取消</el-button>
        <el-button type="primary" :loading="noticeSaving" @click="saveNoticeModal">确定保存</el-button>
      </template>
    </el-dialog>

    <!-- 2. 短信配置弹窗（内容严格只读） -->
    <el-dialog
      v-model="smsModalVisible"
      title="短信模板配置"
      width="min(650px, 92vw)"
      class="msg-tpl-dialog"
      :close-on-click-modal="false"
      append-to-body
      align-center
      destroy-on-close
    >
      <el-form
        ref="smsFormRef"
        :model="formSms"
        :rules="smsRules"
        label-width="120px"
        @submit.prevent="saveSmsModal"
      >
        <el-form-item label="是否开启">
          <el-switch v-model="formSms.status" active-value="OPEN" inactive-value="CLOSE" />
        </el-form-item>
        <el-form-item label="短信模板ID" prop="smsTemplateCode">
          <el-input
            v-model="formSms.smsTemplateCode"
            autocomplete="off"
            spellcheck="false"
            placeholder="如 SMS_191840050"
          />
        </el-form-item>
        <el-form-item label-width="0">
          <el-alert
            type="info"
            :closable="false"
            title="短信平台模板变量名需与消息变量一致（如订单号变量为 order_sn），正文由短信平台模板决定，此处仅作预览参考"
          />
        </el-form-item>
        <el-form-item label="模板内容">
          <el-input
            :model-value="formSms.content || '暂无内容预览'"
            type="textarea"
            :autosize="{ minRows: 3, maxRows: 6 }"
            resize="none"
            readonly
            class="readonly-textarea"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="smsModalVisible = false">取消</el-button>
        <el-button type="primary" :loading="smsSaving" @click="saveSmsModal">确定保存</el-button>
      </template>
    </el-dialog>

    <!-- 3. 微信公众号服务号配置弹窗（内容严格只读） -->
    <el-dialog
      v-model="oaModalVisible"
      title="微信公众号模板配置"
      width="min(650px, 92vw)"
      class="msg-tpl-dialog"
      :close-on-click-modal="false"
      append-to-body
      align-center
      destroy-on-close
    >
      <el-form
        ref="oaFormRef"
        :model="formOa"
        :rules="oaRules"
        label-width="120px"
        @submit.prevent="saveOaModal"
      >
        <el-form-item label="是否开启">
          <el-switch v-model="formOa.enable" />
        </el-form-item>
        <el-form-item label="微信模板ID" prop="code">
          <el-input
            v-model="formOa.code"
            autocomplete="off"
            spellcheck="false"
            placeholder="如 yp9KCxtyxbaASE1trmtnw…"
          />
        </el-form-item>
        <el-form-item label="模板格式预览">
          <el-input
            :model-value="formOa.content || '暂无格式内容'"
            type="textarea"
            :autosize="{ minRows: 4, maxRows: 7 }"
            resize="none"
            readonly
            class="readonly-textarea"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="oaModalVisible = false">取消</el-button>
        <el-button type="primary" :loading="oaSaving" @click="saveOaModal">确定保存</el-button>
      </template>
    </el-dialog>

    <!-- 4. 微信小程序订阅消息配置弹窗（内容严格只读） -->
    <el-dialog
      v-model="mpModalVisible"
      title="微信小程序订阅消息配置"
      width="min(650px, 92vw)"
      class="msg-tpl-dialog"
      :close-on-click-modal="false"
      append-to-body
      align-center
      destroy-on-close
    >
      <el-form
        ref="mpFormRef"
        :model="formMp"
        :rules="mpRules"
        label-width="130px"
        @submit.prevent="saveMpModal"
      >
        <el-form-item label="是否开启">
          <el-switch v-model="formMp.enable" />
        </el-form-item>
        <el-form-item label="订阅模板ID" prop="code">
          <el-input
            v-model="formMp.code"
            autocomplete="off"
            spellcheck="false"
            placeholder="小程序后台分配的订阅消息模板ID"
          />
        </el-form-item>
        <el-form-item label="模板格式预览">
          <el-input
            :model-value="formMp.content || '暂无格式内容'"
            type="textarea"
            :autosize="{ minRows: 4, maxRows: 7 }"
            resize="none"
            readonly
            class="readonly-textarea"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="mpModalVisible = false">取消</el-button>
        <el-button type="primary" :loading="mpSaving" @click="saveMpModal">确定保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { ElMessage } from "element-plus";
import * as API_Setting from "@/api/setting.js";
import { getSetting, setSetting } from "@/api/index";

defineOptions({ name: "messageTemplate" });

const loading = ref(false);
const noticeSaving = ref(false);
const smsSaving = ref(false);
const oaSaving = ref(false);
const mpSaving = ref(false);
const noticeFormRef = ref(null);
const smsFormRef = ref(null);
const oaFormRef = ref(null);
const mpFormRef = ref(null);
const activeTab = ref("MEMBER");

const noticeRules = {
  content: [{ required: true, message: "请输入模板内容", trigger: "blur" }],
};
const smsRules = {
  smsTemplateCode: [{ required: true, message: "请输入短信模板ID", trigger: "blur" }],
};
const oaRules = {
  code: [{ required: true, message: "请输入微信模板ID", trigger: "blur" }],
};
const mpRules = {
  code: [{ required: true, message: "请输入订阅模板ID", trigger: "blur" }],
};
const syncOaLoading = ref(false);
const syncMpLoading = ref(false);
const total = ref(0);

const searchForm = ref({
  pageNumber: 1,
  pageSize: 20,
});

const tableRows = ref([]);

// 弹窗状态与表单对象
const noticeModalVisible = ref(false);
const formNotice = ref({ id: "", sceneName: "", title: "", content: "", status: "CLOSE" });

const smsModalVisible = ref(false);
const formSms = ref({ id: "", sceneName: "", smsTemplateCode: "", content: "", status: "CLOSE" });

const oaModalVisible = ref(false);
const formOa = ref({ id: "", sceneName: "", code: "", content: "", enable: false });

const mpModalVisible = ref(false);
const formMp = ref({ id: "", sceneName: "", code: "", content: "", enable: false });

// 公众号通知设置（SettingEnum.WECHAT_OFFICIAL_ACCOUNT_SETTING）
const OA_SETTING_KEY = "WECHAT_OFFICIAL_ACCOUNT_SETTING";
const oaSettingLoading = ref(false);
const oaSettingSaving = ref(false);
const emptyOaSetting = () => ({
  enabled: false,
  accountName: "",
  articleUrl: "",
  serverToken: "",
  encodingAesKey: "",
  subscribeReply: "",
});
const oaSettingForm = ref(emptyOaSetting());

async function loadOaSetting() {
  oaSettingLoading.value = true;
  try {
    const res = await getSetting(OA_SETTING_KEY);
    const data = (res && res.success && res.result) || {};
    oaSettingForm.value = Object.assign(emptyOaSetting(), data, { enabled: data.enabled === true });
  } catch {
    ElMessage.error("加载公众号通知设置失败");
  } finally {
    oaSettingLoading.value = false;
  }
}

function previewOaArticle() {
  const url = (oaSettingForm.value.articleUrl || "").trim();
  if (!url) return;
  if (!/^https?:\/\//i.test(url)) {
    ElMessage.warning("仅支持预览 http:// 或 https:// 开头的链接");
    return;
  }
  window.open(url, "_blank", "noopener,noreferrer");
}

async function saveOaSetting() {
  if (oaSettingSaving.value) return;
  const form = oaSettingForm.value;
  const url = (form.articleUrl || "").trim();
  if (form.enabled && !url) {
    ElMessage.warning("开启公众号通知时必须配置引导关注文章链接");
    return;
  }
  if (url && !url.startsWith("https://mp.weixin.qq.com/")) {
    ElMessage.warning("文章链接必须是 https://mp.weixin.qq.com/ 开头的公众号文章地址");
    return;
  }
  const aesKey = (form.encodingAesKey || "").trim();
  if (aesKey && aesKey.length !== 43) {
    ElMessage.warning("EncodingAESKey 长度必须为 43 位");
    return;
  }
  oaSettingSaving.value = true;
  try {
    const res = await setSetting(OA_SETTING_KEY, { ...form, articleUrl: url, encodingAesKey: aesKey });
    if (res && res.success) {
      ElMessage.success("保存成功");
    } else {
      ElMessage.error((res && res.message) || "保存失败");
    }
  } catch {
    ElMessage.error("保存失败，请稍后重试");
  } finally {
    oaSettingSaving.value = false;
  }
}

function isOpen(status) {
  return String(status || "").toUpperCase() === "OPEN";
}

function wechatEnableToOpenClose(enable) {
  return enable === true || enable === "true" || enable === 1 ? "OPEN" : "CLOSE";
}

function safeText(v) {
  return v === undefined || v === null ? "" : String(v);
}

function pickByKeys(obj, keys) {
  for (let i = 0; i < keys.length; i++) {
    const val = obj ? obj[keys[i]] : "";
    if (val !== undefined && val !== null && val !== "") return val;
  }
  return "";
}

function formatOaContent(item) {
  if (!item) return "";
  const first = pickByKeys(item, ["first", "title", "name"]);
  const remark = pickByKeys(item, ["remark", "content"]);
  const keywords = Array.isArray(item.keywords)
    ? item.keywords.map((k) => pickByKeys(k, ["name", "value", "label"])).filter(Boolean).join(" / ")
    : safeText(item.keywordsText || "");
  return [first, keywords, remark].filter(Boolean).join("\n");
}

const MP_KEYWORD_LABELS = {
  GOODS_INFO: "物品名称",
  ORDER_SN: "订单编号",
  AFTER_SALE_SN: "售后单号",
  AUDIT_RESULT: "审核结果",
  CHANGE_POINT: "变动数量",
  CURRENT_POINT: "当前积分",
  POINT_TIME: "积分变更时间",
  CHANGE_AMOUNT: "变动金额",
  WALLET_BALANCE: "账户余额",
  WALLET_TIME: "时间",
  CHANGE_REASON: "变动原因",
  WITHDRAW_AMOUNT: "提现金额",
  WITHDRAW_RESULT: "提现结果",
  APPLY_TIME: "申请时间",
  WARM_REMIND: "温馨提醒",
  LOGISTICS_TIME: "发货时间",
  COMPLETE_TIME: "完成时间",
  PINTUAN_TIME: "成团时间",
  REMARK: "温馨提示",
  LOGISTICS_NAME: "快递公司",
  LOGISTICS_NO: "快递单号",
  SHOP_NAME: "商家名称",
  MEMBER_NAME: "买家昵称",
  PRICE: "订单金额",
  PAYMENT_TIME: "支付时间",
};

function formatMpContent(item) {
  if (!item) return "";
  try {
    const keys = typeof item.keywords === "string" ? JSON.parse(item.keywords) : item.keywords;
    const texts = typeof item.keywordsText === "string" ? JSON.parse(item.keywordsText) : item.keywordsText;
    if (Array.isArray(keys) && Array.isArray(texts) && keys.length === texts.length && keys.length > 0) {
      const isGoodsNameLabel = item.sceneCode !== "ORDER_DELIVER";
      return keys
        .map((k, idx) => {
          let label = MP_KEYWORD_LABELS[k] || k;
          if (isGoodsNameLabel && k === "GOODS_INFO") label = "商品名称";
          if (isGoodsNameLabel && k === "ORDER_SN") label = "订单号";
          const field = texts[idx] || "";
          const placeholder = field.includes(".DATA") ? `{{${field}}}` : `{{${field}.DATA}}`;
          return `${label}：${placeholder}`;
        })
        .join("\n");
    }
  } catch (e) {
    // fallback below
  }
  const keywordsText = safeText(item.keywordsText);
  if (keywordsText) return keywordsText;
  if (Array.isArray(item.keywords)) {
    return item.keywords.map((k) => pickByKeys(k, ["name", "value", "label"])).filter(Boolean).join(" / ");
  }
  return safeText(item.content);
}

// 加载分页
async function loadPage() {
  loading.value = true;
  try {
    const params = {
      ...searchForm.value,
      type: activeTab.value,
    };
    const res = await API_Setting.getMessageTemplateAggregatePage(params);
    if (!(res && res.success && res.result)) {
      tableRows.value = [];
      total.value = 0;
      ElMessage.error((res && res.message) || "加载消息模板失败");
      return;
    }
    const records = res.result.records || [];
    total.value = res.result.total || 0;
    tableRows.value = records.map((agg, idx) => {
      const item = { ...(agg.notice || {}) };
      const oa = agg.wechatOa;
      const mp = agg.wechatMp;
      return {
        ...item,
        smsStatus: item.smsStatus || "CLOSE",
        smsTemplateCode: item.smsTemplateCode || "",
        smsContent: item.smsContent || "",
        index: (searchForm.value.pageNumber - 1) * searchForm.value.pageSize + idx + 1,
        oaId: oa ? oa.id : "",
        oaName: oa ? pickByKeys(oa, ["name", "templateName", "title"]) : "",
        oaCode: oa ? pickByKeys(oa, ["code", "templateId"]) : "",
        oaStatus: oa ? wechatEnableToOpenClose(oa.enable) : "CLOSE",
        oaRaw: oa || null,
        oaContent: formatOaContent(oa),
        mpId: mp ? mp.id : "",
        mpName: mp ? pickByKeys(mp, ["name", "templateName", "title"]) : "",
        mpCode: mp ? pickByKeys(mp, ["code", "templateId"]) : "",
        mpStatus: mp ? wechatEnableToOpenClose(mp.enable) : "CLOSE",
        mpRaw: mp || null,
        mpContent: formatMpContent(mp),
        _switchLoading: {},
      };
    });
  } catch {
    tableRows.value = [];
    total.value = 0;
    ElMessage.error("加载消息模板失败，请稍后重试");
  } finally {
    loading.value = false;
  }
}

function handleTabChange() {
  searchForm.value.pageNumber = 1;
  if (activeTab.value === "SETTING") {
    loadOaSetting();
    return;
  }
  loadPage();
}

function changePageSize() {
  searchForm.value.pageNumber = 1;
  loadPage();
}

// 行内 Switch 快速切换（按渠道独立加锁防重入）
async function handleSwitchChange(row, channel, value) {
  if (row._switchLoading?.[channel]) return;
  const targetStatus = value ? "OPEN" : "CLOSE";
  row._switchLoading = { ...(row._switchLoading || {}), [channel]: true };
  try {
    const res = await API_Setting.updateMessageChannelSwitch({
      id: row.id,
      channel,
      status: targetStatus,
    });
    if (res && res.success) {
      if (channel === "NOTICE") row.noticeStatus = targetStatus;
      else if (channel === "SMS") row.smsStatus = targetStatus;
      else if (channel === "WECHAT_OA") row.oaStatus = targetStatus;
      else if (channel === "WECHAT_MP") row.mpStatus = targetStatus;
      ElMessage.success("开关状态已更新");
    } else {
      ElMessage.error((res && res.message) || "更新开关失败");
    }
  } catch {
    ElMessage.error("网络异常，更新开关失败");
  } finally {
    row._switchLoading = { ...(row._switchLoading || {}), [channel]: false };
  }
}

// 1. 打开站内信弹窗
function openNoticeModal(row) {
  formNotice.value = {
    id: row.id,
    sceneName: row.noticeNode,
    title: row.noticeTitle || "",
    content: row.noticeContent || "",
    status: isOpen(row.noticeStatus) ? "OPEN" : "CLOSE",
  };
  noticeModalVisible.value = true;
}

async function saveNoticeModal() {
  if (noticeSaving.value) return;
  const valid = await noticeFormRef.value?.validate().catch(() => false);
  if (!valid) return;
  noticeSaving.value = true;
  try {
    const res = await API_Setting.updateNoticeMessageTemplate({
      id: formNotice.value.id,
      title: formNotice.value.title,
      content: formNotice.value.content,
      status: formNotice.value.status,
    });
    if (res && res.success) {
      ElMessage.success("站内信配置已保存");
      noticeModalVisible.value = false;
      loadPage();
    } else {
      ElMessage.error((res && res.message) || "保存失败");
    }
  } catch {
    ElMessage.error("保存失败，请稍后重试");
  } finally {
    noticeSaving.value = false;
  }
}

// 2. 打开短信弹窗
function openSmsModal(row) {
  formSms.value = {
    id: row.id,
    sceneName: row.noticeNode,
    smsTemplateCode: row.smsTemplateCode || "",
    content: row.smsContent || "",
    status: isOpen(row.smsStatus) ? "OPEN" : "CLOSE",
  };
  smsModalVisible.value = true;
}

async function saveSmsModal() {
  if (smsSaving.value) return;
  const valid = await smsFormRef.value?.validate().catch(() => false);
  if (!valid) return;
  smsSaving.value = true;
  try {
    const res = await API_Setting.updateSmsMessageTemplateConfig({
      id: formSms.value.id,
      smsTemplateCode: formSms.value.smsTemplateCode.trim(),
      status: formSms.value.status,
    });
    if (res && res.success) {
      ElMessage.success("短信模板配置已保存");
      smsModalVisible.value = false;
      loadPage();
    } else {
      ElMessage.error((res && res.message) || "保存失败");
    }
  } catch {
    ElMessage.error("保存失败，请稍后重试");
  } finally {
    smsSaving.value = false;
  }
}

// 3. 打开微信公众号弹窗
function openOaModal(row) {
  formOa.value = {
    id: row.id,
    sceneName: row.noticeNode,
    code: row.oaCode || "",
    content: row.oaContent || "",
    enable: isOpen(row.oaStatus),
  };
  oaModalVisible.value = true;
}

async function saveOaModal() {
  if (oaSaving.value) return;
  const valid = await oaFormRef.value?.validate().catch(() => false);
  if (!valid) return;
  oaSaving.value = true;
  try {
    const res = await API_Setting.updateWechatOaMessageTemplate({
      id: formOa.value.id,
      code: formOa.value.code.trim(),
      enable: formOa.value.enable,
    });
    if (res && res.success) {
      ElMessage.success("微信公众号模板配置已保存");
      oaModalVisible.value = false;
      loadPage();
    } else {
      ElMessage.error((res && res.message) || "保存失败");
    }
  } catch {
    ElMessage.error("保存失败，请稍后重试");
  } finally {
    oaSaving.value = false;
  }
}

// 4. 打开微信小程序弹窗
function openMpModal(row) {
  formMp.value = {
    id: row.id,
    sceneName: row.noticeNode,
    code: row.mpCode || "",
    content: row.mpContent || "",
    enable: isOpen(row.mpStatus),
  };
  mpModalVisible.value = true;
}

async function saveMpModal() {
  if (mpSaving.value) return;
  const valid = await mpFormRef.value?.validate().catch(() => false);
  if (!valid) return;
  mpSaving.value = true;
  try {
    const res = await API_Setting.updateWechatMpMessageTemplate({
      id: formMp.value.id,
      code: formMp.value.code.trim(),
      enable: formMp.value.enable,
    });
    if (res && res.success) {
      ElMessage.success("微信小程序订阅消息配置已保存");
      mpModalVisible.value = false;
      loadPage();
    } else {
      ElMessage.error((res && res.message) || "保存失败");
    }
  } catch {
    ElMessage.error("保存失败，请稍后重试");
  } finally {
    mpSaving.value = false;
  }
}

// 同步微信服务号模板
async function syncOaTemplates() {
  if (syncOaLoading.value) return;
  syncOaLoading.value = true;
  try {
    const res = await API_Setting.wechatMessageSync();
    if (res && res.success) {
      if (activeTab.value !== "SETTING") {
        await loadPage();
      }
      ElMessage.success("服务号模板同步成功");
    } else {
      ElMessage.error((res && res.message) || "服务号模板同步失败");
    }
  } catch {
    ElMessage.error("服务号模板同步失败，请稍后重试");
  } finally {
    syncOaLoading.value = false;
  }
}

// 同步微信小程序模板
async function syncMpTemplates() {
  if (syncMpLoading.value) return;
  syncMpLoading.value = true;
  try {
    const res = await API_Setting.wechatMPMessageSync();
    if (res && res.success) {
      if (activeTab.value !== "SETTING") {
        await loadPage();
      }
      ElMessage.success("小程序模板同步成功");
    } else {
      ElMessage.error((res && res.message) || "小程序模板同步失败");
    }
  } catch {
    ElMessage.error("小程序模板同步失败，请稍后重试");
  } finally {
    syncMpLoading.value = false;
  }
}

onMounted(() => {
  loadPage();
});
</script>

<style scoped lang="scss">
.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;

  .toolbar-title {
    margin: 0;
    font-size: 16px;
    font-weight: 600;
    color: #303133;
  }

  .toolbar-sub {
    font-size: 12px;
    color: #606266;
    margin-top: 4px;
  }
}

.msg-tpl-tabs {
  :deep(.el-tabs__item:focus-visible) {
    outline: 2px solid var(--el-color-primary);
    outline-offset: -2px;
    border-radius: 4px;
  }
}

.form-tip {
  font-size: 12px;
  color: #606266;
  margin-top: 4px;
}

.form-tip--inline {
  margin-top: 0;
  margin-left: 10px;
}

.channel-setting {
  max-width: 860px;
}

.setting-section {
  margin-bottom: 24px;

  .section-title {
    margin: 0 0 16px;
    font-size: 14px;
    font-weight: 600;
    color: #303133;
    padding-left: 8px;
    border-left: 3px solid #409eff;
  }
}

.setting-form {
  max-width: 720px;
}

.sync-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}



:deep(.readonly-textarea .el-textarea__inner) {
  background-color: #f5f7fa;
  color: #606266;
  cursor: not-allowed;
  resize: none !important;
  overflow-y: hidden;
}
</style>
