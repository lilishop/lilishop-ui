<template>
  <div class="safe-page">
    <header class="page-head">
      <h1 class="page-title">账户安全</h1>
      <p class="page-sub">管理登录密码与第三方快捷登录绑定</p>
    </header>

    <div class="safe-list">
      <div v-if="maskedMobile" class="safe-row">
        <div class="safe-main">
          <div class="safe-title-row">
            <h2 class="safe-title">绑定手机</h2>
            <span class="safe-status is-success">已绑定</span>
          </div>
          <p class="safe-desc">当前绑定手机号 {{ maskedMobile }}，用于登录验证与密码找回</p>
        </div>
      </div>

      <div class="safe-row">
        <div class="safe-main">
          <div class="safe-title-row">
            <h2 class="safe-title">登录密码</h2>
            <span class="safe-status is-success">已设置</span>
          </div>
          <p class="safe-desc">建议定期更改包含字母与数字的密码，降低账号被盗风险</p>
        </div>
        <div class="safe-action">
          <el-button size="small" @click="modifyPwd">修改密码</el-button>
        </div>
      </div>

      <div class="safe-row">
        <div class="safe-main">
          <div class="safe-title-row">
            <h2 class="safe-title">微信账号绑定</h2>
            <span v-if="connectLoading" class="safe-status is-muted">查询中...</span>
            <span
              v-else
              class="safe-status"
              :class="isBound(wechatConnect.type) ? 'is-success' : 'is-muted'"
            >
              {{ isBound(wechatConnect.type) ? "已绑定" : "未绑定" }}
            </span>
          </div>
          <p class="safe-desc">绑定微信后可使用微信快捷登录商城账户</p>
        </div>
        <div class="safe-action">
          <el-button
            v-if="!isBound(wechatConnect.type)"
            type="primary"
            size="small"
            :disabled="connectLoading"
            @click="openBindModal(wechatConnect)"
          >
            去绑定
          </el-button>
          <el-button
            v-else
            size="small"
            :disabled="connectLoading"
            @click="confirmUnbind(wechatConnect)"
          >
            解除绑定
          </el-button>
        </div>
      </div>
    </div>

    <el-dialog
      v-model="bindModalVisible"
      :title="`绑定${bindForm.typeLabel || '第三方账户'}`"
      width="460px"
      :close-on-click-modal="false"
      @closed="resetBindForm"
    >
      <div v-if="bindForm.type === 'WECHAT'" class="wechat-qr-panel">
        <div class="wechat-qr-box">
          <div v-if="qrCodeLoading" class="wechat-qr-state">二维码加载中...</div>
          <img
            v-else-if="qrCodeSrc"
            class="wechat-qr-img"
            :src="qrCodeSrc"
            alt="微信公众号绑定二维码"
          />
          <div v-else class="wechat-qr-state">二维码获取失败，请点击下方刷新重试</div>
        </div>
        <p class="wechat-qr-tip">请使用微信扫码完成关注或授权，随后点击「我已完成绑定」验证状态</p>
        <div class="wechat-qr-actions">
          <el-button size="small" :loading="qrCodeLoading" @click="fetchWechatQrCode">
            刷新二维码
          </el-button>
          <el-button type="primary" size="small" :loading="bindSubmitLoading" @click="submitBind">
            我已完成绑定
          </el-button>
        </div>
      </div>

      <el-form v-else label-width="110px" label-position="left">
        <el-form-item label="绑定渠道">
          <el-input v-model="bindForm.typeLabel" disabled />
        </el-form-item>
        <el-form-item label="OpenID/UnionID">
          <el-input v-model="bindForm.unionID" placeholder="请输入 OpenID 或 UnionID" />
        </el-form-item>
      </el-form>

      <template v-if="bindForm.type !== 'WECHAT'" #footer>
        <div class="dialog-footer">
          <el-button size="small" @click="bindModalVisible = false">取消</el-button>
          <el-button type="primary" size="small" :loading="bindSubmitLoading" @click="submitBind">
            确定
          </el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from "vue";
import { useRouter } from "vue-router";
import { Message, Modal } from "@/utils/message";
import storage from "@/plugins/storage";
import { secrecyMobile } from "@/plugins/filters.js";
import {
  bindThirdAccount,
  getThirdAccountBindList,
  getWechatH5QrCode,
  unbindThirdAccount,
} from "@/api/login.js";

defineOptions({ name: "AccountSafe" });

const router = useRouter();

const connectLoading = ref(false);
const bindModalVisible = ref(false);
const bindSubmitLoading = ref(false);
const connectBoundTypes = ref([]);
const thirdAccountTypes = ref([{ type: "WECHAT", label: "微信" }]);
const qrCodeLoading = ref(false);
const qrCodeBase64 = ref("");
const maskedMobile = ref("");
const bindForm = reactive({
  type: "",
  typeLabel: "",
  unionID: "",
});

const wechatConnect = computed(() => thirdAccountTypes.value[0]);
const qrCodeSrc = computed(() => {
  if (!qrCodeBase64.value) return "";
  if (qrCodeBase64.value.startsWith("data:image")) return qrCodeBase64.value;
  return `data:image/png;base64,${qrCodeBase64.value}`;
});

/**
 * 读取本地缓存的当前账号手机号并做脱敏展示
 */
function loadAccountMobile() {
  try {
    const raw = storage.getItem("userInfo");
    const info = raw ? JSON.parse(raw) : null;
    maskedMobile.value = info?.mobile ? secrecyMobile(info.mobile) : "";
  } catch {
    maskedMobile.value = "";
  }
}

/**
 * 跳转至修改登录密码页
 */
function modifyPwd() {
  router.push({ name: "ModifyPwd", query: { status: 1 } });
}

/**
 * 判断指定第三方渠道是否已绑定
 * @param {string} type 渠道类型编码
 * @returns {boolean} 是否已绑定
 */
function isBound(type) {
  return connectBoundTypes.value.includes(type);
}

/**
 * 拉取当前账户已绑定的第三方渠道列表
 * @returns {Promise} 请求 Promise
 */
function refreshConnectBinds() {
  connectLoading.value = true;
  return getThirdAccountBindList()
    .then((res) => {
      if (res && res.success) {
        connectBoundTypes.value = Array.isArray(res.result) ? res.result : [];
      }
    })
    .finally(() => {
      connectLoading.value = false;
    });
}

/**
 * 打开第三方绑定弹窗，微信渠道自动拉取扫码二维码
 * @param {object} item 渠道配置项
 */
function openBindModal(item) {
  bindForm.type = item.type;
  bindForm.typeLabel = item.label;
  bindForm.unionID = "";
  qrCodeBase64.value = "";
  bindModalVisible.value = true;
  if (item.type === "WECHAT") {
    fetchWechatQrCode();
  }
}

/**
 * 关闭弹窗后重置绑定表单与二维码状态
 */
function resetBindForm() {
  bindForm.type = "";
  bindForm.typeLabel = "";
  bindForm.unionID = "";
  qrCodeLoading.value = false;
  qrCodeBase64.value = "";
  bindSubmitLoading.value = false;
}

/**
 * 拉取微信公众号绑定二维码
 */
function fetchWechatQrCode() {
  if (bindForm.type !== "WECHAT") return;
  let userId = "";
  try {
    const rawUserInfo = storage.getItem("userInfo");
    const userInfo = rawUserInfo ? JSON.parse(rawUserInfo) : null;
    userId = userInfo && userInfo.id ? String(userInfo.id) : "";
  } catch {
    userId = "";
  }
  if (!userId) {
    qrCodeBase64.value = "";
    Message.error("未获取到当前用户信息，请重新登录后重试");
    return;
  }
  qrCodeLoading.value = true;
  getWechatH5QrCode({ scene: userId })
    .then((res) => {
      if (res && res.success) {
        qrCodeBase64.value = res.result || "";
        return;
      }
      qrCodeBase64.value = "";
      Message.error((res && res.message) || "二维码获取失败");
    })
    .catch(() => {
      qrCodeBase64.value = "";
    })
    .finally(() => {
      qrCodeLoading.value = false;
    });
}

/**
 * 校验并确认第三方账户绑定状态
 */
function submitBind() {
  if (bindSubmitLoading.value) return;
  if (bindForm.type === "WECHAT" && !bindForm.unionID) {
    bindSubmitLoading.value = true;
    refreshConnectBinds()
      .then(() => {
        if (isBound(bindForm.type)) {
          Message.success("微信绑定成功");
          bindModalVisible.value = false;
          resetBindForm();
          return;
        }
        Message.warning("暂未检测到绑定，请扫码完成后重试");
      })
      .finally(() => {
        bindSubmitLoading.value = false;
      });
    return;
  }
  if (!bindForm.type) {
    Message.error("绑定类型不能为空");
    return;
  }
  if (!bindForm.unionID) {
    Message.error("请输入 OpenID 或 UnionID");
    return;
  }

  bindSubmitLoading.value = true;
  bindThirdAccount({ unionID: bindForm.unionID, type: bindForm.type })
    .then((res) => {
      if (res && res.success) {
        Message.success("绑定成功");
        bindModalVisible.value = false;
        resetBindForm();
        refreshConnectBinds();
      }
    })
    .finally(() => {
      bindSubmitLoading.value = false;
    });
}

/**
 * 二次确认解除第三方账号绑定
 * @param {object} item 渠道配置项
 */
function confirmUnbind(item) {
  Modal.confirm({
    title: "解除绑定",
    content: `确定要解除 ${item.label} 账号绑定吗？`,
    onOk: () => {
      unbindThirdAccount({ type: item.type }).then((res) => {
        if (res && res.success) {
          Message.success("解绑成功");
          refreshConnectBinds();
        }
      });
    },
    onCancel: () => {},
  });
}

onMounted(() => {
  loadAccountMobile();
  refreshConnectBinds();
});
</script>

<style scoped lang="scss">
.safe-page {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.page-head {
  padding-bottom: 18px;
  border-bottom: 1px solid #eef0f3;
}

.page-title {
  margin: 0;
  color: #14171f;
  font-size: 20px;
  font-weight: 600;
  line-height: 28px;
}

.page-sub {
  margin: 4px 0 0;
  color: #6b7280;
  font-size: 13px;
  line-height: 20px;
}

.safe-list {
  display: flex;
  flex-direction: column;
}

.safe-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 20px 0;
  border-bottom: 1px solid #f0f2f5;

  &:first-child {
    padding-top: 6px;
  }

  &:last-child {
    border-bottom: none;
  }
}

.safe-main {
  flex: 1;
  min-width: 0;
}

.safe-title-row {
  display: flex;
  align-items: baseline;
  gap: 12px;
}

.safe-title {
  margin: 0;
  color: #14171f;
  font-size: 15px;
  font-weight: 600;
  line-height: 22px;
}

.safe-status {
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;

  &.is-success {
    color: #15803d;
  }

  &.is-muted {
    color: #8c929f;
  }
}

.safe-desc {
  margin: 5px 0 0;
  color: #6b7280;
  font-size: 13px;
  line-height: 20px;
  font-variant-numeric: tabular-nums;
}

.safe-action {
  flex-shrink: 0;
}

.wechat-qr-panel {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 6px 0 4px;
}

.wechat-qr-box {
  width: 196px;
  height: 196px;
  border: 1px solid #ebedf0;
  border-radius: 10px;
  background: #f7f8fa;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px;
  box-sizing: border-box;
}

.wechat-qr-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
}

.wechat-qr-state {
  color: #8c929f;
  font-size: 13px;
  line-height: 20px;
  text-align: center;
  padding: 0 12px;
}

.wechat-qr-tip {
  margin: 14px 0 0;
  color: #6b7280;
  font-size: 13px;
  line-height: 20px;
  text-align: center;
}

.wechat-qr-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 18px;

  .el-button {
    margin: 0;
  }
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 8px;

  .el-button {
    margin: 0;
  }
}

@media (max-width: 640px) {
  .safe-row {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
