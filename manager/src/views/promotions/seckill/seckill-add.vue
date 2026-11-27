<template>
  <div v-loading="detailLoading" class="seckill-add-page">
    <el-card shadow="never" class="header-card">
      <div class="page-header-row">
        <span class="page-header-title">{{ id ? "编辑秒杀活动" : "添加秒杀活动" }}</span>
        <el-button @click="closeCurrentPage">返回</el-button>
      </div>
    </el-card>

    <el-card shadow="never" class="mt_10">
      <div class="section-header">
        <span class="section-indicator"></span>
        <span class="section-title">基本信息</span>
      </div>

      <el-form ref="formRef" :model="form" label-width="120px" :rules="formRule" class="seckill-form">
        <el-form-item label="活动名称" prop="promotionName">
          <el-input
            v-model="form.promotionName"
            placeholder="请填写活动名称"
            clearable
            style="width: 360px"
          />
        </el-form-item>

        <el-form-item label="报名截止时间" prop="applyEndTime">
          <el-date-picker
            v-model="form.applyEndTime"
            type="datetime"
            format="YYYY-MM-DD HH:mm:ss"
            value-format="YYYY-MM-DD HH:mm:ss"
            placeholder="请选择报名截止时间"
            clearable
            style="width: 360px"
          />
        </el-form-item>

        <el-form-item label="活动开始时间" prop="startTime">
          <el-date-picker
            v-model="form.startTime"
            type="date"
            format="YYYY-MM-DD"
            value-format="YYYY-MM-DD"
            placeholder="请选择活动开始日期"
            clearable
            style="width: 360px"
          />
        </el-form-item>

        <el-form-item label="抢购时间段" prop="seckillPeriod">
          <div class="period-editor">
            <el-tag
              v-for="item in form.seckillPeriod"
              :key="item"
              closable
              effect="light"
              class="mgmt-tabular"
              @close="removePeriodTime(item)"
            >
              {{ formatHour(item) }}
            </el-tag>
            <el-input-number
              v-if="showAddPeriod"
              v-model="periodTime"
              :max="23"
              :min="0"
              size="small"
              controls-position="right"
              style="width: 100px"
              @blur="addPeriodTime"
              @keyup.enter="addPeriodTime"
            />
            <el-button size="small" @click="addPeriod">添加时间段</el-button>
          </div>
          <div class="field-hint">输入 0~23 之间的整点小时，失焦或按回车确认添加。</div>
        </el-form-item>

        <el-form-item label="申请规则" prop="seckillRule">
          <el-input
            v-model="form.seckillRule"
            type="textarea"
            :rows="3"
            placeholder="请输入商家报名申请规则"
            clearable
            style="width: 480px"
          />
        </el-form-item>

        <el-form-item class="form-footer-item">
          <el-button type="primary" :loading="submitLoading" @click="handleSubmit">保存提交</el-button>
          <el-button @click="closeCurrentPage">取消</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { updateSeckill, seckillDetail } from "@/api/promotion";
import { unixToDate } from "@/utils/filters";
import { Message } from "@/utils/message";
import { useAppStore } from "@/stores/app";

defineOptions({ name: "addSeckill" });

const route = useRoute();
const router = useRouter();
const appStore = useAppStore();

const form = ref({
  promotionName: "",
  applyEndTime: "",
  startTime: "",
  seckillPeriod: [],
  seckillRule: "",
  promotionStatus: "NEW",
});
const id = route.query.id;
const detailLoading = ref(false);
const periodTime = ref(null);
const showAddPeriod = ref(false);
const submitLoading = ref(false);
const formRule = {
  promotionName: [{ required: true, message: "请填写活动名称", trigger: "blur" }],
  applyEndTime: [{ required: true, message: "请填写报名截止时间", trigger: "change" }],
  seckillPeriod: [{ required: true, message: "请填写抢购时间段", trigger: "change" }],
  startTime: [{ required: true, message: "请填写活动开始时间", trigger: "change" }],
  seckillRule: [{ required: true, message: "请输入申请规则", trigger: "blur" }],
};

const formRef = ref(null);

onMounted(() => {
  if (id) {
    getData();
  }
});

function formatHour(hour) {
  const num = Number(hour);
  if (Number.isNaN(num)) return `${hour}:00`;
  return `${num >= 10 ? num : `0${num}`}:00`;
}

function closeCurrentPage() {
  appStore.removeTag("manager-seckill-add");
  localStorage.pageOpenedList = JSON.stringify(appStore.pageOpenedList);
  router.go(-1);
}

function getData() {
  detailLoading.value = true;
  seckillDetail(id)
    .then((res) => {
      if (res && res.success && res.result) {
        const data = res.result;
        data.seckillPeriod = data.hours
          ? String(data.hours)
              .split(",")
              .map((h) => h.trim())
              .filter((h) => h !== "")
          : [];
        form.value = data;
      }
    })
    .finally(() => {
      detailLoading.value = false;
    });
}

function addPeriod() {
  addPeriodTime();
  showAddPeriod.value = true;
}

function addPeriodTime() {
  showAddPeriod.value = false;
  if (periodTime.value !== null && periodTime.value !== undefined) {
    const val = String(periodTime.value);
    if (!form.value.seckillPeriod.map(String).includes(val)) {
      form.value.seckillPeriod.push(val);
    }
    periodTime.value = null;
  }
}

function removePeriodTime(name) {
  form.value.seckillPeriod = form.value.seckillPeriod.filter((i) => String(i) !== String(name));
}

function handleSubmit() {
  formRef.value.validate((valid) => {
    if (valid) {
      submitLoading.value = true;
      form.value.hours = form.value.seckillPeriod.toString();
      delete form.value.createTime;
      delete form.value.updateTime;
      delete form.value.endTime;
      delete form.value.seckillApplyList;
      const params = { ...form.value };
      const startTs = new Date(form.value.startTime).getTime();
      const applyTs = new Date(form.value.applyEndTime).getTime();
      params.startTime = unixToDate(startTs / 1000);
      params.applyEndTime = unixToDate(applyTs / 1000);
      updateSeckill(params)
        .then((res) => {
          if (res && res.success) {
            Message.success("编辑成功");
            closeCurrentPage();
          }
        })
        .finally(() => {
          submitLoading.value = false;
        });
    }
  });
}
</script>

<style lang="scss" scoped>
.page-header-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.page-header-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--el-text-color-primary);
}

.section-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 20px;

  .section-indicator {
    width: 4px;
    height: 16px;
    border-radius: 2px;
    background-color: var(--el-color-primary);
  }

  .section-title {
    font-size: 14px;
    font-weight: 600;
    color: var(--el-text-color-primary);
  }
}

.seckill-form {
  max-width: 680px;

  :deep(.el-form-item) {
    margin-bottom: 22px;
  }
}

.period-editor {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.field-hint {
  width: 100%;
  margin-top: 4px;
  font-size: 12px;
  line-height: 1.5;
  color: var(--el-text-color-secondary);
}

.form-footer-item {
  margin-top: 28px;
  margin-bottom: 0 !important;
}
</style>
