<script setup lang="ts">
import { Search } from '@element-plus/icons-vue'
import { ref } from 'vue'
import { getTemplateByCode } from '../mock/reportTemplates'

const rows = [
  {
    reportId: 'RP-2026-040',
    taskId: 'TK-20260401-12',
    taskName: '上门基础护理',
    result: '合格',
    progress: '已完成',
    templateCode: 'TMPL-LTC-01',
    score: 96,
    missingParts: '无',
    violationParts: '无',
  },
  {
    reportId: 'RP-2026-039',
    taskId: 'TK-20260328-04',
    taskName: '康复训练陪同',
    result: '不合格',
    progress: '评估中',
    templateCode: 'TMPL-EV-02',
    score: 72,
    missingParts: '服务记录签字缺失、体征记录不完整',
    violationParts: '评估流程未按时提交',
  },
  {
    reportId: 'RP-2026-038',
    taskId: 'TK-20260325-11',
    taskName: '月度服务评估',
    result: '—',
    progress: '待开始',
    templateCode: 'TMPL-EV-02',
    score: 0,
    missingParts: '尚未评估',
    violationParts: '尚未评估',
  },
]

type ReportRow = (typeof rows)[number]

function resultType(
  r: string,
): 'success' | 'danger' | 'info' {
  if (r === '合格') return 'success'
  if (r === '不合格') return 'danger'
  return 'info'
}

function progressType(
  p: string,
): 'primary' | 'warning' | 'success' | 'info' {
  if (p === '待开始') return 'primary'
  if (p === '评估中') return 'warning'
  if (p === '已完成') return 'success'
  return 'info'
}

const detailVisible = ref(false)
const currentReport = ref<ReportRow | null>(null)
const currentTemplate = ref<ReturnType<typeof getTemplateByCode>>(null)

function canViewDetail(row: ReportRow) {
  return row.progress === '已完成'
}

function openDetail(row: ReportRow) {
  if (!canViewDetail(row)) return
  currentReport.value = row
  currentTemplate.value = getTemplateByCode(row.templateCode)
  detailVisible.value = true
}
</script>

<template>
  <el-card shadow="never" class="page-card">
    <template #header>
      <div class="card-header">
        <el-input
          clearable
          placeholder="报告编号 / 任务编号"
          :prefix-icon="Search"
          class="search-input"
        />
        <el-button>导出</el-button>
      </div>
    </template>
    <el-table :data="rows" stripe border style="width: 100%">
      <el-table-column prop="reportId" label="报告编号" min-width="130" />
      <el-table-column prop="taskId" label="任务编号" min-width="150" />
      <el-table-column prop="taskName" label="任务名称" min-width="120" />
      <el-table-column label="报告模板" min-width="130">
        <template #default="{ row }">
          <el-tag effect="plain">{{ row.templateCode }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="评估结果" width="110">
        <template #default="{ row }">
          <el-tag :type="resultType(row.result)" effect="light">{{ row.result }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="评估进度" width="110">
        <template #default="{ row }">
          <el-tag :type="progressType(row.progress)" effect="light">{{ row.progress }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="110" fixed="right" align="center">
        <template #default="{ row }">
          <el-button
            link
            type="primary"
            :disabled="!canViewDetail(row)"
            @click="openDetail(row)"
          >
            报告详情
          </el-button>
        </template>
      </el-table-column>
    </el-table>
  </el-card>

  <el-dialog
    v-model="detailVisible"
    title="报告详情"
    width="560px"
  >
    <el-descriptions v-if="currentReport" :column="1" border>
      <el-descriptions-item label="报告编号">{{ currentReport.reportId }}</el-descriptions-item>
      <el-descriptions-item label="使用模板">
        {{ currentTemplate?.name ?? currentReport.templateCode }}
      </el-descriptions-item>
      <el-descriptions-item label="模板编号">
        {{ currentTemplate?.code ?? currentReport.templateCode }}
      </el-descriptions-item>
      <el-descriptions-item label="模板内容">
        {{ currentTemplate?.sections.join(' / ') ?? '-' }}
      </el-descriptions-item>
      <el-descriptions-item label="评分">{{ currentReport.score }}</el-descriptions-item>
      <el-descriptions-item label="缺失部分">{{ currentReport.missingParts }}</el-descriptions-item>
      <el-descriptions-item label="违规部分">{{ currentReport.violationParts }}</el-descriptions-item>
    </el-descriptions>
    <template #footer>
      <el-button type="primary" @click="detailVisible = false">确定</el-button>
    </template>
  </el-dialog>
</template>

<style scoped>
.page-card {
  border-radius: 8px;
}

.card-header {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
  justify-content: space-between;
}

.search-input {
  max-width: 320px;
  flex: 1;
  min-width: 200px;
}
</style>
