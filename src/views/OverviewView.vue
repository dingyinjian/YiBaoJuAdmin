<script setup lang="ts">
/** 脑图「概览」统计卡片 */
const stats = [
  { key: 'devices', label: '设备统计', value: 128, hint: '在线 118' },
  { key: 'tasks', label: '任务统计', value: 2046, hint: '本月 312' },
  { key: 'people', label: '人员统计', value: 89, hint: '在岗 76' },
  { key: 'reports', label: '报告统计', value: 564, hint: '待审 12' },
  { key: 'orgs', label: '服务机构统计', value: 24, hint: '合作中 22' },
  { key: 'careStaff', label: '服务人员统计', value: 156, hint: '持证 148' },
  { key: 'clients', label: '服务对象统计', value: 1203, hint: '在服 980' },
]
</script>

<template>
  <div>
    <el-alert
      title="数据为演示占位，接入接口后可替换为实时统计。"
      type="info"
      show-icon
      :closable="false"
      class="mb"
    />
    <el-row :gutter="16">
      <el-col
        v-for="s in stats"
        :key="s.key"
        :xs="24"
        :sm="12"
        :md="8"
        :lg="6"
        class="mb"
      >
        <el-card shadow="hover" class="stat-card">
          <el-statistic :title="s.label" :value="s.value" :group-separator="','" />
          <el-text type="info" size="small" class="stat-hint">{{ s.hint }}</el-text>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<style scoped>
.mb {
  margin-bottom: 16px;
}

.stat-card :deep(.el-card__body) {
  padding: 20px;
}

.stat-hint {
  display: block;
  margin-top: 8px;
}
</style>
