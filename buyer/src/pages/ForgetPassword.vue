<template>
  <AuthLayout
    headline="验证手机，重置密码"
    subtitle="通过已绑定手机号完成安全校验后，即可为账号设置新的登录密码。"
    @backdrop-click="hideVerify"
  >
    <template #header-action>
      记起密码了？<router-link to="/login">返回登录</router-link>
    </template>

    <h2 class="card-heading">找回密码</h2>

    <!-- 真实的 2 步重置进度 -->
    <ol class="step-track" aria-label="重置密码步骤">
      <li :class="['step-node', step === 0 ? 'is-current' : 'is-done']">
        1. 验证手机号
      </li>
      <li class="step-sep" aria-hidden="true">/</li>
      <li :class="['step-node', step === 1 ? 'is-current' : '']">
        2. 设置新密码
      </li>
    </ol>

    <!-- 第一步：验证手机号与短信验证码 -->
    <el-form
      ref="formFirstRef"
      :model="formFirst"
      :rules="ruleFirst"
      v-show="step === 0"
      @submit.prevent="next"
    >
      <el-form-item prop="mobile">
        <el-input
          v-model.trim="formFirst.mobile"
          type="tel"
          inputmode="tel"
          maxlength="11"
          clearable
          autocomplete="tel"
          aria-label="绑定手机号"
          placeholder="请输入绑定的 11 位手机号"
        />
      </el-form-item>

      <el-form-item prop="code">
        <el-input
          v-model.trim="formFirst.code"
          type="text"
          inputmode="numeric"
          maxlength="6"
          clearable
          autocomplete="one-time-code"
          aria-label="短信验证码"
          placeholder="请输入短信验证码"
        >
          <template #append>
            <el-button :disabled="time !== 60" @click.stop="sendCode">
              {{ codeMsg }}
            </el-button>
          </template>
        </el-input>
      </el-form-item>

      <el-form-item class="submit-item">
        <el-button class="auth-primary-btn" native-type="submit" :loading="loading">
          下一步
        </el-button>
      </el-form-item>
    </el-form>

    <!-- 第二步：设置并确认新密码 -->
    <el-form
      ref="formRef"
      :model="form"
      :rules="ruleSecond"
      v-show="step === 1"
      @submit.prevent="handleSubmit"
    >
      <el-form-item prop="password">
        <el-input
          v-model="form.password"
          type="password"
          show-password
          clearable
          autocomplete="new-password"
          aria-label="新密码"
          placeholder="请输入新密码（至少 6 位）"
        />
      </el-form-item>

      <el-form-item prop="oncePasd">
        <el-input
          v-model="form.oncePasd"
          type="password"
          show-password
          clearable
          autocomplete="new-password"
          aria-label="确认新密码"
          placeholder="请再次输入新密码"
        />
      </el-form-item>

      <el-form-item class="submit-item">
        <el-button class="auth-primary-btn" native-type="submit" :loading="loading1">
          确认重置密码
        </el-button>
      </el-form-item>
    </el-form>

    <div class="card-footer">
      <router-link to="/login" class="back-login-link">返回账号登录</router-link>
      <router-link to="/signUp" class="aux-link">注册新账号</router-link>
    </div>

    <template #overlay>
      <Verify
        ref="verifyRef"
        class="verify-con"
        :verifyType="verifyType"
        @change="verifyChange"
      />
    </template>
  </AuthLayout>
</template>

<script setup>
import { onBeforeUnmount, onMounted, reactive, ref } from "vue";
import { useRouter } from "vue-router";
import AuthLayout from "@/components/auth/AuthLayout.vue";
import { Message } from "@/utils/message";
import * as RegExp from "@/plugins/RegExp.js";
import { md5 } from "@/plugins/md5.js";
import * as apiLogin from "@/api/login.js";
import { sendSms } from "@/api/common.js";
import Verify from "@/components/verify";

defineOptions({ name: "ForgetPassword" });

const router = useRouter();

const loading = ref(false);
const loading1 = ref(false);
const step = ref(0);
const verifyStatus = ref(false);
const verifyType = ref("FIND_USER");
const codeMsg = ref("获取验证码");
const interval = ref(null);
const time = ref(60);

const formFirst = reactive({
  mobile: "",
  code: "",
});
const form = reactive({
  password: "",
  oncePasd: "",
});

const ruleFirst = {
  mobile: [
    { required: true, message: "请输入手机号", trigger: "blur" },
    { pattern: RegExp.mobile, trigger: "blur", message: "请输入正确的 11 位手机号" },
  ],
  code: [{ required: true, message: "请输入短信验证码", trigger: "blur" }],
};

/** 校验两次输入的新密码一致 */
function validateConfirmPassword(_rule, value, callback) {
  if (!value) {
    callback(new Error("请再次输入新密码"));
    return;
  }
  if (value !== form.password) {
    callback(new Error("两次输入的密码不一致"));
    return;
  }
  callback();
}

const ruleSecond = {
  password: [
    { required: true, message: "请输入新密码", trigger: "blur" },
    { pattern: RegExp.password, message: "密码不能少于 6 位", trigger: "blur" },
  ],
  oncePasd: [{ validator: validateConfirmPassword, trigger: "blur" }],
};

const formFirstRef = ref(null);
const formRef = ref(null);
const verifyRef = ref(null);

/** 关闭滑块安全验证弹层 */
function hideVerify() {
  verifyRef.value?.close?.();
}

/** 校验短信验证码并进入设置新密码步骤 */
function next() {
  if (loading.value) return;
  formFirstRef.value.validate((valid) => {
    if (!valid) return;
    loading.value = true;
    apiLogin
      .validateCode({ ...formFirst })
      .then((res) => {
        if (res.success) {
          step.value = 1;
        } else {
          Message.warning(res.message || "验证码校验失败");
        }
      })
      .finally(() => {
        loading.value = false;
      });
  });
}

/** 提交新密码并跳转登录页 */
function handleSubmit() {
  if (loading1.value) return;
  formRef.value.validate((valid) => {
    if (!valid) return;
    loading1.value = true;
    const payload = {
      mobile: formFirst.mobile,
      password: md5(form.password),
    };
    apiLogin
      .resetPassword(payload)
      .then((res) => {
        if (res.success) {
          Message.success("密码重置成功，请使用新密码登录");
          router.push("/login");
        } else {
          Message.warning(res.message || "密码重置失败");
        }
      })
      .finally(() => {
        loading1.value = false;
      });
  });
}

/** 校验手机号并直接唤起滑块发送验证码（与登录/注册交互一致） */
function sendCode() {
  if (time.value !== 60) return;
  if (!formFirst.mobile) {
    Message.warning("请先填写手机号");
    return;
  }
  if (!RegExp.mobile.test(formFirst.mobile)) {
    Message.warning("请输入正确的 11 位手机号");
    return;
  }
  verifyRef.value?.init();
}

/** 滑块通过后发送找回密码短信并开启倒计时 */
function dispatchSms() {
  sendSms({
    mobile: formFirst.mobile,
    verificationEnums: "FIND_USER",
  })
    .then((res) => {
      if (res.success) {
        Message.success("验证码发送成功");
        clearInterval(interval.value);
        interval.value = setInterval(() => {
          time.value -= 1;
          if (time.value <= 0) {
            time.value = 60;
            codeMsg.value = "重新获取";
            verifyStatus.value = false;
            clearInterval(interval.value);
          } else {
            codeMsg.value = `${time.value}s 后重发`;
          }
        }, 1000);
      } else {
        verifyStatus.value = false;
        Message.warning(res.message || "验证码发送失败");
      }
    })
    .catch(() => {
      verifyStatus.value = false;
    });
}

/** 滑块验证通过回调 */
function verifyChange(con) {
  if (!con.status) return;
  hideVerify();
  verifyStatus.value = true;
  dispatchSms();
}

onBeforeUnmount(() => {
  clearInterval(interval.value);
});

onMounted(() => {
  formFirstRef.value?.resetFields();
});
</script>

<style scoped lang="scss">
.card-heading {
  margin: 0 0 10px;
  font-size: 20px;
  font-weight: 600;
  line-height: 28px;
  color: #14171f;
}

.step-track {
  list-style: none;
  margin: 0 0 24px;
  padding: 0 0 14px;
  border-bottom: 1px solid #eef0f3;
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  line-height: 20px;
  color: #6b7280;
}

.step-node {
  &.is-current {
    color: #14171f;
    font-weight: 600;
  }

  &.is-done {
    color: #19be6b;
    font-weight: 500;
  }
}

.step-sep {
  color: #c5cad3;
}

.submit-item {
  margin-bottom: 6px !important;
}

.card-footer {
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid #eef0f3;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 13px;
  line-height: 20px;
}

.back-login-link {
  color: #14171f;
  font-weight: 500;
  text-decoration: none;
  text-underline-offset: 3px;
  transition: color 180ms cubic-bezier(0.22, 1, 0.36, 1);

  &:hover {
    color: $theme_color;
    text-decoration: underline;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
    border-radius: 3px;
  }
}

.aux-link {
  color: #5c6370;
  text-decoration: none;
  text-underline-offset: 3px;
  transition: color 180ms cubic-bezier(0.22, 1, 0.36, 1);

  &:hover {
    color: $theme_color;
    text-decoration: underline;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
    border-radius: 3px;
  }
}

.verify-con {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  z-index: 20;
}
</style>
