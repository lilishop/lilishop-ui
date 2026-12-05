<template>
  <div class="search">
    <el-card shadow="never">
      <ListActionBar>
        <template #right>
          <span class="mgmt-total-count">
            共 <span class="mgmt-total-num">{{ formatInteger(total) }}</span> 条
          </span>
        </template>
      </ListActionBar>

      <el-table v-loading="loading" border stripe :data="data" empty-text="暂无分销员导入记录" style="width: 100%">
        <el-table-column label="批次 ID" min-width="200" show-overflow-tooltip>
          <template #default="{ row }">
            <span class="mgmt-sn-primary mgmt-tabular">{{ row?.id || "-" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="导入总数" width="110" align="right">
          <template #default="{ row }">
            <span class="mgmt-num-text">{{ formatInteger(row?.totalCount) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="成功数" width="100" align="right">
          <template #default="{ row }">
            <span :class="Number(row?.successCount || 0) > 0 ? 'mgmt-money-in' : 'mgmt-money-muted'">
              {{ formatInteger(row?.successCount) }}
            </span>
          </template>
        </el-table-column>
        <el-table-column label="失败数" width="100" align="right">
          <template #default="{ row }">
            <span :class="Number(row?.failCount || 0) > 0 ? 'mgmt-money-out' : 'mgmt-money-muted'">
              {{ formatInteger(row?.failCount) }}
            </span>
          </template>
        </el-table-column>
        <el-table-column label="导入状态" width="110" align="center">
          <template #default="{ row }">
            <el-tag v-if="row" :type="statusTagType(row.status)" size="small">{{ statusLabel(row.status) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="operatorName" label="操作人" min-width="120" show-overflow-tooltip />
        <el-table-column label="导入时间" width="175" align="center">
          <template #default="{ row }">
            <span class="mgmt-time-text">{{ row?.createTime || "-" }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="135" align="center" fixed="right">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-row-actions">
              <el-button
                v-if="row.failCount > 0"
                link
                type="primary"
                class="mgmt-action-link"
                @click="downloadFailList(row)"
              >
                下载失败列表
              </el-button>
              <span v-else class="mgmt-empty-dash">-</span>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <div class="mgmt-pagination-wrap mt_10">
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
import { useTable } from "@/utils/useTable";
import {
  downloadDistributionImportFailItems,
  getDistributionImportBatches,
} from "@/api/distribution";
import { downloadBlob } from "@/utils/downloadBlob";
import { Message } from "@/utils/message";
import { formatInteger } from "@/utils/formatters";
import ListActionBar from "@/components/list-action-bar.vue";

defineOptions({ name: "distributionImportRecord" });

const { loading, data, total, searchForm, getDataList } = useTable(
  getDistributionImportBatches,
  { pageSize: 20 }
);

function statusLabel(status) {
  const map = {
    PROCESSING: "处理中",
    DONE: "已完成",
    FAILED: "失败",
  };
  return map[status] || status || "-";
}

function statusTagType(status) {
  const map = {
    PROCESSING: "warning",
    DONE: "success",
    FAILED: "danger",
  };
  return map[status] || "info";
}

function changePage() {
  getDataList();
}

function changePageSize() {
  searchForm.pageNumber = 1;
  getDataList();
}

function downloadFailList(row) {
  if (!row || !row.failCount) return;
  downloadDistributionImportFailItems(row.id)
    .then((blob) => {
      if (blob && blob.type && blob.type.includes("application/json")) {
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const result = JSON.parse(reader.result);
            Message.error(result.message || "下载失败");
          } catch {
            Message.error("下载失败");
          }
        };
        reader.readAsText(blob);
        return;
      }
      downloadBlob(blob, `分销员导入失败列表_${row.id}.xlsx`);
      Message.success("下载成功");
    })
    .catch(() => {
      Message.error("下载失败");
    });
}
</script>
