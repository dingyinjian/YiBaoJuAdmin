import { createRouter, createWebHistory } from 'vue-router'
import AdminLayout from '../layouts/AdminLayout.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: AdminLayout,
      redirect: '/overview',
      children: [
        {
          path: 'overview',
          name: 'overview',
          component: () => import('../views/OverviewView.vue'),
          meta: { title: '概览' },
        },
        {
          path: 'devices',
          name: 'devices',
          component: () => import('../views/DeviceListView.vue'),
          meta: { title: '设备管理' },
        },
        {
          path: 'tasks',
          name: 'tasks',
          component: () => import('../views/TaskListView.vue'),
          meta: { title: '任务管理' },
        },
        {
          path: 'reports',
          name: 'reports',
          component: () => import('../views/ReportListView.vue'),
          meta: { title: '报告管理' },
        },
        {
          path: 'templates',
          name: 'templates',
          component: () => import('../views/TemplateListView.vue'),
          meta: { title: '模板管理' },
        },
        {
          path: 'organizations',
          name: 'organizations',
          component: () => import('../views/OrganizationView.vue'),
          meta: { title: '机构管理' },
        },
        {
          path: 'personnel',
          name: 'personnel',
          component: () => import('../views/PersonnelView.vue'),
          meta: { title: '人员管理' },
        },
        {
          path: 'system',
          redirect: '/system/roles',
        },
        {
          path: 'system/roles',
          name: 'system-roles',
          component: () => import('../views/system/RoleManageView.vue'),
          meta: { title: '角色管理' },
        },
        {
          path: 'system/menus',
          name: 'system-menus',
          component: () => import('../views/system/MenuManageView.vue'),
          meta: { title: '菜单管理' },
        },
        {
          path: 'system/users',
          name: 'system-users',
          component: () => import('../views/system/UserManageView.vue'),
          meta: { title: '用户管理' },
        },
        {
          path: 'system/logs',
          name: 'system-logs',
          component: () => import('../views/system/LogManageView.vue'),
          meta: { title: '日志管理' },
        },
      ],
    },
  ],
})

export default router
