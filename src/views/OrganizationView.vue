<script setup lang="ts">
import { Search } from '@element-plus/icons-vue'

const rows = [
  { name: '某某康养服务中心', code: 'ORG-001', area: '市辖区', contact: '李主任', phone: '0571-****0001' },
  { name: '某某社区护理站', code: 'ORG-014', area: '某某区', contact: '王站长', phone: '0571-****2200' },
]
</script>

<template>
  <el-card shadow="never" class="page-card">
    <template #header>
      <div class="card-header">
        <el-input
          clearable
          placeholder="机构名称 / 编码"
          :prefix-icon="Search"
          class="search-input"
        />
        <el-button type="primary">新增机构</el-button>
      </div>
    </template>
    <el-table :data="rows" stripe border style="width: 100%">
      <el-table-column prop="name" label="机构名称" min-width="160" />
      <el-table-column prop="code" label="机构编码" width="120" />
      <el-table-column prop="area" label="所属区域" width="120" />
      <el-table-column prop="contact" label="联系人" width="100" />
      <el-table-column prop="phone" label="联系电话" min-width="140" />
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
