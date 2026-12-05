<template>
  <div class="search">
    <el-card shadow="never" class="mgmt-filter-card">
      <el-form
        ref="searchFormRef"
        :model="searchForm"
        label-width="76px"
        @submit.prevent="handleSearch"
      >
        <el-row :gutter="16">
          <el-col :xs="24" :sm="12" :md="8" :lg="6">
            <el-form-item label="活动名称" prop="promotionName">
              <el-input
                v-model="searchForm.promotionName"
                placeholder="请输入活动名称"
                clearable
                @keyup.enter="handleSearch"
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="6">
            <el-form-item label="活动状态" prop="promotionStatus">
              <el-select v-model="searchForm.promotionStatus" placeholder="请选择" clearable>
                <el-option label="未开始" value="NEW" />
                <el-option label="已开始/上架" value="START" />
                <el-option label="已结束/下架" value="END" />
                <el-option label="紧急关闭/作废" value="CLOSE" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="8" :lg="6">
            <el-form-item label="活动时间">
              <el-date-picker
                v-model="selectDate"
                type="daterange"
                clearable
                start-placeholder="开始日期"
                end-placeholder="结束日期"
              />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="24" :lg="6">
            <el-form-item class="form-actions">
              <el-button type="primary" class="search-btn" @click="handleSearch">搜索</el-button>
              <el-button @click="handleReset">重置</el-button>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <el-card shadow="never" class="mt_10">
      <ListActionBar>
        <el-button type="primary" @click="newAct">添加拼团</el-button>
        <template #right>
          <span class="mgmt-total-count">共 <span class="mgmt-total-num">{{ total }}</span> 条记录</span>
        </template>
      </ListActionBar>

      <el-table
        ref="table"
        v-loading="loading"
        border
        stripe
        :data="data"
        empty-text="暂无拼团活动"
        style="width: 100%"
      >
        <el-table-column
          prop="promotionName"
          label="活动名称"
          min-width="160"
          show-overflow-tooltip
        />
        <el-table-column label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag v-if="row" :type="promotionStatusTagType(row.promotionStatus)">
              {{ promotionStatusText(row.promotionStatus) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="storeName" label="所属店铺" min-width="140" show-overflow-tooltip />
        <el-table-column prop="startTime" label="活动开始时间" width="175">
          <template #default="{ row }">
            <span class="mgmt-time-text">{{ row?.startTime || "-" }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="endTime" label="活动结束时间" width="175">
          <template #default="{ row }">
            <span class="mgmt-time-text">{{ row?.endTime || "-" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="180" align="center" fixed="right">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-row-actions">
              <template v-if="row.promotionStatus === 'NEW'">
                <router-link class="link-text mgmt-action-link" :to="editRoute(row)">编辑</router-link>
                <span class="mgmt-op-split" aria-hidden="true">|</span>
                <router-link class="link-text mgmt-action-link" :to="manageRoute(row, 'manager')">管理</router-link>
              </template>
              <template v-else-if="row.promotionStatus !== 'CLOSE'">
                <router-link class="link-text mgmt-action-link" :to="manageRoute(row, 'view')">查看</router-link>
                <template v-if="row.promotionStatus === 'START'">
                  <span class="mgmt-op-split" aria-hidden="true">|</span>
                  <button type="button" class="link-text link-btn mgmt-action-link" @click="close(row)">关闭</button>
                </template>
              </template>
              <template v-else>
                <button type="button" class="link-text link-btn mgmt-action-link" @click="open(row)">开启</button>
              </template>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <div class="mt_10 mgmt-pagination-wrap">
        <el-pagination
          v-model:current-page="searchForm.pageNumber"
          v-model:page-size="searchForm.pageSize"
          :page-sizes="[20, 50, 100]"
          :total="total"
          layout="total, sizes, prev, pager, next, jumper"
          size="small"
          @current-change="changePage"
          @size-change="changePageSize"
        />
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from "vue";
import { useRouter } from "vue-router";
import ListActionBar from "@lilishop/shared/components/ListActionBar.vue";
import { getPintuanList, editPintuanStatus } from "@/api/promotion";
import { Message, Modal } from "@/utils/message";

defineOptions({ name: "pintuan" });

const router = useRouter();

const selectDate = ref([]);
const loading = ref(true);
const searchForm = reactive({
  pageNumber: 1,
  pageSize: 20,
  sort: "createTime",
  order: "desc",
  promotionName: "",
  promotionStatus: "",
});
const data = ref([]);
const total = ref(0);

// searchFormRef：模板 ref 改名避免与顶层变量互相覆盖
const searchFormRef = ref(null);

onMounted(() => {
  init();
});

function promotionStatusText(status) {
  const map = {
    NEW: "未开始",
    START: "已开始",
    END: "已结束",
    CLOSE: "已关闭",
  };
  return map[status] || "未知";
}
function promotionStatusTagType(status) {
  const map = {
    NEW: "info",
    START: "success",
    END: "danger",
    CLOSE: "danger",
  };
  return map[status] || "danger";
}
function init() {
  getDataList();
}
function changePage(v) {
  searchForm.pageNumber = v;
  getDataList();
}
function changePageSize(v) {
  searchForm.pageNumber = 1;
  searchForm.pageSize = v;
  getDataList();
}
function handleSearch() {
  searchForm.pageNumber = 1;
  searchForm.pageSize = 20;
  getDataList();
}
/**
 * 重置拼团活动筛选条件
 */
function handleReset() {
  searchForm.promotionName = "";
  searchForm.promotionStatus = "";
  selectDate.value = [];
  searchForm.pageNumber = 1;
  getDataList();
}
function getDataList() {
  loading.value = true;
  if (selectDate.value && selectDate.value[0] && selectDate.value[1]) {
    searchForm.startTime = new Date(selectDate.value[0]).getTime();
    searchForm.endTime = new Date(selectDate.value[1]).getTime();
  } else {
    searchForm.startTime = null;
    searchForm.endTime = null;
  }
  getPintuanList(searchForm)
    .then((res) => {
      if (res.success) {
        data.value = res.result.records;
        total.value = res.result.total;
      }
    })
    .finally(() => {
      loading.value = false;
    });
}
function newAct() {
  router.push({ name: "pintuan-edit" });
}
/**
 * 生成拼团活动编辑页路由位置
 * @param {object} v 拼团活动行数据
 * @returns {object} 路由定位对象
 */
function editRoute(v) {
  return { name: "pintuan-edit", query: { id: v.id } };
}
/**
 * 生成拼团商品管理或查看页路由位置
 * @param {object} v 拼团活动行数据
 * @param {string} status 模式标识（manager/view）
 * @returns {object} 路由定位对象
 */
function manageRoute(v, status) {
  return { name: "pintuan-goods", query: { id: v.id, status } };
}
function open(v) {
  const sTime = new Date();
  sTime.setMinutes(sTime.getMinutes() + 10);
  const eTime = new Date(new Date().setHours(0, 0, 0, 0) + 24 * 60 * 60 * 1000 - 1);
  const params = {
    startTime: sTime.getTime(),
    endTime: eTime.getTime(),
  };
  Modal.confirm({
    title: "确认开启",
    content: "您确认要开启此拼团活动？（默认为当前时间后十分钟至当天结束）",
    loading: true,
    onOk: () => {
      editPintuanStatus(v.id, params).then((res) => {
        Modal.remove();
        if (res.success) {
          Message.success("开启活动成功");
          getDataList();
        }
      });
    },
  });
}
function close(v) {
  Modal.confirm({
    title: "确认关闭",
    content: "您确认要关闭此拼团活动?",
    loading: true,
    onOk: () => {
      editPintuanStatus(v.id).then((res) => {
        Modal.remove();
        if (res.success) {
          Message.success("关闭活动成功");
          getDataList();
        }
      });
    },
  });
}
</script>

<style lang="scss" scoped>
.mt_10 {
  margin-top: 10px;
}

.mb_10 {
  margin-bottom: 10px;
}

.link-text {
  color: #409eff;
  cursor: pointer;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }

  &:focus-visible {
    outline: 2px solid #409eff;
    outline-offset: 2px;
    border-radius: 2px;
  }
}

.link-btn {
  background: transparent;
  border: 0;
  padding: 0;
  font: inherit;
}

.op-split {
  margin: 0 8px;
  color: #dcdee2;
}

:deep(.numeric-cell .cell) {
  font-variant-numeric: tabular-nums;
}
</style>
