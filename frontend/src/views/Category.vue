<template>
  <div class="category-management">
    <!-- 工具栏 -->
    <div style="margin-bottom: 16px; display: flex; justify-content: space-between; align-items: center;">
      <h1>栏目管理</h1>
      <a-button type="primary" @click="openAddModal">
        <template #icon>
          <plus-outlined />
        </template>
        新增栏目
      </a-button>
    </div>

    <!-- 栏目树 -->
    <a-tree
      :tree-data="categoryTree"
      :default-expand-all="true"
      @select="handleCategorySelect"
      v-model:selectedKeys="selectedCategoryKeys"
    >
      <template #title="{ title, key }">
        <span style="display: flex; justify-content: space-between; align-items: center; width: 100%;">
          <span>{{ title }}</span>
          <span style="display: flex; gap: 8px;">
            <a-button type="link" size="small" @click.stop="openEditModal(key)">编辑</a-button>
            <a-button type="link" danger size="small" @click.stop="deleteCategory(key)">删除</a-button>
          </span>
        </span>
      </template>
    </a-tree>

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
          label="栏目名称"
          name="name"
          :rules="[{ required: true, message: '请输入栏目名称' }]"
        >
          <a-input v-model:value="formState.name" placeholder="请输入栏目名称" />
        </a-form-item>
        <a-form-item
          label="父栏目"
          name="parentId"
        >
          <a-select v-model:value="formState.parentId" placeholder="请选择父栏目">
            <a-select-option value="0">顶级栏目</a-select-option>
            <a-select-option v-for="item in categoryOptions" :key="item.value" :value="item.value">
              {{ item.label }}
            </a-select-option>
          </a-select>
        </a-form-item>
        <a-form-item
          label="栏目类型"
          name="type"
        >
          <a-select v-model:value="formState.type">
            <a-select-option value="category">分类</a-select-option>
            <a-select-option value="topic">专题</a-select-option>
          </a-select>
        </a-form-item>
        <a-form-item
          label="排序"
          name="sort"
        >
          <a-input-number v-model:value="formState.sort" :min="0" />
        </a-form-item>
      </a-form>
    </a-modal>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import axios from 'axios'
import { PlusOutlined } from '@ant-design/icons-vue'

// 栏目树
const categoryTree = ref([
  {
    title: '轮播图',
    key: 'carousel',
  },
  {
    title: '军事',
    key: 'military',
  },
  {
    title: '社会',
    key: 'society',
  },
  {
    title: '财经',
    key: 'finance',
  },
  {
    title: '娱乐',
    key: 'entertainment',
  },
  {
    title: '体育',
    key: 'sports',
  },
  {
    title: '时尚',
    key: 'fashion',
  },
  {
    title: '科技',
    key: 'technology',
  },
  {
    title: '游戏',
    key: 'games',
  },
  {
    title: '旅游',
    key: 'travel',
  },
  {
    title: '图片',
    key: 'pictures',
  },
  {
    title: '视频',
    key: 'videos',
  },
  {
    title: '专题',
    key: 'theme',
    children: [
      {
        title: '主席视察过的武器装备',
        key: 'weapons',
      },
      {
        title: '2019春晚',
        key: 'spring_festival',
      },
      {
        title: '建党95周年',
        key: 'party_anniversary',
      },
    ],
  },
])

const selectedCategoryKeys = ref([])

// 模态框
const modalVisible = ref(false)
const modalTitle = ref('新增栏目')
const formState = ref({
  name: '',
  parentId: '0',
  type: 'category',
  sort: 0,
  id: null,
})

// 栏目选项（用于父栏目选择）
const categoryOptions = computed(() => {
  const options = []
  const flattenTree = (tree, prefix = '') => {
    tree.forEach(item => {
      options.push({
        value: item.key,
        label: prefix + item.title,
      })
      if (item.children) {
        flattenTree(item.children, prefix + '  ')
      }
    })
  }
  flattenTree(categoryTree.value)
  return options
})

// 处理栏目选择
const handleCategorySelect = (selectedKeys) => {
  selectedCategoryKeys.value = selectedKeys
}

// 打开新增模态框
const openAddModal = () => {
  modalTitle.value = '新增栏目'
  formState.value = {
    name: '',
    parentId: '0',
    type: 'category',
    sort: 0,
    id: null,
  }
  modalVisible.value = true
}

// 打开编辑模态框
const openEditModal = (key) => {
  modalTitle.value = '编辑栏目'
  // 查找对应栏目的信息
  const findCategory = (tree, key) => {
    for (const item of tree) {
      if (item.key === key) {
        return item
      }
      if (item.children) {
        const found = findCategory(item.children, key)
        if (found) return found
      }
    }
    return null
  }
  const category = findCategory(categoryTree.value, key)
  if (category) {
    formState.value = {
      id: category.key,
      name: category.title,
      parentId: '0', // 简化处理，实际项目中需要计算父栏目ID
      type: 'category',
      sort: 0,
    }
    modalVisible.value = true
  }
}

// 保存栏目
const handleModalOk = async () => {
  try {
    // 模拟保存，实际项目中应该调用后端API
    modalVisible.value = false
    // 刷新栏目树
  } catch (error) {
    console.error('保存栏目失败:', error)
  }
}

// 取消保存
const handleModalCancel = () => {
  modalVisible.value = false
}

// 删除栏目
const deleteCategory = async (key) => {
  try {
    // 模拟删除，实际项目中应该调用后端API
    // 从树中移除对应栏目
  } catch (error) {
    console.error('删除栏目失败:', error)
  }
}

// 初始化
onMounted(() => {
  // 加载栏目树，实际项目中应该从后端获取
})
</script>