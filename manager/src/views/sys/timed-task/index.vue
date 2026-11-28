<template>
  <div class="timed-task-page">
    <el-card shadow="never">
      <!-- 顶部统计与操作栏 -->
      <div class="header-bar">
        <div class="stats-info" aria-live="polite">
          <span class="stat-item">全部任务：<b class="mgmt-tabular">{{ taskList.length }}</b></span>
          <el-divider direction="vertical" />
          <span class="stat-item text-success">运行中：<b class="mgmt-tabular">{{ runningCount }}</b></span>
          <el-divider direction="vertical" />
          <span class="stat-item text-muted">已暂停：<b class="mgmt-tabular">{{ pausedCount }}</b></span>
        </div>
        <div class="filter-actions">
          <el-input
            v-model="searchKeyword"
            name="taskSearch"
            autocomplete="off"
            aria-label="搜索任务名称或标识"
            placeholder="搜索任务名称 / 标识"
            clearable
            style="width: 240px; margin-right: 12px"
            :prefix-icon="Search"
          />
        </div>
      </div>

      <!-- 分组 Tabs -->
      <el-tabs v-model="activeGroup" class="timed-task-tabs" style="margin-top: 12px">
        <el-tab-pane label="全部" name="ALL" />
        <el-tab-pane
          v-for="g in groupList"
          :key="g"
          :label="g"
          :name="g"
        />
      </el-tabs>

      <!-- 任务列表表格 -->
      <el-table
        v-loading="loading"
        :data="filteredTasks"
        border
        stripe
        empty-text="暂无定时任务"
        style="width: 100%; margin-top: 8px"
      >
        <el-table-column label="任务名称 / 标识" min-width="176">
          <template #default="{ row }">
            <div class="task-title-cell">
              <span class="task-name text-ellipsis" :title="row.name">{{ row.name }}</span>
              <span class="task-id text-ellipsis" translate="no" :title="row.id">{{ row.id }}</span>
            </div>
          </template>
        </el-table-column>

        <el-table-column prop="group" label="分组" width="84" align="center">
          <template #default="{ row }">
            <el-tag size="small" effect="plain">{{ row.group || '其他' }}</el-tag>
          </template>
        </el-table-column>

        <el-table-column prop="description" label="任务说明" min-width="146" show-overflow-tooltip />

        <el-table-column label="Cron 表达式" width="150">
          <template #default="{ row }">
            <div class="cron-cell">
              <code class="cron-tag" translate="no">{{ row.cron }}</code>
              <el-button
                link
                type="primary"
                size="small"
                :icon="Edit"
                title="修改 Cron 表达式"
                :aria-label="`修改 ${row.name} 的 Cron 表达式`"
                @click="openEditDialog(row)"
              />
            </div>
          </template>
        </el-table-column>

        <el-table-column label="状态" width="72" align="center">
          <template #default="{ row }">
            <el-switch
              v-model="row.status"
              :loading="row.statusLoading"
              :active-value="true"
              :inactive-value="false"
              :label="`${row.status ? '暂停' : '开启'}任务 ${row.name}`"
              :aria-label="`${row.status ? '暂停' : '开启'}任务 ${row.name}`"
              @change="(val) => handleStatusChange(row, val)"
            />
          </template>
        </el-table-column>

        <el-table-column label="上次执行" width="166" align="center">
          <template #default="{ row }">
            <div class="exec-stack">
              <span class="mgmt-tabular mgmt-cell-sub">{{ row.lastExecTime || "—" }}</span>
              <template v-if="row.lastExecStatus === 1">
                <el-tag type="success" size="small" effect="light">
                  成功<span v-if="row.lastExecCost != null" class="mgmt-tabular"> ({{ row.lastExecCost }}&nbsp;ms)</span>
                </el-tag>
              </template>
              <template v-else-if="row.lastExecStatus === 0">
                <el-tooltip effect="dark" :content="row.lastExecError || '未知错误'" placement="top">
                  <button
                    type="button"
                    class="exec-fail-btn"
                    :aria-label="`查看失败原因：${row.lastExecError || '未知错误'}`"
                  >
                    <el-tag type="danger" size="small" effect="light">
                      失败 <span aria-hidden="true">ℹ</span>
                    </el-tag>
                  </button>
                </el-tooltip>
              </template>
              <template v-else>
                <el-tag type="info" size="small" effect="light">未执行</el-tag>
              </template>
            </div>
          </template>
        </el-table-column>

        <el-table-column label="操作" width="146" align="right">
          <template #default="{ row }">
            <div v-if="row" class="mgmt-row-actions">
              <el-button
                type="primary"
                link
                class="mgmt-action-link"
                @click="openEditDialog(row)"
              >
                配置
              </el-button>
              <span class="mgmt-action-divider" aria-hidden="true">|</span>
              <el-button
                type="warning"
                link
                class="mgmt-action-link"
                :loading="row.triggering"
                @click="handleTrigger(row)"
              >
                立即执行
              </el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 修改 Cron 表达式抽屉 -->
    <el-drawer
      v-model="editDialogVisible"
      :title="`配置任务：${currentRow?.name || ''}`"
      size="min(540px, 92vw)"
      append-to-body
      :close-on-click-modal="false"
      destroy-on-close
      class="timed-task-drawer"
    >
      <el-form
        ref="editFormRef"
        :model="editForm"
        :rules="editFormRules"
        label-width="110px"
        style="margin-top: 10px"
        @submit.prevent="handleSave"
      >
        <el-form-item label="任务标识">
          <el-input :model-value="currentRow?.id" disabled />
        </el-form-item>
        <el-form-item label="任务名称">
          <el-input :model-value="currentRow?.name" disabled />
        </el-form-item>
        <el-form-item label="任务说明">
          <div class="desc-text">{{ currentRow?.description || '—' }}</div>
        </el-form-item>
        <el-form-item label="Cron 表达式" prop="cron">
          <el-input
            v-model="editForm.cron"
            name="cron"
            autocomplete="off"
            spellcheck="false"
            placeholder="例如：0 0/5 * * * ?"
            clearable
          />
        </el-form-item>
        <el-form-item label="快捷预设">
          <div class="cron-presets">
            <el-button
              v-for="p in cronPresets"
              :key="p.cron"
              size="small"
              text
              bg
              @click="editForm.cron = p.cron"
            >
              {{ p.label }}
            </el-button>
          </div>
        </el-form-item>
        <el-form-item label="启用状态">
          <el-switch v-model="editForm.status" />
          <span style="margin-left: 10px; color: #909399; font-size: 13px">
            {{ editForm.status ? '保存后自动开启调度' : '保存后暂停该任务调度' }}
          </span>
        </el-form-item>
      </el-form>

      <template #footer>
        <el-button @click="editDialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="saving" @click="handleSave">保存</el-button>
      </template>
    </el-drawer>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import { Search, Edit } from '@element-plus/icons-vue';
import { getTimedTaskList, updateTimedTask, triggerTimedTask } from '@/api/timedTask.js';

defineOptions({ name: 'timed-task-manage' });

const loading = ref(false);
const taskList = ref([]);
const activeGroup = ref('ALL');
const searchKeyword = ref('');

// 对话框表单
const editDialogVisible = ref(false);
const editFormRef = ref(null);
const currentRow = ref(null);
const saving = ref(false);
const editForm = ref({
  id: '',
  cron: '',
  status: true,
});
const editFormRules = {
  cron: [
    {
      required: true,
      validator: (_rule, value, callback) => {
        if (!value || !String(value).trim()) {
          callback(new Error('Cron 表达式不能为空'));
        } else {
          callback();
        }
      },
      trigger: 'blur',
    },
  ],
};

// 快捷 Cron 模板
const cronPresets = [
  { label: '每1分钟', cron: '0 * * * * ?' },
  { label: '每5分钟', cron: '0 0/5 * * * ?' },
  { label: '每10分钟', cron: '0 0/10 * * * ?' },
  { label: '每30分钟', cron: '0 0/30 * * * ?' },
  { label: '每小时整点', cron: '0 0 * * * ?' },
  { label: '每日0点', cron: '0 0 0 * * ?' },
  { label: '每日凌晨2点', cron: '0 0 2 * * ?' },
  { label: '每日凌晨3点', cron: '0 0 3 * * ?' },
  { label: '每日凌晨6点', cron: '0 0 6 * * ?' },
];

const runningCount = computed(() => {
  return taskList.value.filter((t) => t.status).length;
});

const pausedCount = computed(() => {
  return taskList.value.filter((t) => !t.status).length;
});

const groupList = computed(() => {
  const set = new Set();
  taskList.value.forEach((t) => {
    if (t.group) set.add(t.group);
  });
  return Array.from(set);
});

const filteredTasks = computed(() => {
  let list = taskList.value;
  if (activeGroup.value !== 'ALL') {
    list = list.filter((t) => t.group === activeGroup.value);
  }
  if (searchKeyword.value.trim()) {
    const kw = searchKeyword.value.trim().toLowerCase();
    list = list.filter(
      (t) =>
        (t.name && t.name.toLowerCase().includes(kw)) ||
        (t.id && t.id.toLowerCase().includes(kw)) ||
        (t.description && t.description.toLowerCase().includes(kw))
    );
  }
  return list;
});

function loadData() {
  loading.value = true;
  getTimedTaskList()
    .then((res) => {
      if (res && res.success && res.result) {
        taskList.value = res.result.map((t) => ({
          ...t,
          statusLoading: false,
          triggering: false,
        }));
      } else {
        ElMessage.error(res?.message || '获取定时任务列表失败');
      }
    })
    .catch(() => {
      ElMessage.error('获取定时任务列表失败，请稍后重试');
    })
    .finally(() => {
      loading.value = false;
    });
}

function handleStatusChange(row, newStatus) {
  row.statusLoading = true;
  updateTimedTask({
    id: row.id,
    status: newStatus,
  })
    .then((res) => {
      row.statusLoading = false;
      if (res.success) {
        ElMessage.success(`任务 "${row.name}" 已${newStatus ? '开启' : '暂停'}`);
      } else {
        row.status = !newStatus;
        ElMessage.error(res.message || '修改状态失败');
      }
    })
    .catch(() => {
      row.statusLoading = false;
      row.status = !newStatus;
      ElMessage.error('网络异常，修改状态失败');
    });
}

function openEditDialog(row) {
  currentRow.value = row;
  editForm.value = {
    id: row.id,
    cron: row.cron,
    status: row.status,
  };
  editDialogVisible.value = true;
}

function handleSave() {
  if (saving.value) return;
  editFormRef.value?.validate((valid) => {
    if (!valid) return;
    saving.value = true;
    updateTimedTask({
      id: editForm.value.id,
      cron: editForm.value.cron.trim(),
      status: editForm.value.status,
    })
      .then((res) => {
        if (res && res.success) {
          ElMessage.success('定时任务配置保存成功');
          editDialogVisible.value = false;
          loadData();
        } else {
          ElMessage.error(res?.message || '保存失败');
        }
      })
      .catch(() => {
        ElMessage.error('保存失败');
      })
      .finally(() => {
        saving.value = false;
      });
  });
}

function handleTrigger(row) {
  if (row.triggering) return;
  ElMessageBox.confirm(`确认要手动立即执行一次「${row.name}」任务吗？`, '提示', {
    confirmButtonText: '立即执行',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      if (row.triggering) return;
      row.triggering = true;
      triggerTimedTask(row.id)
        .then((res) => {
          if (res && res.success) {
            ElMessage.success(`「${row.name}」执行成功`);
            loadData();
          } else {
            ElMessage.error(res?.message || '执行失败');
          }
        })
        .catch((err) => {
          ElMessage.error(err?.response?.data?.message || '执行失败');
        })
        .finally(() => {
          row.triggering = false;
        });
    })
    .catch(() => {});
}

onMounted(() => {
  loadData();
});
</script>

<style scoped>
.timed-task-page {
  padding: 10px;
}

.header-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

.stats-info {
  display: flex;
  align-items: center;
  font-size: 14px;
}

.stat-item {
  color: #606266;
}

.stat-item b {
  margin-left: 4px;
  font-size: 16px;
}

.text-success b {
  color: #67c23a;
}

.text-muted b {
  color: #909399;
}

.task-title-cell {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.text-ellipsis {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.exec-stack {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.task-name {
  font-weight: 600;
  color: #303133;
}

.task-id {
  font-size: 12px;
  color: #909399;
  font-family: Consolas, Monaco, monospace;
}

.cron-cell {
  display: flex;
  align-items: center;
  gap: 6px;
}

.cron-tag {
  background-color: #f4f4f5;
  color: #409eff;
  padding: 2px 6px;
  border-radius: 4px;
  font-family: Consolas, Monaco, monospace;
  font-size: 13px;
}

.desc-text {
  color: #606266;
  font-size: 13px;
}

.cron-presets {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.exec-fail-btn {
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
  line-height: 1;
  border-radius: 4px;
}

.exec-fail-btn:focus-visible {
  outline: 2px solid var(--el-color-primary);
  outline-offset: 2px;
}

.timed-task-tabs :deep(.el-tabs__item:focus-visible) {
  outline: 2px solid var(--el-color-primary);
  outline-offset: -2px;
  border-radius: 4px;
}
</style>

<style>
.timed-task-drawer .el-drawer__body {
  overscroll-behavior: contain;
}
</style>
