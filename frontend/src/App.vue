<template>
  <a-layout id="components-layout-demo-custom-trigger">
    <a-layout-sider v-model:collapsed="collapsed" :trigger="null" collapsible>
      <div class="logo">
  <img src="https://www.wdit.com.cn/assets/img/logo_big_whilt.png" style="width: 100%; height: 100%; object-fit: contain;" />
</div>
      <a-menu
        theme="dark"
        mode="inline"
        :default-selected-keys="['1']"
        :items="menuItems"
        @click="handleMenuClick"
      />
    </a-layout-sider>
    <a-layout>
      <a-layout-header style="display: flex; align-items: center; justify-content: space-between;">
        <a-button
          type="text"
          icon="menu"
          @click="() => (collapsed = !collapsed)"
          style="font-size: 16px; width: 64px; height: 64px;"
        />
        <div style="display: flex; align-items: center; gap: 16px;">
          <a-text>欢迎，{{ username }}</a-text>
          <a-button type="primary" @click="logout">退出</a-button>
        </div>
      </a-layout-header>
      <a-layout-content
        :style="{
          margin: '24px 16px',
          padding: '24px',
          background: '#fff',
          minHeight: 'calc(100vh - 144px)',
        }"
      >
        <router-view />
      </a-layout-content>
    </a-layout>
  </a-layout>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import type { MenuProps } from 'ant-design-vue'

const collapsed = ref(false)
const router = useRouter()
const username = ref('管理员')

const menuItems: MenuProps['items'] = [
  {
    key: '1',
    icon: 'dashboard',
    label: '首页',
    path: '/',
  },
  {
    key: '2',
    icon: 'file-text',
    label: '内容管理',
    path: '/content',
  },
  {
    key: '3',
    icon: 'folder',
    label: '栏目管理',
    path: '/category',
  },
  {
    key: '4',
    icon: 'global',
    label: '站点管理',
    path: '/site',
  },
  {
    key: '5',
    icon: 'user',
    label: '用户管理',
    path: '/user',
  },
  {
    key: '6',
    icon: 'setting',
    label: '系统设置',
    path: '/setting',
  },
]

const logout = () => {
  // 清除token
  localStorage.removeItem('token')
  // 跳转到登录页
  router.push('/login')
}

const handleMenuClick = (e) => {
  // 处理菜单点击事件，实现路由跳转
  if (e.key) {
    const menuItem = menuItems.find(item => item.key === e.key)
    if (menuItem && menuItem.path) {
      router.push(menuItem.path)
    }
  }
}

onMounted(() => {
  // 检查是否有token
  const token = localStorage.getItem('token')
  if (!token) {
    router.push('/login')
  }
})
</script>

<style scoped>
.logo {
  height: 32px;
  margin: 16px;
  background: rgba(255, 255, 255, 0.3);
}
</style>

<style>
html, body, #app {
  height: 100%;
  margin: 0;
  padding: 0;
}

#components-layout-demo-custom-trigger {
  height: 100%;
}
</style>