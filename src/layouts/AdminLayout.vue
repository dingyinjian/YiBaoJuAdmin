<script setup lang="ts">
import type { MenuInstance } from 'element-plus'
import { computed, nextTick, ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const menuRef = ref<MenuInstance>()

const pageTitle = computed(() => (route.meta.title as string) ?? '长护险后台管理')
const activeMenu = computed(() => route.path)

/** 不用 :key 重挂菜单（会整表重建导致跳动）；改为按路由展开/收起二级菜单 */
watch(
  () => route.path,
  (path) => {
    nextTick(() => {
      const menu = menuRef.value
      if (!menu) return
      if (path.startsWith('/system')) {
        menu.open('/system')
      } else {
        menu.close('/system')
      }
    })
  },
  { immediate: true, flush: 'post' },
)
</script>

<template>
  <el-container class="layout-root">
    <el-aside width="220px" class="layout-aside">
      <div class="brand">
        <el-avatar :size="40" class="brand-avatar" shape="square">护</el-avatar>
        <div class="brand-text">
          <div class="brand-title">长护险</div>
          <div class="brand-sub">后台管理</div>
        </div>
      </div>
      
      <el-scrollbar class="aside-scroll">
        <el-menu
          ref="menuRef"
          :default-active="activeMenu"
          router
        >
          <el-menu-item index="/overview">
            <el-icon><Odometer /></el-icon>
            <span>概览</span>
          </el-menu-item>
          <el-menu-item index="/devices">
            <el-icon><Monitor /></el-icon>
            <span>设备管理</span>
          </el-menu-item>
          <el-menu-item index="/tasks">
            <el-icon><List /></el-icon>
            <span>任务管理</span>
          </el-menu-item>
          <el-menu-item index="/reports">
            <el-icon><Document /></el-icon>
            <span>报告管理</span>
          </el-menu-item>
          <el-menu-item index="/templates">
            <el-icon><Files /></el-icon>
            <span>模板管理</span>
          </el-menu-item>
          <el-menu-item index="/organizations">
            <el-icon><OfficeBuilding /></el-icon>
            <span>机构管理</span>
          </el-menu-item>
          <el-menu-item index="/personnel">
            <el-icon><User /></el-icon>
            <span>人员管理</span>
          </el-menu-item>
          <el-sub-menu index="/system">
            <template #title>
              <el-icon><Setting /></el-icon>
              <span>系统管理</span>
            </template>
            <el-menu-item index="/system/roles">角色管理</el-menu-item>
            <el-menu-item index="/system/menus">菜单管理</el-menu-item>
            <el-menu-item index="/system/users">用户管理</el-menu-item>
            <el-menu-item index="/system/logs">日志管理</el-menu-item>
          </el-sub-menu>
        </el-menu>
      </el-scrollbar>
    </el-aside>
    <el-container class="layout-main">
      <el-header class="layout-header" height="56px">
        <el-text tag="h1" class="header-title" truncated>{{ pageTitle }}</el-text>
        <div class="header-actions">
          <el-tag type="info" effect="light" round>管理员</el-tag>
          <el-dropdown trigger="click">
            <el-button circle plain>
              <el-icon><UserFilled /></el-icon>
            </el-button>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item disabled>个人中心</el-dropdown-item>
                <el-dropdown-item divided disabled>退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </el-header>
      <el-main class="layout-content">
        <RouterView />
      </el-main>
    </el-container>
  </el-container>
</template>

<style scoped>
.layout-root {
  height: 100vh;
  background: var(--el-bg-color-page);
}

.layout-aside {
  display: flex;
  flex-direction: column;
  background-color: #ffffff;
  border-right: 1px solid var(--el-border-color-lighter);
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  flex-shrink: 0;
}

.brand-avatar {
  background: linear-gradient(135deg, #1677ff, #4096ff);
  color: #fff;
  font-weight: 700;
  flex-shrink: 0;
}

.brand-title {
  font-weight: 700;
  font-size: 15px;
  color: #000000;
  line-height: 1.2;
}

.brand-sub {
  font-size: 12px;
  color: #000000;
  margin-top: 2px;
}

.aside-scroll {
  flex: 1;
  min-height: 0;
}

.layout-main {
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.layout-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  background: var(--el-bg-color);
  border-bottom: 1px solid var(--el-border-color-lighter);
}

.header-title {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  max-width: 60%;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.layout-content {
  padding: 20px;
  overflow: auto;
  background: var(--el-fill-color-lighter);
}
</style>
