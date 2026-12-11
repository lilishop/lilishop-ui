<template>
  <div class="address-page">
    <header class="page-head">
      <div class="page-head-copy">
        <div class="title-row">
          <h1 class="page-title">收货地址</h1>
          <span v-if="loaded && list.length" class="address-count">共 {{ list.length }} 条</span>
        </div>
        <p class="page-sub">管理常用收货地址，结算时可直接选用</p>
      </div>
      <el-button type="primary" size="small" @click="add">新增收货地址</el-button>
    </header>

    <el-skeleton v-if="loading" :rows="4" animated class="address-skeleton" />
    <el-empty v-else-if="loadFailed" description="加载收货地址失败，请重试">
      <el-button type="primary" size="small" @click="getAddrList">重新加载</el-button>
    </el-empty>
    <div v-else-if="list.length" class="address-grid">
      <article
        v-for="item in list"
        :key="item.id"
        class="address-card"
        :class="{ 'is-default': item.isDefault }"
      >
        <div class="card-top">
          <div class="recipient-info">
            <span class="recipient-name">{{ item.name }}</span>
            <span class="recipient-mobile">{{ item.mobile }}</span>
            <span v-if="item.alias" class="recipient-alias">· {{ item.alias }}</span>
          </div>
          <span v-if="item.isDefault" class="default-text">默认地址</span>
        </div>

        <p class="address-detail">{{ formatFullAddress(item) }}</p>

        <div class="card-footer">
          <div class="footer-left">
            <button
              v-if="!item.isDefault"
              type="button"
              class="card-action"
              :disabled="settingDefaultId === item.id"
              @click="setAsDefault(item)"
            >
              {{ settingDefaultId === item.id ? "设置中..." : "设为默认" }}
            </button>
          </div>
          <div class="footer-right">
            <button type="button" class="card-action" @click="edit(item.id)">编辑</button>
            <button type="button" class="card-action is-danger" @click="del(item.id)">删除</button>
          </div>
        </div>
      </article>
    </div>
    <empty v-else _Title="暂无收货地址" />
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import { Message, Modal } from "@/utils/message";
import { memberAddress, delMemberAddress, editMemberAddress } from "@/api/address.js";
import { unitAddress } from "@/plugins/filters.js";

defineOptions({ name: "MyAddress" });

const router = useRouter();

const list = ref([]);
const loading = ref(false);
const loaded = ref(false);
const loadFailed = ref(false);
const settingDefaultId = ref("");

/**
 * 拼接省市区与门牌详细地址，形成自然单段展示
 * @param {object} item 收货地址项
 * @returns {string} 完整收货地址文本
 */
function formatFullAddress(item) {
  const region = unitAddress(item?.consigneeAddressPath || "").trim();
  const detail = (item?.detail || "").trim();
  return [region, detail].filter(Boolean).join(" ");
}

/**
 * 跳转至新增收货地址页
 */
function add() {
  router.push("/home/addAddress");
}

/**
 * 跳转至编辑收货地址页
 * @param {string} id 地址主键 ID
 */
function edit(id) {
  router.push({ path: "/home/addAddress", query: { id } });
}

/**
 * 在列表页一键将指定地址设为默认收货地址，仅提交接口需要的业务字段
 * @param {object} item 目标地址对象
 */
function setAsDefault(item) {
  if (!item || !item.id || settingDefaultId.value) return;
  const payload = {
    id: item.id,
    name: item.name,
    mobile: item.mobile,
    consigneeAddressPath: item.consigneeAddressPath,
    consigneeAddressIdPath: item.consigneeAddressIdPath,
    detail: item.detail,
    alias: item.alias || "",
    lat: item.lat || "",
    lon: item.lon || "",
    isDefault: true,
  };
  settingDefaultId.value = item.id;
  editMemberAddress(payload)
    .then((res) => {
      if (res.success) {
        Message.success("已设为默认地址");
        getAddrList();
      }
    })
    .finally(() => {
      settingDefaultId.value = "";
    });
}

/**
 * 删除指定收货地址
 * @param {string} id 地址主键 ID
 */
function del(id) {
  Modal.confirm({
    title: "删除收货地址",
    content: "确定要删除这条收货地址吗？",
    onOk: () => {
      delMemberAddress(id).then((res) => {
        if (res.success) {
          Message.success("删除成功");
          getAddrList();
        }
      });
    },
    onCancel: () => {},
  });
}

/**
 * 拉取当前登录会员的收货地址列表
 */
function getAddrList() {
  loading.value = true;
  loadFailed.value = false;
  memberAddress()
    .then((res) => {
      if (res.success) {
        list.value = (res.result && res.result.records) || [];
      }
    })
    .catch(() => {
      loadFailed.value = true;
    })
    .finally(() => {
      loading.value = false;
      loaded.value = true;
    });
}

onMounted(() => {
  getAddrList();
});
</script>

<style scoped lang="scss">
.address-page {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.page-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding-bottom: 18px;
  border-bottom: 1px solid #eef0f3;
}

.title-row {
  display: flex;
  align-items: baseline;
  gap: 10px;
}

.page-title {
  margin: 0;
  color: #14171f;
  font-size: 20px;
  font-weight: 600;
  line-height: 28px;
}

.address-count {
  color: #8c929f;
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}

.page-sub {
  margin: 4px 0 0;
  color: #6b7280;
  font-size: 13px;
  line-height: 20px;
}

.address-skeleton {
  padding-top: 8px;
}

.address-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.address-card {
  display: flex;
  flex-direction: column;
  padding: 18px 20px 14px;
  border: 1px solid transparent;
  border-radius: 10px;
  background: #f7f8fa;
  transition: background-color 0.18s ease, border-color 0.18s ease;

  &:hover {
    background: #fff;
    border-color: #dce1e8;
  }

  &.is-default {
    background: #fff;
    border-color: #e4e7ed;
  }
}

.card-top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
}

.recipient-info {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 4px 10px;
  min-width: 0;
}

.recipient-name {
  color: #14171f;
  font-size: 15px;
  font-weight: 600;
  line-height: 22px;
}

.recipient-mobile {
  color: #5a606c;
  font-size: 14px;
  line-height: 22px;
  font-variant-numeric: tabular-nums;
}

.recipient-alias {
  color: #8c929f;
  font-size: 13px;
  line-height: 20px;
}

.default-text {
  flex-shrink: 0;
  color: $theme_color;
  font-size: 12px;
  font-weight: 600;
  line-height: 20px;
}

.address-detail {
  margin: 10px 0 0;
  flex: 1;
  color: #4b5563;
  font-size: 13px;
  line-height: 1.65;
  word-break: break-word;
}

.card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 14px;
  padding-top: 12px;
  border-top: 1px solid #eceff3;
}

.footer-left,
.footer-right {
  display: flex;
  align-items: center;
  gap: 16px;
}

.card-action {
  border: none;
  background: transparent;
  padding: 0;
  font-family: inherit;
  font-size: 13px;
  line-height: 20px;
  color: #6b7280;
  cursor: pointer;
  border-radius: 3px;
  transition: color 0.18s ease;

  &:hover:not(:disabled) {
    color: $theme_color;
  }

  &:disabled {
    cursor: default;
    opacity: 0.6;
  }

  &:focus-visible {
    outline: 2px solid $theme_color;
    outline-offset: 2px;
  }
}

@media (max-width: 860px) {
  .address-grid {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  .address-card,
  .card-action {
    transition: none;
  }
}
</style>
