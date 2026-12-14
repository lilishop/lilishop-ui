<!--
  Outbound Webhook 订阅端点新增与编辑弹窗组件。
  @author Bulbasaur
  @since 2026-12-08
-->
<template>
  <el-dialog
    :model-value="visible"
    :title="isEdit ? '编辑 Webhook 订阅端点' : '新增 Webhook 订阅端点'"
    width="min(640px, 92vw)"
    append-to-body
    destroy-on-close
    :close-on-click-modal="false"
    @update:model-value="emit('update:visible', $event)"
  >
    <el-form
      ref="formRef"
      :model="form"
      :rules="rules"
      label-width="110px"
      label-position="right"
    >
      <el-form-item label="订阅端名称" prop="name">
        <el-input
          v-model="form.name"
          maxlength="64"
          show-word-limit
          placeholder="例如：ERP 订单中心、WMS 仓储系统"
        />
      </el-form-item>

      <el-form-item label="回调 URL" prop="url">
        <el-input
          v-model="form.url"
          maxlength="512"
          placeholder="https://erp.example.com/webhooks/lilishop"
        />
        <div class="field-hint">
          仅支持公网 http/https 地址；后端将拦截内网、回环及云元数据地址防 SSRF。
        </div>
      </el-form-item>

      <el-form-item label="签名密钥" prop="secret">
        <div class="secret-row">
          <el-input
            v-model="form.secret"
            maxlength="128"
            clearable
            :placeholder="isEdit ? '留空则保持原签名密钥不变（至少 16 位）' : '建议点击右侧生成并妥善保存（留空将由服务端自动生成）'"
          />
          <el-button @click="handleGenerateSecret">随机生成</el-button>
          <el-button :disabled="!form.secret" @click="handleCopySecret">复制</el-button>
        </div>
        <div class="field-hint">
          用于计算请求头 <code translate="no">X-Lilishop-Signature</code>（HMAC-SHA256）。
          <template v-if="isEdit && endpoint?.maskedSecret">
            当前已保存密钥：<code translate="no">{{ endpoint.maskedSecret }}</code>
          </template>
          <template v-else-if="!isEdit">
            创建后密钥仅脱敏展示末 4 位，建议先点击「复制」妥善保存。
          </template>
        </div>
      </el-form-item>

      <el-form-item label="订阅事件" prop="subscribedEvents">
        <div class="events-box">
          <el-checkbox v-model="form.subscribeAll" @change="handleToggleAll">
            订阅全部业务事件（<code translate="no">*</code>）
          </el-checkbox>
          <el-checkbox-group
            v-if="!form.subscribeAll"
            v-model="form.eventCodes"
            class="events-grid"
            @change="handleEventsChange"
          >
            <el-checkbox
              v-for="item in selectableEvents"
              :key="item.code"
              :value="item.code"
            >
              <span>{{ item.description }}</span>
              <code class="event-code" translate="no">{{ item.code }}</code>
            </el-checkbox>
          </el-checkbox-group>
        </div>
      </el-form-item>

      <el-row :gutter="16">
        <el-col :span="12">
          <el-form-item label="请求超时" prop="timeoutMs">
            <el-input-number
              v-model="form.timeoutMs"
              :min="1000"
              :max="30000"
              :step="1000"
              controls-position="right"
              style="width: 100%"
            />
            <div class="field-hint">单位毫秒（1000 - 30000，默认 5000）</div>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="最大重试" prop="maxRetries">
            <el-input-number
              v-model="form.maxRetries"
              :min="0"
              :max="6"
              controls-position="right"
              style="width: 100%"
            />
            <div class="field-hint">指数退避重试次数（0 - 6，默认 3）</div>
          </el-form-item>
        </el-col>
      </el-row>

      <el-form-item label="启用状态" prop="enabled">
        <el-switch v-model="form.enabled" active-text="启用" inactive-text="停用" />
      </el-form-item>

      <el-form-item label="备注说明" prop="remark">
        <el-input
          v-model="form.remark"
          type="textarea"
          :rows="2"
          maxlength="255"
          show-word-limit
          placeholder="可选，记录对接系统负责人或用途说明"
        />
      </el-form-item>
    </el-form>

    <template #footer>
      <el-button :disabled="submitting" @click="emit('update:visible', false)">取消</el-button>
      <el-button type="primary" :loading="submitting" @click="handleSubmit">
        {{ isEdit ? "保存修改" : "确认创建" }}
      </el-button>
    </template>
  </el-dialog>
</template>

<script setup>
import { computed, reactive, ref, watch } from "vue";
import { ElMessage } from "element-plus";
import { createWebhookEndpoint, updateWebhookEndpoint } from "@/api/webhook";
import {
  generateWebhookSecret,
  normalizeEndpointPayload,
  parseSubscribedEvents,
} from "../helpers/webhookHelper.mjs";

const props = defineProps({
  visible: { type: Boolean, default: false },
  endpoint: { type: Object, default: null },
  eventOptions: { type: Array, default: () => [] },
});

const emit = defineEmits(["update:visible", "saved"]);

const formRef = ref(null);
const submitting = ref(false);

const isEdit = computed(() => Boolean(props.endpoint && props.endpoint.id));

/** 过滤掉仅用于连通性测试的 webhook.ping，保留可订阅的业务事件 */
const selectableEvents = computed(() =>
  (props.eventOptions || []).filter((item) => item.code !== "webhook.ping")
);

const form = reactive({
  name: "",
  url: "",
  secret: "",
  subscribeAll: false,
  eventCodes: [],
  timeoutMs: 5000,
  maxRetries: 3,
  enabled: true,
  remark: "",
});

const rules = {
  name: [
    { required: true, message: "请输入订阅端名称", trigger: "blur" },
    { max: 64, message: "名称长度不能超过 64 个字符", trigger: "blur" },
  ],
  url: [
    { required: true, message: "请输入回调 URL", trigger: "blur" },
    {
      validator: (_rule, value, callback) => {
        const text = String(value || "").trim();
        if (!/^https?:\/\/\S+$/i.test(text)) {
          callback(new Error("回调 URL 必须以 http:// 或 https:// 开头"));
          return;
        }
        callback();
      },
      trigger: "blur",
    },
  ],
  secret: [
    {
      validator: (_rule, value, callback) => {
        const text = String(value || "").trim();
        if (text && (text.length < 16 || text.length > 128)) {
          callback(new Error("签名密钥长度须在 16 到 128 位之间"));
          return;
        }
        callback();
      },
      trigger: ["blur", "change"],
    },
  ],
  subscribedEvents: [
    {
      validator: (_rule, _value, callback) => {
        if (!form.subscribeAll && (!form.eventCodes || form.eventCodes.length === 0)) {
          callback(new Error("请至少勾选一个订阅事件，或选择订阅全部事件"));
          return;
        }
        callback();
      },
      trigger: "change",
    },
  ],
};

/** 弹窗打开时按新增/编辑模式初始化表单状态 */
function resetForm() {
  const availableCodes = selectableEvents.value.map((item) => item.code);
  if (props.endpoint && props.endpoint.id) {
    const parsed = parseSubscribedEvents(props.endpoint.subscribedEvents, availableCodes);
    form.name = props.endpoint.name || "";
    form.url = props.endpoint.url || "";
    form.secret = "";
    form.subscribeAll = parsed.subscribeAll;
    form.eventCodes = parsed.eventCodes;
    form.timeoutMs = Number(props.endpoint.timeoutMs) || 5000;
    form.maxRetries = Number.isFinite(Number(props.endpoint.maxRetries))
      ? Number(props.endpoint.maxRetries)
      : 3;
    form.enabled = props.endpoint.enabled !== false;
    form.remark = props.endpoint.remark || "";
  } else {
    form.name = "";
    form.url = "";
    form.secret = generateWebhookSecret(32);
    form.subscribeAll = false;
    form.eventCodes = [];
    form.timeoutMs = 5000;
    form.maxRetries = 3;
    form.enabled = true;
    form.remark = "";
  }
  formRef.value?.clearValidate();
}

watch(
  [() => props.visible, () => props.endpoint],
  ([val]) => {
    if (val) {
      resetForm();
    }
  }
);

/** 切换全选事件时触发表单校验刷新 */
function handleToggleAll() {
  formRef.value?.validateField("subscribedEvents").catch(() => {});
}

/** 勾选具体业务事件变化时及时清理或刷新校验提示 */
function handleEventsChange() {
  formRef.value?.validateField("subscribedEvents").catch(() => {});
}

/** 生成 32 位高熵随机签名密钥 */
function handleGenerateSecret() {
  form.secret = generateWebhookSecret(32);
  formRef.value?.validateField("secret").catch(() => {});
}

/** 复制当前输入的明文密钥到剪贴板 */
async function handleCopySecret() {
  if (!form.secret) {
    return;
  }
  try {
    await navigator.clipboard.writeText(form.secret);
    ElMessage.success("签名密钥已复制");
  } catch {
    ElMessage.warning("浏览器不支持自动复制，请手动选中复制");
  }
}

/** 校验表单并提交新增或更新请求 */
async function handleSubmit() {
  if (!formRef.value || submitting.value) {
    return;
  }
  const valid = await formRef.value.validate().catch(() => false);
  if (!valid) {
    return;
  }

  submitting.value = true;
  try {
    const payload = normalizeEndpointPayload(form);
    const res = isEdit.value
      ? await updateWebhookEndpoint(props.endpoint.id, payload)
      : await createWebhookEndpoint(payload);
    if (res && res.success) {
      ElMessage.success(isEdit.value ? "订阅端点已更新" : "订阅端点创建成功");
      emit("update:visible", false);
      emit("saved");
    }
  } catch {
    // 拦截器已统一弹出错误提示，避免未捕获 Promise 异常
  } finally {
    submitting.value = false;
  }
}
</script>

<style lang="scss" scoped>
.secret-row {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
}

.field-hint {
  margin-top: 4px;
  font-size: 12px;
  line-height: 1.5;
  color: var(--el-text-color-secondary);

  code {
    padding: 1px 4px;
    border-radius: 3px;
    background: var(--el-fill-color-light);
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-size: 12px;
  }
}

.events-box {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 6px;
  background: var(--el-fill-color-blank);
}

.events-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px 12px;
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px dashed var(--el-border-color-lighter);
}

.event-code {
  margin-left: 4px;
  font-size: 11px;
  color: var(--el-text-color-secondary);
}

@media (max-width: 600px) {
  .events-grid {
    grid-template-columns: 1fr;
  }
}
</style>
