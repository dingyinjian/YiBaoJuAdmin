<script setup lang="ts">
import { Search } from '@element-plus/icons-vue'

const rows = [
  { id: 'DEV-2024-001', name: '生命体征监测仪', model: 'VT-800', spec: '台', status: '正常' },
  { id: 'DEV-2024-002', name: '移动护理终端', model: 'PDA-X2', spec: '套', status: '维修中' },
  { id: 'DEV-2023-118', name: '定位手环', model: 'LB-01', spec: '只', status: '正常' },
  { id: 'DEV-2023-105', name: '视频通话设备', model: 'VC-Pro', spec: '台', status: '停用' },
]

function deviceStatusType(
  s: string,
): 'success' | 'warning' | 'info' | 'danger' | 'primary' {
  if (s === '正常') return 'success'
  if (s === '维修中') return 'warning'
  return 'info'
}
</script>

<template>
  <el-card shadow="never" class="page-card">
    <template #header>
      <div class="card-header">
        <el-input
          clearable
          placeholder="搜索设备编号 / 名称"
          :prefix-icon="Search"
          class="search-input"
        />
        <el-button type="primary">新增设备</el-button>
      </div>
    </template>
    <el-table :data="rows" stripe border style="width: 100%">
      <el-table-column prop="id" label="设备编号" min-width="140" />
      <el-table-column prop="name" label="设备名称" min-width="140" />
      <el-table-column prop="model" label="型号" width="120" />
      <el-table-column prop="spec" label="规格" width="80" />
      <el-table-column label="设备状态" width="110">
        <template #default="{ row }">
          <el-tag :type="deviceStatusType(row.status)" effect="light">{{ row.status }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="100" fixed="right" align="center">
        <template #default>
          <el-button link type="primary">编辑</el-button>
        </template>
      </el-table-column>
    </el-table>
  </el-card>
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
