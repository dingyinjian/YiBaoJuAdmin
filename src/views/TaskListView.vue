<script setup lang="ts">
import { Search } from '@element-plus/icons-vue'
import { ref } from 'vue'

const rows = [
  {
    id: 'TK-20260410-01',
    name: '上门基础护理',
    careItem: '生活照料',
    careDetail: '包含协助进食、清洁照护、翻身拍背与居家安全巡查。',
    staff: '张护士',
    time: '2026-04-11 09:00',
    client: '王某某',
    phone: '138****0001',
    address: '某某区某某路 88 号',
    status: '待开始',
  },
  {
    id: 'TK-20260409-08',
    name: '康复训练陪同',
    careItem: '康复护理',
    careDetail: '包含肢体被动训练、步态辅助与康复计划执行记录。',
    staff: '李护工',
    time: '2026-04-10 14:30',
    client: '赵某某',
    phone: '139****2200',
    address: '某某街道幸福里 3 幢',
    status: '进行中',
  },
  {
    id: 'TK-20260408-03',
    name: '月度服务评估',
    careItem: '评估类',
    careDetail: '包含生命体征采集、服务评估问卷与风险等级判定。',
    staff: '周评估员',
    time: '2026-04-09 10:00',
    client: '钱某某',
    phone: '136****7788',
    address: '某某镇卫生院旁',
    status: '服务评估',
  },
  {
    id: 'TK-20260401-12',
    name: '上门基础护理',
    careItem: '生活照料',
    careDetail: '包含洗漱协助、床单整理、饮食提醒与护理记录。',
    staff: '张护士',
    time: '2026-04-02 09:00',
    client: '孙某某',
    phone: '137****3344',
    address: '某某小区 12-402',
    status: '已完成',
  },
]

function taskStatusType(
  s: string,
): 'primary' | 'success' | 'warning' | 'info' | 'danger' {
  const map: Record<string, 'primary' | 'success' | 'warning' | 'info' | 'danger'> = {
    待开始: 'primary',
    进行中: 'warning',
    服务评估: 'info',
    已完成: 'success',
  }
  return map[s] ?? 'info'
}

const detailVisible = ref(false)
const currentItemName = ref('')
const currentItemDetail = ref('')

function openCareDetail(row: { careItem: string; careDetail: string }) {
  currentItemName.value = row.careItem
  currentItemDetail.value = row.careDetail
  detailVisible.value = true
}
</script>

<template>
  <el-card shadow="never" class="page-card">
    <template #header>
      <div class="card-header">
        <el-input
          clearable
          placeholder="任务编号 / 名称 / 服务对象"
          :prefix-icon="Search"
          class="search-input"
        />
        <el-button type="primary">新建任务</el-button>
      </div>
    </template>
    <el-table :data="rows" stripe border style="width: 100%">
      <el-table-column prop="id" label="任务编号" min-width="150" fixed />
      <el-table-column prop="name" label="任务名称" min-width="120" />
      <el-table-column label="护理项目" min-width="160">
        <template #default="{ row }">
          <el-button link type="primary" @click="openCareDetail(row)">
            {{ row.careItem }}
          </el-button>
        </template>
      </el-table-column>
      <el-table-column prop="staff" label="护理人员" width="100" />
      <el-table-column prop="time" label="预约时间" min-width="150" />
      <el-table-column prop="client" label="服务对象" width="100" />
      <el-table-column prop="phone" label="联系电话" min-width="120" />
      <el-table-column prop="address" label="服务地址" min-width="160" show-overflow-tooltip />
      <el-table-column label="任务状态" width="110">
        <template #default="{ row }">
          <el-tag :type="taskStatusType(row.status)" effect="light">{{ row.status }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="88" fixed="right" align="center">
        <template #default>
          <el-button link type="primary">详情</el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-divider content-position="left">
      <el-text type="info" size="small">状态：待开始、进行中、服务评估、已完成（与脑图一致）</el-text>
    </el-divider>
  </el-card>

  <el-dialog v-model="detailVisible" :title="`${currentItemName} - 护理详情`" width="520px">
    <el-descriptions :column="1" border>
      <el-descriptions-item label="项目名称">{{ currentItemName }}</el-descriptions-item>
      <el-descriptions-item label="护理详情">{{ currentItemDetail }}</el-descriptions-item>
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
  max-width: 360px;
  flex: 1;
  min-width: 200px;
}
</style>
