<template>
  <div class="search">
    <el-card>
      <div class="operation padding-row">
        <el-button type="primary" :loading="creating" @click="handleCreate">生成盘点单</el-button>
        <span class="tip">将快照当前店铺全部 SKU 库存，不调整实际库存</span>
      </div>
      <el-table v-loading="loading" :data="data" border class="mt_10" style="width: 100%">
        <el-table-column prop="sn" label="盘点单号" width="220" show-overflow-tooltip class-name="numeric-cell" />
        <el-table-column prop="itemTotal" label="商品数" width="90" align="center" class-name="numeric-cell" />
        <el-table-column prop="makerName" label="制单人" width="120" show-overflow-tooltip />
        <el-table-column prop="countTime" label="盘点时间" width="170" class-name="numeric-cell" />
        <el-table-column prop="createTime" label="创建时间" width="170" class-name="numeric-cell" />
        <el-table-column label="操作" width="100" align="right" fixed="right">
          <template #default="{ row }">
            <a
              class="link-text"
              :href="detailHref(row)"
              @click="handleDetailClick($event, row)"
            >
              查看明细
            </a>
          </template>
        </el-table-column>
      </el-table>
      <div class="mt_10" style="display: flex; justify-content: flex-end">
        <el-pagination
          v-model:current-page="searchForm.pageNumber"
          v-model:page-size="searchForm.pageSize"
          :page-sizes="[10, 20, 50]"
          :total="total"
          layout="total, sizes, prev, pager, next, jumper"
          size="small"
          @current-change="getDataList"
          @size-change="getDataList"
        />
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useTable } from "@/utils/useTable";
import { createInventoryCount, getInventoryCountPage } from "@/api/procurement";
import { Message, Modal } from "@/utils/message";
import { customRouterPush } from "@/utils/filters";

defineOptions({ name: "procurement-inventory-count-list" });

const router = useRouter();

const creating = ref(false);
const { loading, data, total, searchForm, getDataList } = useTable(getInventoryCountPage);

function handleCreate() {
  Modal.confirm({
    title: "生成盘点单",
    content: "将快照当前店铺全部 SKU 库存，是否继续？",
    onOk: () => {
      creating.value = true;
      createInventoryCount()
        .then((res) => {
          if (res.success) {
            Message.success("盘点单已生成");
            getDataList();
          }
        })
        .finally(() => {
          creating.value = false;
        });
    },
  });
}

/**
 * 解析盘点单明细页链接地址，支持新标签页打开与右键复制
 * @param {object} row 盘点单行数据
 * @returns {string} 解析后的路由 href
 */
function detailHref(row) {
  return router.resolve({
    name: "procurement-inventory-count-detail",
    query: { id: row.id, sn: row.sn },
  }).href;
}

/**
 * 拦截普通左键点击沿用系统跳转逻辑，保留 Cmd/Ctrl 或中键新标签打开行为
 * @param {MouseEvent} event 点击事件对象
 * @param {object} row 盘点单行数据
 */
function handleDetailClick(event, row) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
    return;
  }
  event.preventDefault();
  goDetail(row);
}

function goDetail(row) {
  customRouterPush({
    name: "procurement-inventory-count-detail",
    query: { id: row.id, sn: row.sn },
  });
}
</script>

<style scoped>
.tip {
  margin-left: 12px;
  color: #606266;
  font-size: 13px;
}
.link-text {
  color: #409eff;
  cursor: pointer;
  text-decoration: none;
}
.link-text:hover {
  text-decoration: underline;
}
.link-text:focus-visible {
  outline: 2px solid #409eff;
  outline-offset: 2px;
  border-radius: 2px;
}
:deep(.numeric-cell .cell) {
  font-variant-numeric: tabular-nums;
}
</style>
