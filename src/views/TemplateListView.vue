<script setup lang="ts">
import { Search } from '@element-plus/icons-vue'
import { reportTemplates } from '../mock/reportTemplates'
</script>

<template>
  <el-card shadow="never" class="page-card">
    <template #header>
      <div class="card-header">
        <el-input
          clearable
          placeholder="模板编号 / 名称"
          :prefix-icon="Search"
          class="search-input"
        />
        <el-button type="primary">新建模板</el-button>
      </div>
    </template>
    <el-row :gutter="16">
      <el-col v-for="r in reportTemplates" :key="r.code" :xs="24" :sm="12" :md="8">
        <el-card shadow="hover" class="template-card">
          <el-descriptions :column="1" size="small" border>
            <el-descriptions-item label="模板编号">
              <el-text tag="span" class="mono">{{ r.code }}</el-text>
            </el-descriptions-item>
            <el-descriptions-item label="模板名称">{{ r.name }}</el-descriptions-item>
            <el-descriptions-item label="模板简介">{{ r.intro }}</el-descriptions-item>
            <el-descriptions-item label="模板内容">
              {{ r.sections.join(' / ') }}
            </el-descriptions-item>
          </el-descriptions>
          <el-divider class="thin-divider" />
          <el-space wrap>
            <el-button>模板预览</el-button>
            <el-button type="primary">模板编辑</el-button>
          </el-space>
        </el-card>
      </el-col>
    </el-row>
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

.template-card {
  margin-bottom: 16px;
  border-radius: 8px;
}

.thin-divider {
  margin: 12px 0;
}

.mono {
  font-family: ui-monospace, Consolas, monospace;
}
</style>
