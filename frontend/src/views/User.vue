<template>
  <div class="user-management">
    <!-- 工具栏 -->
    <div style="margin-bottom: 16px; display: flex; justify-content: space-between; align-items: center;">
      <h1>用户管理</h1>
      <a-button type="primary" @click="openAddModal">
        <template #icon>
          <plus-outlined />
        </template>
        新增用户
      </a-button>
    </div>

    <!-- 用户列表 -->
    <a-table
      :columns="columns"
      :data-source="userList"
      :pagination="{
        total: total,
        current: page,
        pageSize: pageSize,
        onChange: handlePageChange,
      }"
      row-key="id"
      :loading="loading"
    >
      <template #status="{ record }">
        <a-tag :color="record.status === 'active' ? 'green' : 'red'">
          {{ record.status === 'active' ? '活跃' : '禁用' }}
        </a-tag>
      </template>
      <template #action="{ record }">
        <div style="display: flex; gap: 8px;">
          <a-button type="link" @click="openEditModal(record)">编辑</a-button>
          <a-button type="link" @click="changeStatus(record.id, record.status)">
            {{ record.status === 'active' ? '禁用' : '启用' }}
          </a-button>
          <a-button type="link" danger @click="deleteUser(record.id)">删除</a-button>
        </div>
      </template>
    </a-table>

    <!-- 新增/编辑模态框 -->
    <a-modal
      v-model:visible="modalVisible"
      :title="modalTitle"
      width="600px"
      @ok="handleModalOk"
      @cancel="handleModalCancel"
    >
      <a-form
        :model="formState"
        layout="vertical"
      >
        <a-form-item
          label="用户名"
          name="username"
          :rules="[{ required: true, message: '请输入用户名' }]"
        >
          <a-input v-model:value="formState.username" placeholder="请输入用户名" />
        </a-form-item>
        <a-form-item
          label="密码"
          name="password"
          :rules="[formState.id ? {} : { required: true, message: '请输入密码' }]"
        >
          <a-input-password v-model:value="formState.password" placeholder="请输入密码" />
        </a-form-item>
        <a-form-item
          label="角色"
          name="role_id"
          :rules="[{ required: true, message: '请选择角色' }]"
        >
          <a-select v-model:value="formState.role_id" placeholder="请选择角色">
            <a-select-option value="1">管理员</a-select-option>
            <a-select-option value="2">编辑</a-select-option>
            <a-select-option value="3">普通用户</a-select-option>
          </a-select>
        </a-form-item>
        <a-form-item
          label="状态"
          name="status"
        >
          <a-select v-model:value="formState.status">
            <a-select-option value="active">活跃</a-select-option>
            <a-select-option value="inactive">禁用</a-select-option>
          </a-select>
        </a-form-item>
      </a-form>
    </a-modal>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import axios from 'axios'
import { PlusOutlined } from '@ant-design/icons-vue'

// 用户列表
const userList = ref([])
const total = ref(0)
const page = ref(1)
const pageSize = ref(10)
const loading = ref(false)

// 模态框
const modalVisible = ref(false)
const modalTitle = ref('新增用户')
const formState = ref({
  username: '',
  password: '',
  role_id: 3,
  status: 'active',
  id: null,
})

// 表格列
const columns = [
  {
    title: 'ID',
    dataIndex: 'id',
    key: 'id',
    width: 80,
  },
  {
    title: '用户名',
    dataIndex: 'username',
    key: 'username',
  },
  {
    title: '角色',
    dataIndex: 'role_id',
    key: 'role',
    customRender: (text) => {
      switch (text) {
        case 1:
          return '管理员'
        case 2:
          return '编辑'
        case 3:
          return '普通用户'
        default:
          return text
      }
    },
  },
  {
    title: '状态',
    dataIndex: 'status',
    key: 'status',
    slots: { customRender: 'status' },
  },
  {
    title: '创建时间',
    dataIndex: 'createdAt',
    key: 'createdAt',
  },
  {
    title: '操作',
    key: 'action',
    slots: { customRender: 'action' },
  },
]

// 获取用户列表
const getUsers = async () => {
  try {
    loading.value = true
    const token = localStorage.getItem('token')
    // 模拟数据，实际项目中应该从后端获取
    const mockUsers = [
      { id: 1, username: 'admin', role_id: 1, status: 'active', createdAt: '2026-02-27 00:00:00' },
      { id: 2, username: 'editor', role_id: 2, status: 'active', createdAt: '2026-02-27 00:00:00' },
      { id: 3, username: 'user1', role_id: 3, status: 'active', createdAt: '2026-02-27 00:00:00' },
    ]
    userList.value = mockUsers
    total.value = mockUsers.length
  } catch (error) {
    console.error('获取用户列表失败:', error)
  } finally {
    loading.value = false
  }
}

// 页面切换
const handlePageChange = (current) => {
  page.value = current
  getUsers()
}

// 打开新增模态框
const openAddModal = () => {
  modalTitle.value = '新增用户'
  formState.value = {
    username: '',
    password: '',
    role_id: 3,
    status: 'active',
    id: null,
  }
  modalVisible.value = true
}

// 打开编辑模态框
const openEditModal = (record) => {
  modalTitle.value = '编辑用户'
  formState.value = {
    id: record.id,
    username: record.username,
    password: '',
    role_id: record.role_id,
    status: record.status,
  }
  modalVisible.value = true
}

// 保存用户
const handleModalOk = async () => {
  try {
    // 模拟保存，实际项目中应该调用后端API
    modalVisible.value = false
    getUsers()
  } catch (error) {
    console.error('保存用户失败:', error)
  }
}

// 取消保存
const handleModalCancel = () => {
  modalVisible.value = false
}

// 删除用户
const deleteUser = async (id) => {
  try {
    // 模拟删除，实际项目中应该调用后端API
    getUsers()
  } catch (error) {
    console.error('删除用户失败:', error)
  }
}

// 更改用户状态
const changeStatus = async (id, status) => {
  try {
    // 模拟更改状态，实际项目中应该调用后端API
    getUsers()
  } catch (error) {
    console.error('更改用户状态失败:', error)
  }
}

// 初始化
onMounted(() => {
  getUsers()
})
</script>