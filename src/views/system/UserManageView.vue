<script setup lang="ts">
const rows = [
  { login: 'admin', name: '系统管理员', role: '超级管理员', org: '—', status: '正常' },
  { login: 'zhangsan', name: '张三', role: '运营人员', org: '某某康养服务中心', status: '正常' },
]
</script>

<template>
  <el-card shadow="never" class="page-card">
    <template #header>
      <el-input clearable placeholder="登录名 / 姓名" style="max-width: 240px; margin-right: 12px" />
      <el-button type="primary">新增用户</el-button>
    </template>
    <el-table :data="rows" stripe border>
      <el-table-column prop="login" label="登录名" width="120" />
      <el-table-column prop="name" label="姓名" width="120" />
      <el-table-column prop="role" label="角色" min-width="140" />
      <el-table-column prop="org" label="所属机构" min-width="160" />
      <el-table-column prop="status" label="状态" width="90" />
      <el-table-column label="操作" width="140" fixed="right" align="center">
        <template #default>
          <el-button link type="primary">编辑</el-button>
          <el-button link type="danger">停用</el-button>
        </template>
      </el-table-column>
    </el-table>
  </el-card>
</template>

<style scoped>
.page-card {
  border-radius: 8px;
}
</style>
