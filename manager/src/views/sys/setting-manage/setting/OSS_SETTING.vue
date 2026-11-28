<template>
  <div class="layout">
    <el-form
      ref="formValidateRef"
      label-width="150px"
      label-position="right"
      :model="formValidate"
      :rules="ruleValidate"
      @submit.prevent="submit('formValidate')"
    >
      <el-form-item label="平台" prop="type">
        <el-radio-group v-model="formValidate.type" @change="handleTypeChange">
          <el-radio-button value="ALI_OSS">阿里OSS</el-radio-button>
          <el-radio-button value="MINIO">MINIO</el-radio-button>
          <el-radio-button value="HUAWEI_OBS">华为云OBS</el-radio-button>
          <el-radio-button value="TENCENT_COS">腾讯云COS</el-radio-button>
        </el-radio-group>
      </el-form-item>
      <!-- 阿里云存储 -->
      <el-form-item v-if="formValidate.type === 'ALI_OSS'" key="aliyunOSSEndPoint" label="节点" prop="aliyunOSSEndPoint">
        <el-input v-model.trim="formValidate.aliyunOSSEndPoint" autocomplete="off" spellcheck="false" />
      </el-form-item>
      <el-form-item v-if="formValidate.type === 'ALI_OSS'" key="aliyunOSSBucketName" label="储存空间" class="label-item" prop="aliyunOSSBucketName">
        <el-input v-model.trim="formValidate.aliyunOSSBucketName" autocomplete="off" spellcheck="false" />
      </el-form-item>
      <el-form-item v-if="formValidate.type === 'ALI_OSS'" key="aliyunOSSAccessKeyId" label="密钥id" prop="aliyunOSSAccessKeyId">
        <el-input
          v-model.trim="formValidate.aliyunOSSAccessKeyId"
          type="password"
          show-password
          autocomplete="new-password"
          spellcheck="false"
        />
      </el-form-item>
      <el-form-item v-if="formValidate.type === 'ALI_OSS'" key="aliyunOSSAccessKeySecret" label="密钥" prop="aliyunOSSAccessKeySecret">
        <el-input
          v-model.trim="formValidate.aliyunOSSAccessKeySecret"
          type="password"
          show-password
          autocomplete="new-password"
          spellcheck="false"
        />
      </el-form-item>

      <!-- MINIO存储 -->
      <el-form-item v-if="formValidate.type === 'MINIO'" label="访问地址" key="m_frontUrl" prop="m_frontUrl">
        <el-input v-model.trim="formValidate.m_frontUrl" type="url" autocomplete="off" spellcheck="false" />
        <span class="desc">配置MINIO nginx前端访问转发地址，一般为完整域名，例如：https://minio.pickmall.cn</span>
      </el-form-item>
      <el-form-item v-if="formValidate.type === 'MINIO'" label="endpoint" key="m_endpoint" prop="m_endpoint">
        <el-input v-model.trim="formValidate.m_endpoint" autocomplete="off" spellcheck="false" />
      </el-form-item>
      <el-form-item v-if="formValidate.type === 'MINIO'" label="accessKey" key="m_accessKey" class="label-item" prop="m_accessKey">
        <el-input
          v-model.trim="formValidate.m_accessKey"
          type="password"
          show-password
          autocomplete="new-password"
          spellcheck="false"
        />
      </el-form-item>
      <el-form-item v-if="formValidate.type === 'MINIO'" label="secretKey" key="m_secretKey" prop="m_secretKey">
        <el-input
          v-model.trim="formValidate.m_secretKey"
          type="password"
          show-password
          autocomplete="new-password"
          spellcheck="false"
        />
      </el-form-item>
      <el-form-item v-if="formValidate.type === 'MINIO'" label="bucketName" key="m_bucketName" prop="m_bucketName">
        <el-input v-model.trim="formValidate.m_bucketName" autocomplete="off" spellcheck="false" />
      </el-form-item>

      <!-- 华为云存储 -->
      <el-form-item v-if="formValidate.type === 'HUAWEI_OBS'" label="发起者的Access Key" key="huaweicloudOBSAccessKey" prop="huaweicloudOBSAccessKey">
        <el-input
          v-model.trim="formValidate.huaweicloudOBSAccessKey"
          type="password"
          show-password
          autocomplete="new-password"
          spellcheck="false"
        />
      </el-form-item>
      <el-form-item v-if="formValidate.type === 'HUAWEI_OBS'" label="密钥" class="label-item" key="huaweicloudOBSSecretKey" prop="huaweicloudOBSSecretKey">
        <el-input
          v-model.trim="formValidate.huaweicloudOBSSecretKey"
          type="password"
          show-password
          autocomplete="new-password"
          spellcheck="false"
        />
      </el-form-item>
      <el-form-item v-if="formValidate.type === 'HUAWEI_OBS'" label="节点" key="huaweicloudOBSEndPoint" prop="huaweicloudOBSEndPoint">
        <el-input v-model.trim="formValidate.huaweicloudOBSEndPoint" autocomplete="off" spellcheck="false" />
      </el-form-item>
      <el-form-item v-if="formValidate.type === 'HUAWEI_OBS'" label="桶" key="huaweicloudOBSBucketName" prop="huaweicloudOBSBucketName">
        <el-input v-model.trim="formValidate.huaweicloudOBSBucketName" autocomplete="off" spellcheck="false" />
      </el-form-item>

      <!-- 腾讯云存储 -->
      <el-form-item v-if="formValidate.type === 'TENCENT_COS'" label="用户的SecretId" key="tencentCOSSecretId" prop="tencentCOSSecretId">
        <el-input
          v-model.trim="formValidate.tencentCOSSecretId"
          type="password"
          show-password
          autocomplete="new-password"
          spellcheck="false"
        />
      </el-form-item>
      <el-form-item v-if="formValidate.type === 'TENCENT_COS'" label="用户的SecretKey" key="tencentCOSSecretKey" class="label-item" prop="tencentCOSSecretKey">
        <el-input
          v-model.trim="formValidate.tencentCOSSecretKey"
          type="password"
          show-password
          autocomplete="new-password"
          spellcheck="false"
        />
      </el-form-item>
      <el-form-item v-if="formValidate.type === 'TENCENT_COS'" label="bucket的地域" key="tencentCOSRegion" prop="tencentCOSRegion">
        <el-input v-model.trim="formValidate.tencentCOSRegion" autocomplete="off" spellcheck="false" />
      </el-form-item>
      <el-form-item v-if="formValidate.type === 'TENCENT_COS'" label="bucket" key="tencentCOSBucket" prop="tencentCOSBucket">
        <el-input v-model.trim="formValidate.tencentCOSBucket" autocomplete="off" spellcheck="false" />
      </el-form-item>

      <div class="label-btns">
        <el-button type="primary" native-type="submit" :loading="saving" :disabled="saving">保存</el-button>
      </div>
    </el-form>
  </div>
</template>
<script setup>
import { reactive, ref } from "vue";
import { ElMessage } from "element-plus";
import { setSetting } from "@/api/index";
import { handleSubmit } from "./validate";

const DEFAULT_FORM = {
  type: "",
  aliyunOSSAccessKeyId: "",
  aliyunOSSAccessKeySecret: "",
  aliyunOSSBucketName: "",
  aliyunOSSEndPoint: "",
  m_endpoint: "",
  m_accessKey: "",
  m_secretKey: "",
  m_bucketName: "",
  m_frontUrl: "",
  huaweicloudOBSAccessKey: "",
  huaweicloudOBSSecretKey: "",
  huaweicloudOBSEndPoint: "",
  huaweicloudOBSBucketName: "",
  tencentCOSSecretId: "",
  tencentCOSSecretKey: "",
  tencentCOSRegion: "",
  tencentCOSBucket: "",
  tencentCOSEndPoint: "",
};

const props = defineProps(["res", "type"]);

const ruleValidate = reactive({}); // 验证规则
const formValidate = ref({ ...DEFAULT_FORM });
const result = ref({});
const saving = ref(false);

// 模板 ref：与 data 的 formValidate 同名会互相覆盖，改名 formValidateRef
const formValidateRef = ref(null);

function handleTypeChange() {
  formValidateRef.value?.clearValidate();
}

// 保存
function submit(name) {
  if (saving.value) return;
  // handleSubmit 依赖 vm.$refs，构造 $refs 映射保持其签名与行为不变
  handleSubmit({ $refs: { [name]: formValidateRef.value } }, name)
    .then(() => {
      setupSetting();
    })
    .catch(() => {});
}

// 保存设置
function setupSetting() {
  if (saving.value) return;
  saving.value = true;
  setSetting(props.type, formValidate.value)
    .then((res) => {
      if (res.success) {
        ElMessage.success("保存成功!");
      } else {
        ElMessage.error(res.message || "保存失败!");
      }
    })
    .catch(() => {
      ElMessage.error("保存失败，请稍后重试");
    })
    .finally(() => {
      saving.value = false;
    });
}

// 实例化数据
function init() {
  try {
    result.value = props.res ? JSON.parse(props.res) : {};
  } catch (e) {
    result.value = {};
  }

  formValidate.value = { ...DEFAULT_FORM, ...result.value };
  Object.keys(DEFAULT_FORM).forEach((item) => {
    ruleValidate[item] = [
      {
        required: true,
        message: item === "type" ? "请选择存储平台" : "请填写必填项",
        trigger: item === "type" ? "change" : "blur",
      },
    ];
  });
}

// 原 created 钩子
init();
</script>

<style lang="scss" scoped>
@import "./style.scss";

.label-item {
  display: flex;
}

:deep(.el-input) {
  width: 300px !important;
  max-width: 100%;
  margin: 0 10px;
}

.desc {
  margin-left: 5px;
  font-size: 12px;
  color: #999;
}
</style>
