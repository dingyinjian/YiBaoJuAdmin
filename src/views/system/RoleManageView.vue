<script setup lang="ts">
const rows = [
  { code: 'admin', name: '超级管理员', remark: '全部权限', status: '启用' },
  { code: 'operator', name: '运营人员', remark: '业务配置与查询', status: '启用' },
]
</script>

<template>
  <el-card shadow="never" class="page-card">
    <template #header>
      <div class="card-head">
        <span>角色列表</span>
        <el-button type="primary">新增角色</el-button>
      </div>
    </template>
    <el-table :data="rows" stripe border>
      <el-table-column prop="code" label="角色编码" width="140" />
      <el-table-column prop="name" label="角色名称" min-width="120" />
      <el-table-column prop="remark" label="说明" min-width="180" />
      <el-table-column prop="status" label="状态" width="100" />
      <el-table-column label="操作" width="160" fixed="right" align="center">
        <template #default>
          <el-button link type="primary">编辑</el-button>
          <el-button link type="primary">权限</el-button>
        </template>
      </el-table-column>
    </el-table>
  </el-card>
</template>

<style scoped>
.page-card {
  border-radius: 8px;
}

.card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
</style>
