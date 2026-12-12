<template>
  <div>
    <el-dialog
      v-model="showAddr"
      :title="isEdit ? '编辑收货地址' : '新增收货地址'"
      width="560px"
      align-center
      :close-on-click-modal="false"
      class="checkout-address-dialog"
      @closed="handleDialogClosed"
    >
      <el-skeleton v-if="detailLoading" :rows="5" animated class="dialog-skeleton" />
      <el-form
        v-else
        ref="formRef"
        :model="formData"
        :rules="ruleInline"
        label-position="left"
        label-width="84px"
        class="address-dialog-form"
      >
        <el-form-item label="收件人" prop="name">
          <el-input
            v-model="formData.name"
            maxlength="20"
            placeholder="请输入收件人姓名"
          />
        </el-form-item>

        <el-form-item label="手机号码" prop="mobile">
          <el-input
            v-model="formData.mobile"
            maxlength="11"
            placeholder="请输入 11 位手机号码"
          />
        </el-form-item>

        <el-form-item label="收件地区" prop="address">
          <button
            type="button"
            class="region-trigger"
            :class="{ 'is-empty': !formData.address }"
            @click="openRegionPicker"
          >
            <span class="region-text">{{ formData.address || "请选择省 / 市 / 区 / 街道" }}</span>
            <span class="region-action">{{ formData.address ? "修改地区" : "选择地区" }}</span>
          </button>
        </el-form-item>

        <el-form-item label="详细地址" prop="detail">
          <el-input
            v-model="formData.detail"
            type="textarea"
            :rows="2"
            maxlength="100"
            resize="none"
            placeholder="街道、小区、楼栋号、单元室等详细地址"
          />
        </el-form-item>

        <el-form-item label="地址别名">
          <div class="alias-field">
            <el-input
              v-model="formData.alias"
              :maxlength="5"
              show-word-limit
              placeholder="选填，例如家、公司"
            />
            <div class="alias-presets">
              <button
                v-for="preset in ALIAS_PRESETS"
                :key="preset"
                type="button"
                class="alias-preset-btn"
                :class="{ 'is-selected': formData.alias === preset }"
                @click="selectAliasPreset(preset)"
              >
                {{ preset }}
              </button>
            </div>
          </div>
        </el-form-item>

        <el-form-item label="默认地址" class="default-form-item">
          <div class="default-switch-row">
            <el-switch v-model="formData.isDefault" />
            <span class="switch-hint">下单结算时将优先使用该地址</span>
          </div>
        </el-form-item>
      </el-form>

      <template #footer>
        <div class="dialog-footer">
          <el-button @click="hide">取消</el-button>
          <el-button
            type="primary"
            :loading="loading"
            :disabled="detailLoading"
            @click="save"
          >
            保存收货地址
          </el-button>
        </div>
      </template>
    </el-dialog>

    <multipleMap ref="mapRef" @callback="getAddress" />
  </div>
</template>

<script setup>
import { computed, nextTick, ref, watch } from "vue";
import { Message } from "@/utils/message";
import multipleMap from "@/components/map/multiple-map";
import * as RegExp from "@/plugins/RegExp.js";
import {
  newMemberAddress,
  editMemberAddress,
  getAddrDetail,
} from "@/api/address";

defineOptions({ name: "addressManage" });

const ALIAS_PRESETS = ["家", "公司", "学校"];

const props = defineProps({
  /** 传入的地址主键 ID，空字符串表示新增 */
  id: {
    default: "",
    type: String,
  },
});

const emit = defineEmits(["change"]);

const showAddr = ref(false);
const activeId = ref("");
const detailLoading = ref(false);
const loading = ref(false);
const formRef = ref(null);
const mapRef = ref(null);
let fetchSeq = 0;

/**
 * 构建空白地址表单数据，避免新增与编辑之间残留脏字段
 * @returns {object} 默认表单对象
 */
function createEmptyForm() {
  return {
    name: "",
    mobile: "",
    address: "",
    consigneeAddressIdPath: "",
    detail: "",
    alias: "",
    lat: "",
    lon: "",
    isDefault: false,
  };
}

const formData = ref(createEmptyForm());

const isEdit = computed(() => Boolean(activeId.value));

const ruleInline = {
  name: [{ required: true, message: "请输入收件人姓名", trigger: "blur" }],
  mobile: [
    { required: true, message: "请输入手机号码", trigger: "blur" },
    {
      pattern: RegExp.mobile,
      message: "请输入正确的手机号码",
      trigger: "blur",
    },
  ],
  address: [{ required: true, message: "请选择收件地区", trigger: "change" }],
  detail: [{ required: true, message: "请输入详细地址", trigger: "blur" }],
};

/**
 * 打开省市区与地图选点弹窗，并回显当前已选地区
 */
function openRegionPicker() {
  mapRef.value?.open({
    ids: formData.value.consigneeAddressIdPath,
    names: formData.value.address,
  });
}

/**
 * 快捷填入或取消地址别名
 * @param {string} preset 预设别名
 */
function selectAliasPreset(preset) {
  formData.value.alias = formData.value.alias === preset ? "" : preset;
}

/**
 * 校验并提交新增或编辑收货地址，仅携带接口所需业务字段
 */
function save() {
  if (loading.value || detailLoading.value) return;
  formRef.value?.validate((valid) => {
    if (!valid) return;
    const normalizedPath = String(formData.value.address || "")
      .trim()
      .replace(/[\s,]+/g, ",");
    const params = {
      name: String(formData.value.name || "").trim(),
      mobile: String(formData.value.mobile || "").trim(),
      consigneeAddressPath: normalizedPath,
      consigneeAddressIdPath: formData.value.consigneeAddressIdPath || "",
      detail: String(formData.value.detail || "").trim(),
      alias: String(formData.value.alias || "").trim(),
      lat: formData.value.lat || "",
      lon: formData.value.lon || "",
      isDefault: Boolean(formData.value.isDefault),
    };
    if (isEdit.value) {
      params.id = formData.value.id || activeId.value;
    }

    loading.value = true;
    const request = isEdit.value
      ? editMemberAddress(params)
      : newMemberAddress(params);
    request
      .then((res) => {
        if (res.success) {
          Message.success(isEdit.value ? "编辑地址成功" : "新增地址成功");
          emit("change", true);
          hide();
        }
      })
      .finally(() => {
        loading.value = false;
      });
  });
}

/**
 * 拉取指定地址详情并回填表单（带请求序号防快速切换串数据）
 * @param {string} id 地址主键 ID
 */
function getAddrById(id) {
  const seq = ++fetchSeq;
  detailLoading.value = true;
  getAddrDetail(id)
    .then((res) => {
      if (seq !== fetchSeq) return;
      if (res.success && res.result) {
        const data = res.result;
        formData.value = {
          id: data.id,
          name: data.name || "",
          mobile: data.mobile || "",
          address: (data.consigneeAddressPath || "").replace(/,/g, " "),
          consigneeAddressIdPath: data.consigneeAddressIdPath || "",
          detail: data.detail || "",
          alias: data.alias || "",
          lat: data.lat || "",
          lon: data.lon || "",
          isDefault: Boolean(data.isDefault),
        };
        nextTick(() => {
          formRef.value?.clearValidate();
        });
      }
    })
    .finally(() => {
      if (seq === fetchSeq) {
        detailLoading.value = false;
      }
    });
}

/**
 * 接收地区选择器或地图选点回调，统一空格分隔展示并清除地区校验提示
 * @param {object} val 选点回调数据
 */
function getAddress(val) {
  if (!val || !val.data) return;
  if (val.type === "select" && Array.isArray(val.data) && val.data.length) {
    const paths = val.data
      .map((item) => item.name)
      .filter(Boolean)
      .join(" ");
    const ids = val.data
      .map((item) => item.id)
      .filter(Boolean)
      .join(",");
    formData.value.address = paths;
    formData.value.consigneeAddressIdPath = ids;
    const lastCenter = val.data[val.data.length - 1]?.center;
    if (typeof lastCenter === "string" && lastCenter.includes(",")) {
      const coord = lastCenter.split(",");
      formData.value.lon = coord[0] || "";
      formData.value.lat = coord[1] || "";
    }
  } else if (val.data) {
    formData.value.address = String(val.data.addr || "").replace(/,/g, " ");
    formData.value.consigneeAddressIdPath = val.data.addrId || "";
    if (val.data.address) {
      formData.value.detail = val.data.address;
    }
    if (val.data.position) {
      formData.value.lat = val.data.position.lat ?? "";
      formData.value.lon = val.data.position.lng ?? "";
    }
  }
  formRef.value?.clearValidate("address");
}

/**
 * 打开地址弹窗；支持显式传入目标 ID，保证重复编辑同一地址时始终拉取最新数据
 * @param {string} [targetId] 可选的地址 ID，缺省时沿用 props.id
 */
function show(targetId) {
  const resolvedId =
    targetId !== undefined ? String(targetId || "") : String(props.id || "");
  activeId.value = resolvedId;
  showAddr.value = true;
  if (resolvedId) {
    getAddrById(resolvedId);
  } else {
    fetchSeq += 1;
    detailLoading.value = false;
    formData.value = createEmptyForm();
    nextTick(() => {
      formRef.value?.clearValidate();
    });
  }
}

/**
 * 关闭地址弹窗
 */
function hide() {
  showAddr.value = false;
}

/**
 * 弹窗关闭动画结束后重置校验状态与残留输入
 */
function handleDialogClosed() {
  fetchSeq += 1;
  detailLoading.value = false;
  formData.value = createEmptyForm();
  formRef.value?.clearValidate();
}

defineExpose({ show, hide });

watch(
  () => props.id,
  (v) => {
    if (!showAddr.value) return;
    const nextId = String(v || "");
    if (nextId === activeId.value) return;
    activeId.value = nextId;
    if (nextId) {
      getAddrById(nextId);
    } else {
      formData.value = createEmptyForm();
      nextTick(() => {
        formRef.value?.clearValidate();
      });
    }
  }
);
</script>

<style scoped lang="scss">
.dialog-skeleton {
  padding: 8px 4px;
}

.address-dialog-form {
  padding: 4px 4px 0;

  :deep(.el-form-item) {
    margin-bottom: 18px;
  }

  :deep(.el-form-item__label) {
    color: #374151;
    font-size: 14px;
    font-weight: 500;
  }

  :deep(.el-input__wrapper),
  :deep(.el-textarea__inner) {
    border-radius: 6px;
  }
}

.default-form-item {
  margin-bottom: 4px !important;
}

.region-trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  min-height: 36px;
  padding: 6px 12px;
  border: 1px solid #dcdfe6;
  border-radius: 6px;
  background: #fff;
  font-family: inherit;
  font-size: 14px;
  line-height: 22px;
  text-align: left;
  cursor: pointer;
  transition: border-color 0.18s ease;

  &:hover {
    border-color: #c0c4cc;
  }

  &:focus-visible {
    outline: none;
    border-color: $theme_color;
  }

  &.is-empty .region-text {
    color: #a8abb2;
  }
}

.region-text {
  flex: 1;
  min-width: 0;
  color: #14171f;
  word-break: break-word;
}

.region-action {
  flex-shrink: 0;
  color: $theme_color;
  font-size: 13px;
  font-weight: 500;
}

.alias-field {
  width: 100%;
}

.alias-presets {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 8px;
}

.alias-preset-btn {
  padding: 3px 12px;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  background: #f7f8fa;
  color: #5a606c;
  font-family: inherit;
  font-size: 12px;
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
    font-weight: 500;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
  }
}

.default-switch-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.switch-hint {
  color: #8c929f;
  font-size: 12px;
  line-height: 20px;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}

@media (prefers-reduced-motion: reduce) {
  .region-trigger,
  .alias-preset-btn {
    transition: none;
  }
}
</style>
