
<template>
  <el-card shadow="never" class="sms-setting-card">
    <div class="cardBox">
      <div class="methodItem">
        <img alt="阿里云短信" src="../../../assets/aliyun.png" height="86" width="220" />
        <h4>阿里云短信</h4>
      </div>
      <div class="bar">
        <div class="status" style="color: rgb(53, 189, 129)">已启用</div>
        <div>
          <el-button link type="primary" @click="settingInfo('SMS_SETTING')">编辑</el-button>
        </div>
      </div>
    </div>
    <el-dialog
      v-model="modalVisible"
      :title="modalTitle"
      width="min(500px, 92vw)"
      class="sms-setting-dialog"
      append-to-body
      :close-on-click-modal="false"
    >
      <el-form
        ref="formRef"
        :model="form"
        label-width="110px"
        :rules="formValidate"
        scroll-to-error
        @submit.prevent="saveSetting"
      >
        <el-form-item label="accessKeyId" prop="accessKeyId">
          <el-input
            v-model="form.accessKeyId"
            name="accessKeyId"
            autocomplete="off"
            spellcheck="false"
            placeholder="请输入 AccessKeyId"
            clearable
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item label="accessSecret" prop="accessSecret">
          <el-input
            v-model="form.accessSecret"
            name="accessSecret"
            type="password"
            show-password
            autocomplete="new-password"
            spellcheck="false"
            placeholder="请输入 AccessSecret"
            clearable
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item label="signName" prop="signName">
          <el-input
            v-model="form.signName"
            name="signName"
            autocomplete="off"
            placeholder="请输入短信签名"
            clearable
            style="width: 100%"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="modalVisible = false">取消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="saveSetting">提交</el-button>
      </template>
    </el-dialog>
  </el-card>
</template>
<script setup>
import { ref, onMounted } from "vue";
import { ElMessage } from "element-plus";
import { getSetting, setSetting } from "@/api/index.js";

defineOptions({
  name: "smsSettingManage",
});

const formRef = ref(null);
const submitLoading = ref(false);
const selected = ref("");
const modalTitle = ref("设置");
const modalVisible = ref(false);
const form = ref({
  accessKeyId: "",
  accessSecret: "",
  signName: "",
});
const formValidate = {
  accessKeyId: [{ required: true, message: "请输入 accessKeyId", trigger: "blur" }],
  accessSecret: [{ required: true, message: "请输入 accessSecret", trigger: "blur" }],
  signName: [{ required: true, message: "请输入短信签名", trigger: "blur" }],
};

function init() {
  settingInfo("SMS_SETTING");
}

function saveSetting() {
  if (submitLoading.value) return;
  formRef.value?.validate((valid) => {
    if (!valid) return;
    submitLoading.value = true;
    setSetting("SMS_SETTING", form.value)
      .then((res) => {
        if (res && res.success) {
          ElMessage.success("保存成功");
          modalVisible.value = false;
        } else {
          ElMessage.error((res && res.message) || "保存失败");
        }
      })
      .catch(() => {
        ElMessage.error("保存失败，请稍后重试");
      })
      .finally(() => {
        submitLoading.value = false;
      });
  });
}

function settingInfo(v) {
  selected.value = v;
  getSetting(v)
    .then((res) => {
      if (res && res.result) {
        const parsed =
          typeof res.result === "string"
            ? (() => {
                try {
                  return JSON.parse(res.result);
                } catch {
                  return {};
                }
              })()
            : res.result;
        form.value = { accessKeyId: "", accessSecret: "", signName: "", ...parsed };
        modalVisible.value = true;
      }
    })
    .catch(() => {
      ElMessage.error("获取短信配置失败");
    });
}

onMounted(() => {
  init();
});
</script>
<style lang="scss" scoped>
.sms-setting-card {
  width: 100%;
}
.cardBox {
  display: inline-block;
  border-radius: 2px;
  line-height: 1.5;
  margin-right: 20px;
  width: 300px;
  max-width: 100%;
  border: 1px solid #eee;
  padding: 10px;
}

.methodItem {
  width: 100%;
  border: 1px solid #f5f5f5;
  text-align: center;
  padding: 20px 0;
}

.methodItem img {
  width: 220px;
  height: 86px;
}

.methodItem h4 {
  font-size: 14px;
  color: #333;
  margin-top: 5px;
}

.bar {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding: 10px 8px 0;
}
</style>

<style lang="scss">
.sms-setting-dialog .el-dialog__body {
  overscroll-behavior: contain;
}
</style>
