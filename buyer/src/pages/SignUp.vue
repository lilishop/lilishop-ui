<template>
  <AuthLayout
    headline="注册账号，开启选购"
    subtitle="完成手机号验证即可管理购物车、收货地址、订单与售后服务。"
    @backdrop-click="hideVerify"
  >
    <template #header-action>
      已有账号？<router-link to="/login">立即登录</router-link>
    </template>

    <h2 class="card-heading">创建账号</h2>

    <el-form
      ref="formRegistRef"
      :model="formRegist"
      :rules="ruleInline"
      @submit.prevent="handleRegist"
    >
      <el-form-item prop="username">
        <el-input
          v-model.trim="formRegist.username"
          type="text"
          clearable
          autocomplete="username"
          aria-label="用户名"
          placeholder="请设置用户名"
        />
      </el-form-item>

      <el-form-item prop="password">
        <el-input
          v-model="formRegist.password"
          type="password"
          show-password
          clearable
          autocomplete="new-password"
          aria-label="登录密码"
          placeholder="请设置登录密码（至少 6 位）"
        />
      </el-form-item>

      <el-form-item prop="mobilePhone">
        <el-input
          v-model.trim="formRegist.mobilePhone"
          type="tel"
          inputmode="tel"
          maxlength="11"
          clearable
          autocomplete="tel"
          aria-label="手机号"
          placeholder="请输入 11 位手机号"
        />
      </el-form-item>

      <el-form-item prop="code">
        <el-input
          v-model.trim="formRegist.code"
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
        <el-button
          class="auth-primary-btn"
          native-type="submit"
          :loading="submitLoading"
        >
          完成注册
        </el-button>
      </el-form-item>
    </el-form>

    <p class="agreement-line">
      点击注册即表示同意
      <router-link to="/article?id=1371992704333905920">《商城用户协议》</router-link>
      与
      <router-link to="/article?id=1371779927900160000">《隐私政策》</router-link>
    </p>

    <template #overlay>
      <Verify
        ref="verify"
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

defineOptions({ name: "SignUp" });

const router = useRouter();

const formRegist = reactive({
  mobilePhone: "",
  code: "",
  username: "",
  password: "",
});
const ruleInline = reactive({
  username: [{ required: true, message: "请输入用户名", trigger: "blur" }],
  password: [
    { required: true, message: "请输入登录密码", trigger: "blur" },
    { type: "string", min: 6, message: "密码不能少于 6 位", trigger: "blur" },
  ],
  mobilePhone: [
    { required: true, message: "请输入手机号", trigger: "blur" },
    {
      pattern: RegExp.mobile,
      trigger: "blur",
      message: "请输入正确的 11 位手机号",
    },
  ],
  code: [{ required: true, message: "请输入短信验证码", trigger: "blur" }],
});

const verifyStatus = ref(false);
const verifyType = ref("REGISTER");
const codeMsg = ref("获取验证码");
const interval = ref(null);
const time = ref(60);
const submitLoading = ref(false);

const formRegistRef = ref(null);
const verify = ref(null);

/** 关闭滑块安全验证弹层 */
function hideVerify() {
  verify.value?.close?.();
}

/** 提交注册表单并防止重复提交 */
function handleRegist() {
  if (submitLoading.value) return;
  formRegistRef.value
    .validate((valid) => {
      if (!valid) return;
      submitLoading.value = true;
      const payload = {
        ...formRegist,
        password: md5(formRegist.password),
      };
      apiLogin
        .regist(payload)
        .then((res) => {
          if (res.success) {
            Message.success("注册成功，请登录");
            router.push("/login");
          } else {
            Message.warning(res.message || "注册失败");
          }
        })
        .catch(() => {
          Message.error("注册请求失败，请稍后重试");
        })
        .finally(() => {
          submitLoading.value = false;
        });
    })
    .catch(() => {});
}

/** 校验手机号并唤起滑块安全验证 */
function sendCode() {
  if (time.value !== 60) return;
  if (!formRegist.mobilePhone) {
    Message.warning("请先填写手机号");
    return;
  }
  if (!RegExp.mobile.test(formRegist.mobilePhone)) {
    Message.warning("请输入正确的 11 位手机号");
    return;
  }
  verify.value?.init();
}

/** 发送注册短信验证码并开启倒计时 */
function dispatchSms() {
  sendSms({
    mobile: formRegist.mobilePhone,
    verificationEnums: "REGISTER",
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
  formRegistRef.value?.resetFields();
});
</script>

<style scoped lang="scss">
.card-heading {
  margin: 0 0 24px;
  font-size: 20px;
  font-weight: 600;
  line-height: 28px;
  color: #14171f;
}

.submit-item {
  margin-bottom: 14px !important;
}

.agreement-line {
  margin: 0;
  font-size: 13px;
  line-height: 20px;
  color: #5c6370;

  a {
    color: #14171f;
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
}

.verify-con {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  z-index: 20;
}
</style>
