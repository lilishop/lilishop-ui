<template>
  <div class="profile-page">
    <header class="page-head">
      <h1 class="page-title">用户信息</h1>
      <p class="page-sub">管理个人头像、昵称及基础资料</p>
    </header>

    <el-form
      ref="formRef"
      :model="formItem"
      :rules="rules"
      label-width="88px"
      label-position="left"
      class="profile-form"
    >
      <el-form-item label="头像" class="avatar-form-item">
        <div class="avatar-upload">
          <el-avatar v-if="formItem.face" :src="formItem.face" :size="72" />
          <el-avatar v-else :size="72">
            <el-icon><User /></el-icon>
          </el-avatar>
          <div class="avatar-actions">
            <el-upload
              :show-file-list="false"
              accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
              :action="action"
              :headers="accessToken"
              :disabled="uploading"
              :before-upload="beforeAvatarUpload"
              :on-success="handleSuccess"
              :on-error="handleUploadError"
            >
              <el-button size="small" :loading="uploading">
                {{ uploading ? "上传中..." : "更换头像" }}
              </el-button>
            </el-upload>
            <p class="upload-hint">支持 JPG、PNG、WebP 格式，大小不超过 2MB</p>
          </div>
        </div>
      </el-form-item>

      <el-form-item v-if="formItem.username || formItem.mobile" label="当前账号">
        <div class="account-readonly">
          <span v-if="formItem.username" class="account-text">{{ formItem.username }}</span>
          <span v-if="formItem.username && formItem.mobile" class="account-sep" aria-hidden="true">·</span>
          <span v-if="formItem.mobile" class="account-text">{{ $filters.secrecyMobile(formItem.mobile) }}</span>
          <button type="button" class="safe-link" @click="goAccountSafe">账户安全 ›</button>
        </div>
      </el-form-item>

      <el-form-item label="昵称" prop="nickName">
        <el-input
          v-model="formItem.nickName"
          class="profile-field"
          maxlength="16"
          show-word-limit
          placeholder="请输入昵称"
        />
      </el-form-item>

      <el-form-item label="生日">
        <el-date-picker
          v-model="formItem.birthday"
          class="profile-field"
          type="date"
          :disabled-date="disableFutureDate"
          placeholder="选择您的生日"
        />
      </el-form-item>

      <el-form-item label="性别">
        <div class="gender-group" role="radiogroup" aria-label="性别">
          <button
            v-for="option in GENDER_OPTIONS"
            :key="option.value"
            type="button"
            role="radio"
            class="gender-btn"
            :class="{ 'is-selected': Number(formItem.sex) === option.value }"
            :aria-checked="Number(formItem.sex) === option.value"
            @click="formItem.sex = option.value"
          >
            {{ option.label }}
          </button>
        </div>
      </el-form-item>

      <div class="action-bar">
        <el-button type="primary" size="small" :loading="saving" @click="save">
          保存修改
        </el-button>
      </div>
    </el-form>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { Message } from "@/utils/message";
import { editMemberInfo } from "@/api/account.js";
import { getMemberMsg } from "@/api/login.js";
import { buyerUrl } from "@/plugins/request.js";
import storage from "@/plugins/storage.js";
import { User } from "@element-plus/icons-vue";

defineOptions({ name: "Profile" });

const MAX_AVATAR_SIZE = 2 * 1024 * 1024;
const ALLOWED_AVATAR_TYPES = ["image/jpeg", "image/png", "image/webp"];
const ALLOWED_AVATAR_EXT = /\.(jpe?g|png|webp)$/i;
const GENDER_OPTIONS = [
  { label: "男", value: 1 },
  { label: "女", value: 0 },
];

const route = useRoute();
const router = useRouter();

const formRef = ref(null);
const uploading = ref(false);
const saving = ref(false);

const rules = {
  nickName: [
    {
      required: true,
      trigger: "blur",
      validator: (_rule, value, callback) => {
        const trimmed = String(value || "").trim();
        if (!trimmed) {
          callback(new Error("用户昵称不能为空"));
          return;
        }
        if (trimmed.length > 16) {
          callback(new Error("用户昵称不能超过 16 个字符"));
          return;
        }
        callback();
      },
    },
  ],
};

const formItem = ref({});
const action = buyerUrl + "/buyer/common/upload/file";
const accessToken = reactive({});

onMounted(() => {
  accessToken.accessToken = storage.getItem("accessToken");
  loadUserInfo();
});

/**
 * 加载当前登录会员资料，本地无缓存时从服务端拉取
 */
function loadUserInfo() {
  const rawUserInfo = storage.getItem("userInfo");
  if (rawUserInfo) {
    try {
      applyUserInfo(JSON.parse(rawUserInfo));
      return;
    } catch {
      storage.removeItem("userInfo");
    }
  }
  if (!storage.getItem("accessToken")) {
    redirectToLogin();
    return;
  }
  getMemberMsg()
    .then((res) => {
      if (res.success && res.result) {
        storage.setItem("userInfo", res.result);
        applyUserInfo(res.result);
      } else {
        redirectToLogin();
      }
    })
    .catch(() => {
      redirectToLogin();
    });
}

/**
 * 将会员资料回填到表单并规范化生日字段
 * @param {object} userInfo 会员信息对象
 */
function applyUserInfo(userInfo) {
  formItem.value = { ...userInfo };
  formItem.value.birthday = normalizeBirthday(formItem.value.birthday);
}

/**
 * 跳转登录页并保留回跳路径
 */
function redirectToLogin() {
  router.push({
    path: "/login",
    query: {
      rePath: route.path,
      query: JSON.stringify(route.query || {}),
    },
  });
}

/**
 * 跳转至账户安全页
 */
function goAccountSafe() {
  router.push({ name: "AccountSafe" });
}

/**
 * 禁止选择晚于今天的生日日期
 * @param {Date} date 日历单元格日期
 * @returns {boolean} 是否禁用
 */
function disableFutureDate(date) {
  return date.getTime() > Date.now();
}

/**
 * 将后端返回的日期字符串或时间戳转为 Date 对象
 * @param {string|number|Date} value 原始生日值
 * @returns {Date|string} 规范化后的日期对象或空串
 */
function normalizeBirthday(value) {
  if (!value) return "";
  if (value instanceof Date) return value;
  if (typeof value === "number") return new Date(value);
  if (typeof value === "string") {
    const m = value.match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (m) return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    const d = new Date(value);
    return isNaN(d.getTime()) ? "" : d;
  }
  return "";
}

/**
 * 格式化生日为接口要求的 YYYY-MM-DD 字符串
 * @param {string|Date} value 表单生日值
 * @returns {string|null} 格式化日期或 null
 */
function formatBirthday(value) {
  if (!value) return null;
  if (typeof value === "string") {
    const m = value.match(/^(\d{4})-(\d{2})-(\d{2})/);
    return m ? `${m[1]}-${m[2]}-${m[3]}` : null;
  }
  const d = value instanceof Date ? value : new Date(value);
  if (isNaN(d.getTime())) return null;
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

/**
 * 上传头像前校验文件格式与体积上限（2MB）
 * @param {File} rawFile 待上传文件
 * @returns {boolean} 是否允许上传
 */
function beforeAvatarUpload(rawFile) {
  const validType =
    ALLOWED_AVATAR_TYPES.includes(rawFile.type) || ALLOWED_AVATAR_EXT.test(rawFile.name || "");
  if (!validType) {
    Message.warning("请上传 JPG、PNG 或 WebP 格式的图片");
    return false;
  }
  if (rawFile.size > MAX_AVATAR_SIZE) {
    Message.warning("头像图片大小不能超过 2MB");
    return false;
  }
  uploading.value = true;
  return true;
}

/**
 * 处理头像上传成功回调，仅在接口返回有效图片地址时更新头像
 * @param {object} res 上传接口响应
 */
function handleSuccess(res) {
  uploading.value = false;
  if (res && res.success && res.result) {
    formItem.value.face = res.result;
    Message.success("头像已上传，点击保存修改生效");
  } else {
    Message.error(res?.message || "头像上传失败，请重试");
  }
}

/**
 * 处理头像上传网络或服务端异常
 */
function handleUploadError() {
  uploading.value = false;
  Message.error("头像上传失败，请检查网络后重试");
}

/**
 * 校验并保存个人资料修改，成功后刷新缓存与顶栏/侧边栏展示
 */
function save() {
  if (saving.value || uploading.value) return;
  formRef.value.validate((valid) => {
    if (!valid) return;
    const params = {
      birthday: formatBirthday(formItem.value.birthday),
      face: formItem.value.face,
      nickName: String(formItem.value.nickName || "").trim(),
      sex: formItem.value.sex,
    };
    saving.value = true;
    editMemberInfo(params)
      .then((res) => {
        if (res.success) {
          Message.success("修改个人资料成功");
          storage.setItem("userInfo", res.result);
          router.go(0);
        }
      })
      .finally(() => {
        saving.value = false;
      });
  });
}
</script>

<style scoped lang="scss">
.profile-page {
  display: flex;
  flex-direction: column;
  gap: 24px;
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

.profile-form {
  max-width: 520px;

  :deep(.el-form-item) {
    margin-bottom: 22px;
    align-items: center;
  }

  :deep(.el-form-item__label) {
    height: auto;
    line-height: 22px;
    color: #374151;
    font-size: 14px;
    font-weight: 500;
  }

  :deep(.el-input__wrapper),
  :deep(.el-date-editor.el-input__wrapper) {
    min-height: 36px;
    border-radius: 6px;
  }
}

.avatar-form-item {
  align-items: center;
}

.avatar-upload {
  display: flex;
  align-items: center;
  gap: 18px;
}

.avatar-actions {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;

  :deep(.el-upload) {
    display: flex;
    align-items: center;
  }
}

.upload-hint {
  margin: 0;
  color: #8c929f;
  font-size: 12px;
  line-height: 18px;
}

.account-readonly {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 14px;
  line-height: 22px;
  font-variant-numeric: tabular-nums;
}

.account-text {
  color: #1f2430;
}

.account-sep {
  color: #cbd5e1;
}

.safe-link {
  border: none;
  background: transparent;
  padding: 0;
  margin-left: 4px;
  color: #6b7280;
  font-family: inherit;
  font-size: 13px;
  cursor: pointer;
  transition: color 0.18s ease;

  &:hover {
    color: $theme_color;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
    border-radius: 3px;
  }
}

.profile-field {
  width: 340px;
  max-width: 100%;
}

:deep(.profile-field.el-date-editor) {
  width: 340px;
  max-width: 100%;
}

.gender-group {
  display: flex;
  align-items: center;
  gap: 10px;
}

.gender-btn {
  min-width: 72px;
  padding: 6px 18px;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  background: #f7f8fa;
  color: #5a606c;
  font-family: inherit;
  font-size: 13px;
  line-height: 20px;
  cursor: pointer;
  transition: color 0.18s ease, border-color 0.18s ease, background-color 0.18s ease;

  &:hover {
    border-color: #cbd5e1;
    color: #14171f;
  }

  &.is-selected {
    border-color: $theme_color;
    background: #fff;
    color: $theme_color;
    font-weight: 600;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
  }
}

.action-bar {
  padding-left: 88px;
  margin-top: 28px;
}

@media (max-width: 640px) {
  .action-bar {
    padding-left: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .safe-link,
  .gender-btn {
    transition: none;
  }
}
</style>
