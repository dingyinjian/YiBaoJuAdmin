<script setup lang="ts">
import { Search } from '@element-plus/icons-vue'

const rows = [
  { name: '张护士', role: '护理人员', org: '某某康养服务中心', cert: '已认证', phone: '138****1001' },
  { name: '李护工', role: '护理人员', org: '某某社区护理站', cert: '已认证', phone: '139****2002' },
  { name: '王管理员', role: '机构管理员', org: '某某康养服务中心', cert: '—', phone: '136****3003' },
]
</script>

<template>
  <el-card shadow="never" class="page-card">
    <template #header>
      <div class="card-header">
        <el-input
          clearable
          placeholder="姓名 / 手机号"
          :prefix-icon="Search"
          class="search-input"
        />
        <el-button type="primary">新增人员</el-button>
      </div>
    </template>
    <el-table :data="rows" stripe border style="width: 100%">
      <el-table-column prop="name" label="姓名" width="100" />
      <el-table-column prop="role" label="角色" width="120" />
      <el-table-column prop="org" label="所属机构" min-width="180" />
      <el-table-column prop="cert" label="资质状态" width="100" />
      <el-table-column prop="phone" label="联系电话" min-width="130" />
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
