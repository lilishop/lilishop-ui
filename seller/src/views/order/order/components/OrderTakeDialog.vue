<!--
  商家端订单「核销 / 预约核销」弹窗组件
  同时支持普通虚拟/自提订单单码核销与预约服务多码逐次核销（含服务人员选择与核销码状态表）。

  @author Bulbasaur
  @since 2026-12-06
-->
<template>
  <el-dialog
    v-model="visible"
    :title="isAppointmentOrder ? '预约核销' : '订单核销'"
    width="560px"
  >
    <template v-if="isAppointmentOrder">
      <el-alert
        v-if="appointmentVerification.verifiedCount > 0"
        type="info"
        :closable="false"
        show-icon
        class="mb_10"
      >
        已核销 {{ appointmentVerification.verifiedCount }}/{{ appointmentVerification.totalCount }}，
        请继续输入剩余核销码直至全部完成。
      </el-alert>
      <el-form
        ref="appointmentTakeFormRef"
        :model="appointmentTakeForm"
        label-width="100px"
        :rules="appointmentTakeValidate"
      >
        <el-form-item label="服务人员" prop="staffId">
          <el-select
            v-model="appointmentTakeForm.staffId"
            placeholder="请选择启用中的服务人员"
            style="width: 100%"
            filterable
          >
            <el-option
              v-for="item in enabledStaffList"
              :key="item.id"
              :label="item.staffName"
              :value="item.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="核销码" prop="code">
          <el-input
            v-model="appointmentTakeForm.code"
            placeholder="请输入预约核销码"
            maxlength="16"
            clearable
            @keyup.enter="appointmentVerifySubmit"
          />
        </el-form-item>
      </el-form>
      <el-table
        v-if="appointmentVerification.codes && appointmentVerification.codes.length"
        :data="appointmentVerification.codes"
        border
        size="small"
        class="mt_10"
      >
        <el-table-column prop="seqNo" label="序号" width="70" />
        <el-table-column prop="code" label="核销码" min-width="120" />
        <el-table-column label="状态" width="90">
          <template #default="{ row }">{{ row.status === "USED" ? "已核销" : "待核销" }}</template>
        </el-table-column>
      </el-table>
    </template>

    <el-form v-else ref="orderTakeFormRef" :model="orderTakeForm" label-width="100px" :rules="orderTakeValidate">
      <el-form-item label="核销码" prop="qrCode">
        <el-input v-model="orderTakeForm.qrCode" placeholder="请输入核销码" maxlength="10" clearable />
      </el-form-item>
    </el-form>

    <template #footer>
      <el-button @click="visible = false">取消</el-button>
      <el-button
        type="primary"
        :loading="verifyLoading"
        @click="isAppointmentOrder ? appointmentVerifySubmit() : orderTakeSubmit()"
      >
        核销
      </el-button>
    </template>
  </el-dialog>
</template>

<script setup>
import { nextTick, reactive, ref } from "vue";
import * as API_Order from "@/api/order";
import { getEnabledServiceStaff, verifyAppointmentCode } from "@/api/appointment";
import { Message } from "@/utils/message";

defineOptions({ name: "SellerOrderTakeDialog" });

const props = defineProps({
  sn: {
    type: String,
    default: "",
  },
  isAppointmentOrder: {
    type: Boolean,
    default: false,
  },
  defaultVerificationCode: {
    type: String,
    default: "",
  },
  appointmentVerification: {
    type: Object,
    default: () => ({
      codes: [],
      totalCount: 0,
      verifiedCount: 0,
    }),
  },
});

const emit = defineEmits(["refresh-verification", "completed"]);

const visible = ref(false);
const verifyLoading = ref(false);
const appointmentTakeFormRef = ref(null);
const orderTakeFormRef = ref(null);
const enabledStaffList = ref([]);

const orderTakeForm = reactive({
  qrCode: "",
});
const appointmentTakeForm = ref({
  staffId: "",
  code: "",
});

const appointmentTakeValidate = {
  staffId: [{ required: true, message: "请选择服务人员", trigger: "change" }],
  code: [{ required: true, message: "核销码不能为空", trigger: "blur" }],
};
const orderTakeValidate = {
  qrCode: [{ required: true, message: "订单核销码不能为空", trigger: "blur" }],
};

function loadEnabledStaff() {
  getEnabledServiceStaff()
    .then((res) => {
      if (res.success) {
        enabledStaffList.value = res.result || [];
      }
    })
    .catch(() => {});
}

function open() {
  if (props.isAppointmentOrder) {
    appointmentTakeForm.value = { staffId: "", code: "" };
    loadEnabledStaff();
    emit("refresh-verification");
    visible.value = true;
    nextTick(() => {
      appointmentTakeFormRef.value?.clearValidate();
    });
    return;
  }
  orderTakeForm.qrCode = props.defaultVerificationCode || "";
  visible.value = true;
  nextTick(() => {
    orderTakeFormRef.value?.clearValidate();
  });
}

function appointmentVerifySubmit() {
  appointmentTakeFormRef.value.validate((valid) => {
    if (!valid) return;
    verifyLoading.value = true;
    verifyAppointmentCode({
      code: appointmentTakeForm.value.code,
      staffId: appointmentTakeForm.value.staffId,
    })
      .then((res) => {
        if (!res.success) return;
        const result = res.result || {};
        appointmentTakeForm.value.code = "";
        emit("refresh-verification");
        if (result.allVerified) {
          Message.success(
            result.orderCompleted
              ? "全部核销完成，订单已完成"
              : "全部核销完成，请在工单中结束服务"
          );
          visible.value = false;
          emit("completed");
        } else {
          Message.success(`核销成功（${result.verifiedCount}/${result.totalCount}）`);
        }
      })
      .finally(() => {
        verifyLoading.value = false;
      });
  });
}

function orderTakeSubmit() {
  orderTakeFormRef.value.validate((valid) => {
    if (!valid) return;
    API_Order.orderTake(props.sn, orderTakeForm.qrCode).then((res) => {
      if (res.success) {
        Message.success("订单核销成功");
        visible.value = false;
        emit("completed");
      }
    });
  });
}

defineExpose({ open });
</script>
