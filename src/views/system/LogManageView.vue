<script setup lang="ts">
const rows = [
  { time: '2026-04-10 10:22:01', user: 'admin', module: '角色管理', action: '修改角色权限', ip: '192.168.1.10' },
  { time: '2026-04-10 09:15:33', user: 'zhangsan', module: '任务管理', action: '导出列表', ip: '192.168.1.88' },
]
</script>

<template>
  <el-card shadow="never" class="page-card">
    <template #header>
      <el-date-picker type="daterange" range-separator="至" start-placeholder="开始" end-placeholder="结束" style="margin-right: 12px" />
      <el-input clearable placeholder="操作人 / 模块 / 内容" style="max-width: 260px; margin-right: 12px" />
      <el-button type="primary">查询</el-button>
      <el-button>导出</el-button>
    </template>
    <el-table :data="rows" stripe border>
      <el-table-column prop="time" label="时间" min-width="170" />
      <el-table-column prop="user" label="操作人" width="100" />
      <el-table-column prop="module" label="模块" width="120" />
      <el-table-column prop="action" label="操作内容" min-width="160" />
      <el-table-column prop="ip" label="IP" width="130" />
    </el-table>
  </el-card>
</template>

<style scoped>
.page-card {
  border-radius: 8px;
}
</style>
