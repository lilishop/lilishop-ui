<template>
  <div class="forget-password" @click="hideVerify">
    <div style="height:50px;"></div>
    <!-- 顶部logo -->
    <header class="logo-box">
      <router-link to="/" class="logo-link" aria-label="返回首页">
        <img
          :src="logoImg"
          width="150"
          alt="商城首页"
          decoding="async"
        />
      </router-link>
      <h1 class="page-title">修改密码</h1>
    </header>
    <main class="login-container">
        <!-- 验证手机号 -->
        <el-form
          ref="formFirstRef"
          :model="formFirst"
          :rules="ruleInline"
          style="width:300px;"
          v-show="step === 0"
          @submit.prevent="next"
        >
          <el-form-item prop="mobile">
            <el-input
              type="tel"
              inputmode="tel"
              v-model="formFirst.mobile"
              clearable
              autocomplete="tel"
              aria-label="手机号"
              placeholder="手机号"
            >
              <template #prepend><el-icon aria-hidden="true"><Iphone /></el-icon></template>
            </el-input>
          </el-form-item>
          <el-form-item prop="code">
            <el-input
              type="text"
              inputmode="numeric"
              v-model="formFirst.code"
              clearable
              autocomplete="one-time-code"
              aria-label="手机验证码"
              placeholder="手机验证码"
            >
              <template #prepend><el-icon style="font-weight: bold" aria-hidden="true"><Document /></el-icon></template>
              <template #append><el-button class="code-btn" :disabled="time !== 60" @click="sendCode">{{ codeMsg }}</el-button></template>
            </el-input>
          </el-form-item>
          <el-form-item>
            <el-button @click="verifyBtnClick" style="width:100%" :type="verifyStatus?'success':'default'">{{verifyStatus?'验证通过':'点击完成安全验证'}}</el-button>
          </el-form-item>
          <el-form-item>
            <el-button type="danger" native-type="submit" :loading="loading" style="width:100%">下一步</el-button>
          </el-form-item>
        </el-form>
        <el-form
          ref="formRef"
          :model="form"
          :rules="ruleInline"
          style="width:300px;"
          v-show="step === 1"
          @submit.prevent="handleSubmit"
        >
          <el-form-item prop="password">
            <el-input
              type="password"
              v-model="form.password"
              clearable
              autocomplete="new-password"
              aria-label="新密码"
              placeholder="请输入至少六位密码"
            >
              <template #prepend><el-icon aria-hidden="true"><Lock /></el-icon></template>
            </el-input>
          </el-form-item>
          <el-form-item prop="password">
            <el-input
              type="password"
              v-model="form.oncePasd"
              clearable
              autocomplete="new-password"
              aria-label="确认新密码"
              placeholder="请再次输入密码"
            >
              <template #prepend><el-icon aria-hidden="true"><Lock /></el-icon></template>
            </el-input>
          </el-form-item>
          <el-form-item>
            <el-button type="danger" size="large" native-type="submit" :loading="loading1" style="width:100%">提交</el-button>
          </el-form-item>
        </el-form>
        <!-- 拼图验证码 -->
        <Verify
          ref="verifyRef"
          class="verify-con"
          :verifyType="verifyType"
          @change="verifyChange"
        ></Verify>
        <div class="login-btn"><router-link to="/login">前往登录</router-link></div>
    </main>
    <footer class="foot">
      <div class="help">
        <a class="item" href="https://pickmall.cn/" target="_blank" rel="noopener noreferrer">帮助</a>
        <a class="item" href="https://pickmall.cn/" target="_blank" rel="noopener noreferrer">隐私</a>
        <a class="item" href="https://pickmall.cn/" target="_blank" rel="noopener noreferrer">条款</a>
      </div>
      <div class="copyright">
        Copyright © {{year}} - Present
        <a href="https://pickmall.cn/" target="_blank" rel="noopener noreferrer" style="margin: 0 5px"
          >{{config.title}}</a
        >
        版权所有
      </div>
    </footer>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, reactive, ref } from "vue";
import { useRouter } from "vue-router";
import { Message } from "@/utils/message";
import * as RegExp from '@/plugins/RegExp.js';
import { md5 } from '@/plugins/md5.js';
import * as apiLogin from '@/api/login.js';
import { sendSms } from '@/api/common.js';
import Verify from '@/components/verify';
import { Lock, Iphone, Document } from '@element-plus/icons-vue';
import config from '@/config';
import { useAppStore } from '@/stores/app';

defineOptions({ name: 'ForgetPassword' });

const router = useRouter();
const appStore = useAppStore();
const logoImg = computed(() => appStore.logoImg);

const loading = ref(false); // 加载状态
const loading1 = ref(false); // 第二步加载状态
const formFirst = reactive({ // 手机验证码表单
  // 注册表单
  mobile: '',
  code: ''
});
const form = reactive({ // 密码
  password: '',
  oncePasd: ''
});
const year = new Date().getFullYear(); // 当前年份
const step = ref(0); // 步骤
const ruleInline = {
  // 验证规则
  mobile: [
    { required: true, message: '请输入手机号码' },
    {
      pattern: RegExp.mobile,
      trigger: 'blur',
      message: '请输入正确的手机号'
    }
  ],
  code: [{ required: true, message: '请输入手机验证码' }],
  password: [{required: true, message: '密码不能为空'}, {pattern: RegExp.password, message: '密码不能少于6位'}]
};
const verifyStatus = ref(false); // 图片验证状态
const verifyType = ref('FIND_USER'); // 图片验证类型
const codeMsg = ref('发送验证码'); // 验证码文字
const interval = ref(''); // 定时器
const time = ref(60); // 倒计时时间

const formFirstRef = ref(null);
const formRef = ref(null);
const verifyRef = ref(null);

function hideVerify() {
  verifyRef.value?.close?.();
}

// 提交短信验证码，修改密码
function next () {
  formFirstRef.value.validate((valid) => {
    if (valid) {
      loading.value = true;
      let data = JSON.parse(JSON.stringify(formFirst));
      apiLogin.validateCode(data).then((res) => {
        loading.value = false;
        if (res.success) {
        //   Message.success('');
          step.value = 1;
        } else {
          Message.warning(res.message);
        }
      }).catch(() => { loading.value = false; });
    }
  });
}

function handleSubmit () { // 提交密码
  formRef.value.validate(valid => {
    if (valid) {
      let params = JSON.parse(JSON.stringify(form));
      if (params.password !== params.oncePasd) {
        Message.warning('两次输入密码不一致');
        return;
      };
      params.mobile = formFirst.mobile;
      params.password = md5(params.password);
      delete params.oncePasd;
      loading1.value = true;

      apiLogin.resetPassword(params).then(res => {
        loading1.value = false;
        if (res.success) {
          Message.success('修改密码成功');
          router.push('login');
        }
      }).catch(() => { loading1.value = false; });
    };
  });
}

function sendCode () { // 发送验证码
  if (time.value === 60) {
    if (formFirst.mobile === '') {
      Message.warning('请先填写手机号');
      return;
    }
    if (!verifyStatus.value) {
      Message.warning('请先完成安全验证');
      return;
    }
    let params = {
      mobile: formFirst.mobile,
      verificationEnums: 'FIND_USER'
    };
    sendSms(params).then(res => {
      if (res.success) {
        Message.success('验证码发送成功');
        interval.value = setInterval(() => {
          time.value--;
          if (time.value === 0) {
            time.value = 60;
            codeMsg.value = '重新发送';
            verifyStatus.value = false;
            clearInterval(interval.value);
          } else {
            codeMsg.value = time.value;
          }
        }, 1000);
      } else {
        Message.warning(res.message);
      }
    });
  }
}

function verifyChange (con) { // 验证通过
  if (!con.status) return;
  hideVerify();
  verifyStatus.value = true;
}

function verifyBtnClick () {
  if (!verifyStatus.value) {
    verifyRef.value?.init();
  }
}

onBeforeUnmount(() => {
  clearInterval(interval.value);
});

onMounted(() => {
  document.querySelector('.forget-password').style.height = window.innerHeight + 'px'
  formFirstRef.value.resetFields();
});
</script>

<style scoped lang="scss">
.forget-password{
  min-height: 700px;
}
.logo-box {
  width: 600px;
  height: 80px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  .logo-link {
    display: inline-flex;
    align-items: center;
    border-radius: 4px;

    &:focus-visible {
      outline: 2px solid $theme_color;
      outline-offset: 2px;
    }
  }
  img {
    width: 150px;
    display: block;
  }
  .page-title {
    font-size: 20px;
    font-weight: normal;
    margin: 10px 0 0;
  }
}

.login-container {
  border-top: 2px solid $theme_color;
  position: relative;
  margin: 0 auto;
  width: 600px;
  background-color: #fff;
  padding: 20px 150px;
  .login-btn{
    position: absolute;
    right: 20px;
    top: -45px;

    a {
      color: $theme_color;
      text-decoration: none;
      border-radius: 3px;

      &:focus-visible {
        outline: 2px solid $theme_color;
        outline-offset: 2px;
      }
    }
  }

  .code-btn {
    font-variant-numeric: tabular-nums;
  }
}

.verify-con{
  position: absolute;
  left: 140px;
  top: -30px;
  z-index: 10;
}

.other-login {
  margin: 0 auto;
  .el-icon {
    font-size: 24px;
  }
}
.regist {
  display: flex;
  justify-content: flex-end;
  margin-top: -10px;
  span {
    margin-left: 10px;
    &:hover {
      cursor: pointer;
      color: $theme_color;
    }
  }
}
.foot {
  position: fixed;
  bottom: 4vh;
  width: 368px;
  left: calc(50% - 184px);
  color: #606266;
  font-size: 14px;
  text-align: center;
  .help {
    display: flex;
    justify-content: space-around;
    margin: 0 auto 1vh;
    width: 60%;
    .item {
      color: #606266;
      text-decoration: none;
      border-radius: 3px;

      &:hover {
        color: $theme_color;
      }

      &:focus-visible {
        outline: 2px solid $theme_color;
        outline-offset: 2px;
      }
    }
  }
  .copyright {
    display: flex;
    justify-content: center;
    align-items: center;

    a {
      color: #606266;
      text-decoration: none;
      border-radius: 3px;

      &:focus-visible {
        outline: 2px solid $theme_color;
        outline-offset: 2px;
      }
    }
  }
}
</style>
