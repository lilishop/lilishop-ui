<template>
  <div class="coupon-publish-page">
    <div class="classification-grant-entry"><el-button @click="classificationGrantOpen=true">按分组、标签或分群发券</el-button></div>
    <OperationDrawer v-model="classificationGrantOpen" initial-action="COUPON" />
    <el-card shadow="never" class="header-card">
      <div class="page-header-row">
        <div class="header-left">
          <span class="page-header-title">新增优惠券活动</span>
          <el-tag size="small" effect="light" type="primary">
            {{ activityTypeLabel(form.couponActivityType) }}
          </el-tag>
        </div>
        <el-button @click="closeCurrentPage">返回</el-button>
      </div>
    </el-card>

    <el-card shadow="never" class="mt_10">
      <el-form ref="formRef" :model="form" label-width="120px" :rules="formRule" class="publish-form">
        <div class="section-header">
          <span class="section-indicator"></span>
          <span class="section-title">活动信息</span>
        </div>

        <el-form-item label="活动名称" prop="promotionName">
          <el-input
            v-model="form.promotionName"
            placeholder="请填写活动名称"
            clearable
            style="width: 380px"
          />
        </el-form-item>

        <el-form-item label="活动时间" prop="rangeTime" class="activity-time-form-item">
          <el-date-picker
            v-model="form.rangeTime"
            type="datetimerange"
            :disabled-date="options.disabledDate"
            format="YYYY-MM-DD HH:mm:ss"
            start-placeholder="开始时间"
            end-placeholder="结束时间"
            placeholder="请选择活动时间"
          />
        </el-form-item>

        <el-form-item
          v-if="form.couponActivityType === 'AUTO_COUPON'"
          label="领取频率"
        >
          <el-radio-group v-model="form.couponFrequencyEnum">
            <el-radio-button value="DAY">每日一次</el-radio-button>
            <el-radio-button value="WEEK">每周一次</el-radio-button>
            <el-radio-button value="MONTH">每月一次</el-radio-button>
          </el-radio-group>
        </el-form-item>

        <el-form-item
          v-if="form.couponActivityType === 'SPECIFY'"
          label="活动范围"
          prop="activityScope"
        >
          <el-radio-group v-model="form.activityScope">
            <el-radio-button value="ALL">全部会员</el-radio-button>
            <el-radio-button value="DESIGNATED">指定会员</el-radio-button>
          </el-radio-group>
        </el-form-item>

        <el-form-item
          v-if="form.couponActivityType === 'SPECIFY' && form.activityScope === 'DESIGNATED'"
          label="选择会员"
          prop="scopeType"
        >
          <div class="table-field-wrap">
            <div class="table-field-toolbar">
              <el-button type="primary" plain @click="addVip">选择会员</el-button>
              <span class="mgmt-total-count">
                已选 <span class="mgmt-total-num">{{ formatInteger(selectedMember.length) }}</span> 位会员
              </span>
            </div>
            <el-table
              border
              stripe
              :data="selectedMember"
              empty-text="暂未选择会员"
              style="width: 100%"
            >
              <el-table-column prop="nickName" label="用户名称" min-width="160" show-overflow-tooltip>
                <template #default="{ row }">
                  <span v-if="row" class="mgmt-cell-primary">{{ row.nickName || "—" }}</span>
                </template>
              </el-table-column>
              <el-table-column label="手机号" width="150">
                <template #default="{ row }">
                  <span v-if="row" class="mgmt-tabular">{{ row.mobile || "暂未填写" }}</span>
                </template>
              </el-table-column>
              <el-table-column prop="lastLoginDate" label="最后登录时间" width="180">
                <template #default="{ row }">
                  <span v-if="row" class="mgmt-tabular">{{ row.lastLoginDate || "—" }}</span>
                </template>
              </el-table-column>
              <el-table-column label="操作" width="84" align="right">
                <template #default="{ $index }">
                  <div class="mgmt-row-actions">
                    <el-button link type="danger" class="mgmt-action-link" @click="delUser($index)">
                      删除
                    </el-button>
                  </div>
                </template>
              </el-table-column>
            </el-table>
          </div>
        </el-form-item>

        <div class="section-header section-header-spaced">
          <span class="section-indicator"></span>
          <span class="section-title">配置优惠券</span>
        </div>

        <el-form-item label="选择优惠券" prop="scopeType">
          <div class="table-field-toolbar">
            <el-button type="primary" :loading="submitLoading" @click="showSelector">
              选择优惠券
            </el-button>
            <span class="mgmt-total-count">
              已选 <span class="mgmt-total-num">{{ formatInteger(selectCouponList.length) }}</span> 张优惠券
            </span>
          </div>
        </el-form-item>

        <el-form-item label="赠送配置" prop="scopeType">
          <div class="table-field-wrap">
            <el-table
              border
              stripe
              :data="selectCouponList"
              empty-text="暂未选择优惠券，请点击上方“选择优惠券”添加"
              style="width: 100%"
            >
              <el-table-column prop="couponName" label="优惠券名称" min-width="200" show-overflow-tooltip>
                <template #default="{ row }">
                  <span v-if="row" class="mgmt-cell-primary">{{ row.couponName || "—" }}</span>
                </template>
              </el-table-column>

              <el-table-column label="品类描述" width="120" align="center">
                <template #default="{ row }">
                  <el-tag
                    v-if="row"
                    size="small"
                    effect="plain"
                    :type="scopeTypeTagType(row.scopeType)"
                  >
                    {{ scopeTypeText(row.scopeType) }}
                  </el-tag>
                </template>
              </el-table-column>

              <el-table-column label="面额 / 折扣" width="140" align="right">
                <template #default="{ row }">
                  <template v-if="row">
                    <span v-if="row.price" class="mgmt-amount-strong mgmt-tabular">
                      ¥{{ formatMoney(row.price) }}
                    </span>
                    <span v-else class="mgmt-amount-strong mgmt-tabular">
                      {{ row.couponDiscount }} 折
                    </span>
                  </template>
                </template>
              </el-table-column>

              <el-table-column label="赠送数量" width="150" align="center">
                <template #default="{ $index }">
                  <el-input-number
                    v-model="form.couponActivityItems[$index].num"
                    :min="1"
                    :precision="0"
                    size="small"
                    controls-position="right"
                    style="width: 112px"
                  />
                  <el-input
                    v-show="false"
                    v-model="form.couponActivityItems[$index].couponId"
                  />
                </template>
              </el-table-column>

              <el-table-column label="操作" width="84" align="right">
                <template #default="{ $index }">
                  <div class="mgmt-row-actions">
                    <el-button link type="danger" class="mgmt-action-link" @click="delCoupon($index)">
                      删除
                    </el-button>
                  </div>
                </template>
              </el-table-column>
            </el-table>
          </div>
        </el-form-item>

        <el-form-item class="form-footer-item">
          <el-button type="primary" :loading="submitLoading" @click="handleSubmit">保存提交</el-button>
          <el-button @click="closeCurrentPage">取消</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-dialog
      v-model="showCouponSelect"
      width="80%"
      title="选择优惠券"
      append-to-body
      align-center
      destroy-on-close
      :close-on-click-modal="false"
    >
      <couponTemplate
        v-if="showCouponSelect"
        ref="couponPickerRef"
        manualConfirm
        :selectedList="tempCouponList"
        getType="ACTIVITY"
        promotionStatus="START"
      />
      <template #footer>
        <el-button @click="cancelCouponSelect">取消</el-button>
        <el-button type="primary" @click="confirmCouponSelect">确定</el-button>
      </template>
    </el-dialog>

    <el-dialog
      v-model="checkUserList"
      width="1200px"
      title="选择会员"
      append-to-body
      align-center
      destroy-on-close
    >
      <userList
        v-if="checkUserList"
        ref="memberLayoutRef"
        :selectedMember="true"
        :checkboxSelect="true"
        :selectedList="memberSelectSnapshot"
      />
      <template #footer>
        <el-button @click="cancelMemberSelect">取消</el-button>
        <el-button type="primary" @click="confirmMemberSelect">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import OperationDrawer from "@/views/member/classification/OperationDrawer.vue";
import { ref, reactive, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import couponTemplate from "@/views/promotions/coupon/coupon";
import userList from "@/views/member/list/index";
import { saveActivityCoupon } from "@/api/promotion";
import { useAppStore } from "@/stores/app";
import { Message } from "@/utils/message";
import { unixToDate } from "@/utils/filters";
import { formatInteger, formatMoney } from "@/utils/formatters";

defineOptions({ name: "add-coupon-activity" });

const router = useRouter();
const route = useRoute();
const classificationGrantOpen=ref(false);
const appStore = useAppStore();

const options = reactive({
  disabledDate(date) {
    return date && date.valueOf() < Date.now() - 86400000;
  },
});
const showCouponSelect = ref(false);
const tempCouponList = ref([]);
const checkUserList = ref(false);
const memberSelectSnapshot = ref([]);
const selectedMember = ref([]);
const form = reactive({
  promotionName: "",
  activityScope: "ALL",
  couponActivityType: "REGISTERED",
  rangeTime: [],
  startTime: "",
  endTime: "",
  memberDTOS: [],
  couponActivityItems: [],
  couponFrequencyEnum: "",
});
watch(
  () => route.query.couponActivityType,
  (type) => {
    if (["REGISTERED", "SPECIFY", "AUTO_COUPON", "COUPON_PACKAGE"].includes(type)) {
      if (type === "COUPON_PACKAGE") {
        form.couponFrequencyEnum = "DAY";
        form.activityScope = "ALL";
      }
      form.couponActivityType = type;
    }
  },
  { immediate: true }
);
const submitLoading = ref(false);
const selectCouponList = ref([]);
const formRule = reactive({
  promotionName: [{ required: true, message: "活动名称不能为空" }],
  rangeTime: [
    {
      required: true,
      validator: (rule, value, callback) => {
        if (!value || !Array.isArray(value) || value.length !== 2 || !value[0] || !value[1]) {
          callback(new Error("请选择活动有效期"));
        } else {
          callback();
        }
      },
      trigger: "change",
    },
  ],
  description: [{ required: true, message: "请输入范围描述" }],
});

// 模板 ref 与 data 同名陷阱：form/couponPicker/memberLayout 改名加 Ref 后缀
const formRef = ref(null);
const couponPickerRef = ref(null);
const memberLayoutRef = ref(null);

function activityTypeLabel(type) {
  const map = {
    REGISTERED: "注册赠券",
    SPECIFY: "精准发券",
    AUTO_COUPON: "自动发券",
    COUPON_PACKAGE: "优惠券礼包",
  };
  return map[type] || "优惠券活动";
}

function scopeTypeText(type) {
  const map = {
    ALL: "全品类",
    PORTION_GOODS_CATEGORY: "商品分类",
    PORTION_SHOP_CATEGORY: "店铺分类",
    PORTION_GOODS: "指定商品",
  };
  return map[type] || "未知";
}

function scopeTypeTagType(type) {
  const map = {
    ALL: "info",
    PORTION_GOODS_CATEGORY: "warning",
    PORTION_SHOP_CATEGORY: "warning",
    PORTION_GOODS: "primary",
  };
  return map[type] || "danger";
}

function cancelMemberSelect() {
  checkUserList.value = false;
}

function confirmMemberSelect() {
  const list = memberLayoutRef.value?.getSelection?.() || [];
  selectedMember.value = list;
  reSelectMember();
  checkUserList.value = false;
}

function delUser(index) {
  selectedMember.value.splice(index, 1);
  reSelectMember();
}

function reSelectMember() {
  form.memberDTOS = selectedMember.value.map((item) => {
    return {
      nickName: item.nickName,
      id: item.id,
    };
  });
}

function cancelCouponSelect() {
  showCouponSelect.value = false;
}

function confirmCouponSelect() {
  const list = couponPickerRef.value?.getSelection?.() || [];
  if (!list.length) {
    Message.warning("请至少选择一张优惠券");
    return;
  }
  selectCouponList.value = list;
  reSelectCoupon();
  showCouponSelect.value = false;
}

function delCoupon(index) {
  selectCouponList.value.splice(index, 1);
  reSelectCoupon();
}

function reSelectCoupon() {
  form.couponActivityItems = selectCouponList.value.map((item) => {
    const existing = form.couponActivityItems.find(
      (entry) => entry.couponId === item.id
    );
    return {
      num: existing ? Number(existing.num) || 1 : 1,
      couponId: item.id,
    };
  });
}

function addVip() {
  memberSelectSnapshot.value = JSON.parse(JSON.stringify(selectedMember.value));
  checkUserList.value = true;
}

function showSelector() {
  tempCouponList.value = [...selectCouponList.value];
  showCouponSelect.value = true;
}

function handleSubmit() {
  // 自动发券只能全用户发送：如有自动发券且非全用户，提示并强制切换
  if (
    form.couponActivityType === "AUTO_COUPON" &&
    form.activityScope !== "ALL"
  ) {
    Message.info("自动发券只能全用户发送");
    form.couponActivityType = "SPECIFY";
    form.activityScope = "ALL";
    return;
  }

  formRef.value.validate((valid) => {
    if (!valid) {
      return;
    }

    if (!form.couponActivityItems.length) {
      Message.warning("请至少选择一张优惠券");
      return;
    }

    if (
      form.couponActivityType === "SPECIFY" &&
      form.activityScope === "DESIGNATED" &&
      !form.memberDTOS.length
    ) {
      Message.warning("请选择会员");
      return;
    }

    // 统一取时间逻辑
    const [start, end] = form.rangeTime;
    const startDate = start instanceof Date ? start : new Date(start);
    const endDate = end instanceof Date ? end : new Date(end);
    form.startTime = unixToDate(startDate.getTime() / 1000);
    form.endTime = unixToDate(endDate.getTime() / 1000);

    const params = JSON.parse(JSON.stringify(form));
    delete params.rangeTime;
    delete params.id;
    submitLoading.value = true;
    saveActivityCoupon(params)
      .then((res) => {
        if (res?.success) {
          Message.success("优惠券活动创建成功");
          closeCurrentPage();
        }
      })
      .catch(() => {})
      .finally(() => {
        submitLoading.value = false;
      });
  });
}

function closeCurrentPage() {
  appStore.removeTag("add-platform-coupon");
  appStore.removeTag("add-coupon-activity");
  localStorage.pageOpenedList = JSON.stringify(appStore.pageOpenedList);
  router.go(-1);
}
</script>

<style lang="scss" scoped>
.coupon-publish-page {
  padding-bottom: 20px;
}

.page-header-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 10px;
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
  margin-bottom: 18px;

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

.section-header-spaced {
  margin-top: 24px;
  padding-top: 20px;
  border-top: 1px solid var(--el-border-color-lighter);
}

.publish-form {
  :deep(.el-form-item) {
    margin-bottom: 20px;
  }
}

.activity-time-form-item {
  :deep(.el-date-editor) {
    width: 380px !important;
    max-width: 380px;
    flex-grow: 0;
  }
}

.table-field-wrap {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.table-field-toolbar {
  display: flex;
  align-items: center;
  gap: 12px;
}

.form-footer-item {
  margin-top: 24px;
  margin-bottom: 0 !important;
}
</style>
