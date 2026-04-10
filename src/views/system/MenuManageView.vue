<script setup lang="ts">
const tree = [
  {
    id: 1,
    label: '概览',
    path: '/overview',
    type: '菜单',
    sort: 1,
  },
  {
    id: 2,
    label: '系统管理',
    path: '/system',
    type: '目录',
    sort: 90,
    children: [
      { id: 21, label: '角色管理', path: '/system/roles', type: '菜单', sort: 1 },
      { id: 22, label: '菜单管理', path: '/system/menus', type: '菜单', sort: 2 },
    ],
  },
]
</script>

<template>
  <el-row :gutter="16">
    <el-col :xs="24" :md="10" :lg="8">
      <el-card shadow="never" class="page-card">
        <template #header>
          <div class="card-head">
            <span>菜单树</span>
            <el-button type="primary" size="small">新增</el-button>
          </div>
        </template>
        <el-tree :data="tree" node-key="id" default-expand-all :props="{ label: 'label', children: 'children' }" />
      </el-card>
    </el-col>
    <el-col :xs="24" :md="14" :lg="16">
      <el-card shadow="never" class="page-card">
        <template #header>
          <span>菜单详情</span>
        </template>
        <el-empty description="请在左侧选择节点进行编辑（演示）" />
      </el-card>
    </el-col>
  </el-row>
</template>

<style scoped>
.page-card {
  border-radius: 8px;
  margin-bottom: 16px;
}

.card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
</style>
