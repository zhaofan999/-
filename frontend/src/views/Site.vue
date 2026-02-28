<template>
  <div class="site-management">
    <!-- 工具栏 -->
    <div style="margin-bottom: 16px; display: flex; justify-content: space-between; align-items: center;">
      <h1>站点管理</h1>
      <a-button type="primary" @click="openAddModal">
        <template #icon>
          <plus-outlined />
        </template>
        新增站点
      </a-button>
    </div>

    <!-- 站点列表 -->
    <a-table
      :columns="columns"
      :data-source="siteList"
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
          <a-button type="link" danger @click="deleteSite(record.id)">删除</a-button>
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
          label="站点名称"
          name="name"
          :rules="[{ required: true, message: '请输入站点名称' }]"
        >
          <a-input v-model:value="formState.name" placeholder="请输入站点名称" />
        </a-form-item>
        <a-form-item
          label="站点域名"
          name="domain"
          :rules="[{ required: true, message: '请输入站点域名' }]"
        >
          <a-input v-model:value="formState.domain" placeholder="请输入站点域名" />
        </a-form-item>
        <a-form-item
          label="站点描述"
          name="description"
        >
          <a-textarea v-model:value="formState.description" placeholder="请输入站点描述" rows="4" />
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

// 站点列表
const siteList = ref([])
const total = ref(0)
const page = ref(1)
const pageSize = ref(10)
const loading = ref(false)

// 模态框
const modalVisible = ref(false)
const modalTitle = ref('新增站点')
const formState = ref({
  name: '',
  domain: '',
  description: '',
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
    title: '站点名称',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: '站点域名',
    dataIndex: 'domain',
    key: 'domain',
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

// 获取站点列表
const getSites = async () => {
  try {
    loading.value = true
    const token = localStorage.getItem('token')
    // 模拟数据，实际项目中应该从后端获取
    const mockSites = [
      { id: 1, name: '泽元新闻 (ZCMS3.x 演示站)', domain: 'demo.zving.com', status: 'active', createdAt: '2026-02-27 00:00:00' },
      { id: 2, name: '测试站点', domain: 'test.example.com', status: 'active', createdAt: '2026-02-27 00:00:00' },
    ]
    siteList.value = mockSites
    total.value = mockSites.length
  } catch (error) {
    console.error('获取站点列表失败:', error)
  } finally {
    loading.value = false
  }
}

// 页面切换
const handlePageChange = (current) => {
  page.value = current
  getSites()
}

// 打开新增模态框
const openAddModal = () => {
  modalTitle.value = '新增站点'
  formState.value = {
    name: '',
    domain: '',
    description: '',
    status: 'active',
    id: null,
  }
  modalVisible.value = true
}

// 打开编辑模态框
const openEditModal = (record) => {
  modalTitle.value = '编辑站点'
  formState.value = {
    id: record.id,
    name: record.name,
    domain: record.domain,
    description: record.description,
    status: record.status,
  }
  modalVisible.value = true
}

// 保存站点
const handleModalOk = async () => {
  try {
    // 模拟保存，实际项目中应该调用后端API
    modalVisible.value = false
    getSites()
  } catch (error) {
    console.error('保存站点失败:', error)
  }
}

// 取消保存
const handleModalCancel = () => {
  modalVisible.value = false
}

// 删除站点
const deleteSite = async (id) => {
  try {
    // 模拟删除，实际项目中应该调用后端API
    getSites()
  } catch (error) {
    console.error('删除站点失败:', error)
  }
}

// 更改站点状态
const changeStatus = async (id, status) => {
  try {
    // 模拟更改状态，实际项目中应该调用后端API
    getSites()
  } catch (error) {
    console.error('更改站点状态失败:', error)
  }
}

// 初始化
onMounted(() => {
  getSites()
})
</script>