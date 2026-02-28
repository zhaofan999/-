<template>
  <div class="content-management" style="display: flex;">
    <!-- 左侧栏目树 -->
    <div class="sidebar" style="width: 250px; border-right: 1px solid #e8e8e8; padding: 16px; overflow-y: auto;">
      <!-- 站点选择 -->
      <div style="margin-bottom: 16px;">
        <label style="font-weight: 500; margin-right: 8px;">选择站点：</label>
        <a-select v-model:value="currentSite" style="width: 180px;">
          <a-select-option value="1">泽元新闻 (ZCMS3.x 演示站)</a-select-option>
          <a-select-option value="2">测试站点</a-select-option>
        </a-select>
      </div>
      
      <!-- 栏目树 -->
      <a-tree
        :tree-data="categoryTree"
        :default-expand-all="false"
        :default-expanded-keys="['theme']"
        @select="handleCategorySelect"
        v-model:selectedKeys="selectedCategoryKeys"
      />
    </div>

    <!-- 右侧内容管理 -->
    <div class="main-content" style="flex: 1; padding: 16px; overflow-y: auto;">
      <!-- 顶部操作栏 -->
      <div class="toolbar" style="margin-bottom: 16px; display: flex; flex-wrap: wrap; gap: 8px; align-items: center;">
        <div style="display: flex; gap: 8px;">
          <a-button type="primary" @click="openAddModal">
            <template #icon>
              <plus-outlined />
            </template>
            新建
          </a-button>
          <a-button @click="wechatRepost">
            微信转载
          </a-button>
          <a-button @click="officeImport">
            Office导入
          </a-button>
          <a-button @click="migrateContent">
            迁移
          </a-button>
          <a-button @click="refreshList">
            <template #icon>
              <sync-outlined />
            </template>
            刷新
          </a-button>
        </div>
        
        <div style="display: flex; gap: 8px; align-items: center; margin-left: auto;">
          <a-checkbox v-model:checked="selectAll">全选</a-checkbox>
          <a-button @click="toggleMultiSelect">开启多选</a-button>
        </div>
      </div>

      <!-- 搜索与视图切换 -->
      <div style="margin-bottom: 16px; display: flex; flex-wrap: wrap; gap: 8px; align-items: center;">
        <div style="display: flex; gap: 8px; align-items: center;">
          <a-select v-model:value="contentType" style="width: 120px;">
            <a-select-option value="">所有</a-select-option>
            <a-select-option value="article">文章</a-select-option>
            <a-select-option value="news">新闻</a-select-option>
            <a-select-option value="page">页面</a-select-option>
          </a-select>
          <a-input
            v-model:value="searchText"
            placeholder="请输入标题"
            style="width: 300px;"
            allow-clear
            @pressEnter="searchContent"
          >
            <template #append>
              <a-button @click="searchContent">
                <template #icon>
                  <search-outlined />
                </template>
                搜索
              </a-button>
            </template>
          </a-input>
          <a-button @click="openAdvancedSearch">高级搜索</a-button>
        </div>
        
        <div style="display: flex; gap: 8px; align-items: center; margin-left: auto;">
          <a-button-group>
            <a-button :type="viewMode === 'list' ? 'primary' : 'default'" @click="viewMode = 'list'">
              <template #icon>
                <unordered-list-outlined />
              </template>
              列表
            </a-button>
            <a-button :type="viewMode === 'icon' ? 'primary' : 'default'" @click="viewMode = 'icon'">
              <template #icon>
                <appstore-outlined />
              </template>
              图标
            </a-button>
            <a-button :type="viewMode === 'thumbnail' ? 'primary' : 'default'" @click="viewMode = 'thumbnail'">
              <template #icon>
                <picture-outlined />
              </template>
              缩略图
            </a-button>
          </a-button-group>
          <a-select v-model:value="sortBy" style="width: 120px;">
            <a-select-option value="default">默认排序</a-select-option>
            <a-select-option value="published_at">发布时间</a-select-option>
            <a-select-option value="views">点击量</a-select-option>
          </a-select>
        </div>
      </div>

      <!-- 内容列表 - 列表视图 -->
      <div v-if="viewMode === 'list'">
        <a-table
          :columns="columns"
          :data-source="contentList"
          :pagination="{
            total: total,
            current: page,
            pageSize: pageSize,
            onChange: handlePageChange,
          }"
          row-key="id"
          :loading="loading"
          :row-selection="{ selectedRowKeys: selectedRows, onChange: handleRowSelect }"
        >
          <template #thumbnail="{ record }">
            <img 
              :src="record.thumbnail || 'https://via.placeholder.com/80x60'" 
              style="width: 80px; height: 60px; object-fit: cover;"
            />
          </template>
          <template #status="{ record }">
            <a-tag :color="getStatusColor(record.status)">
              {{ getStatusText(record.status) }}
            </a-tag>
          </template>
          <template #action="{ record }">
            <div style="display: flex; gap: 8px;">
              <a-button type="link" @click="moveUp(record.id)">上移</a-button>
              <a-button type="link" @click="moveDown(record.id)">下移</a-button>
              <a-button type="link" @click="republishContent(record.id)">重新发布</a-button>
              <a-button type="link" @click="openEditModal(record)">编辑</a-button>
              <a-button type="link" @click="previewContent(record)">浏览</a-button>
              <a-button type="link" danger @click="deleteContent(record.id)">删除</a-button>
              <a-dropdown>
                <a-button type="link">
                  更多 <down-outlined />
                </a-button>
                <template #overlay>
                  <a-menu>
                    <a-menu-item @click="setTop(record.id)">置顶</a-menu-item>
                    <a-menu-item @click="setRecommend(record.id)">推荐</a-menu-item>
                    <a-menu-item @click="copyContent(record.id)">复制</a-menu-item>
                  </a-menu>
                </template>
              </a-dropdown>
            </div>
          </template>
        </a-table>
      </div>

      <!-- 内容列表 - 图标视图 -->
      <div v-else-if="viewMode === 'icon'" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 16px;">
        <div v-for="item in contentList" :key="item.id" style="border: 1px solid #e8e8e8; border-radius: 4px; padding: 16px; text-align: center;">
          <img 
            :src="item.thumbnail || 'https://via.placeholder.com/180x120'" 
            style="width: 180px; height: 120px; object-fit: cover; margin-bottom: 12px;"
          />
          <div style="font-weight: 500; margin-bottom: 8px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
            {{ item.title }}
          </div>
          <div style="font-size: 12px; color: #999; margin-bottom: 8px;">
            {{ formatDate(item.createdAt) }}
          </div>
          <a-tag :color="getStatusColor(item.status)" style="margin-bottom: 12px;">
            {{ getStatusText(item.status) }}
          </a-tag>
          <div style="display: flex; justify-content: center; gap: 8px;">
            <a-button type="link" size="small" @click="openEditModal(item)">编辑</a-button>
            <a-button type="link" size="small" @click="previewContent(item)">浏览</a-button>
          </div>
        </div>
      </div>

      <!-- 内容列表 - 缩略图视图 -->
      <div v-else-if="viewMode === 'thumbnail'" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 16px;">
        <div v-for="item in contentList" :key="item.id" style="border: 1px solid #e8e8e8; border-radius: 4px; overflow: hidden;">
          <img 
            :src="item.thumbnail || 'https://via.placeholder.com/300x180'" 
            style="width: 100%; height: 180px; object-fit: cover;"
          />
          <div style="padding: 12px;">
            <div style="font-weight: 500; margin-bottom: 8px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
              {{ item.title }}
            </div>
            <div style="font-size: 12px; color: #666; margin-bottom: 8px; height: 40px; overflow: hidden; text-overflow: ellipsis; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;">
              {{ item.summary || '暂无摘要' }}
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center; font-size: 12px; color: #999;">
              <span>{{ formatDate(item.createdAt) }}</span>
              <a-tag :color="getStatusColor(item.status)">
                {{ getStatusText(item.status) }}
              </a-tag>
            </div>
          </div>
        </div>
      </div>

      <!-- 新增/编辑模态框 -->
      <a-modal
        v-model:visible="modalVisible"
        :title="modalTitle"
        width="800px"
        @ok="handleModalOk"
        @cancel="handleModalCancel"
      >
        <a-form
          :model="formState"
          layout="vertical"
        >
          <a-form-item
            label="标题"
            name="title"
            :rules="[{ required: true, message: '请输入标题' }]"
          >
            <a-input v-model:value="formState.title" placeholder="请输入标题" />
          </a-form-item>
          <a-form-item
            label="内容"
            name="content"
            :rules="[{ required: true, message: '请输入内容' }]"
          >
            <a-textarea v-model:value="formState.content" placeholder="请输入内容" rows="10" />
          </a-form-item>
          <a-row :gutter="[16, 16]">
          <a-col :span="12">
            <a-form-item
              label="类型"
              name="type"
              :rules="[{ required: true, message: '请选择类型' }]"
            >
              <a-select v-model:value="formState.type" placeholder="请选择类型">
                <a-select-option value="article">文章</a-select-option>
                <a-select-option value="page">页面</a-select-option>
                <a-select-option value="news">新闻</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              label="栏目"
              name="category_id"
              :rules="[{ required: true, message: '请选择栏目' }]"
            >
              <a-select v-model:value="formState.category_id" placeholder="请选择栏目">
                <a-select-option v-for="item in categoryOptions" :key="item.value" :value="item.value">
                  {{ item.label }}
                </a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
        </a-row>
          <a-form-item
            label="状态"
            name="status"
          >
            <a-select v-model:value="formState.status">
              <a-select-option value="draft">草稿</a-select-option>
              <a-select-option value="published">已发布</a-select-option>
              <a-select-option value="pending">待审核</a-select-option>
            </a-select>
          </a-form-item>
        </a-form>
      </a-modal>

      <!-- 高级搜索模态框 -->
      <a-modal
        v-model:visible="advancedSearchVisible"
        title="高级搜索"
        width="600px"
        @ok="handleAdvancedSearch"
        @cancel="advancedSearchVisible = false"
      >
        <a-form
          :model="advancedSearchForm"
          layout="vertical"
        >
          <a-form-item
            label="内容类型"
          >
            <a-select v-model:value="advancedSearchForm.type" placeholder="请选择类型">
              <a-select-option value="">所有类型</a-select-option>
              <a-select-option value="article">文章</a-select-option>
              <a-select-option value="page">页面</a-select-option>
              <a-select-option value="news">新闻</a-select-option>
            </a-select>
          </a-form-item>
          <a-form-item
            label="发布时间范围"
          >
            <a-date-picker
              v-model:value="advancedSearchForm.publishTime"
              range-picker
              style="width: 100%;"
            />
          </a-form-item>
          <a-form-item
            label="作者"
          >
            <a-input v-model:value="advancedSearchForm.author" placeholder="请输入作者" />
          </a-form-item>
          <a-form-item
            label="状态"
          >
            <a-select v-model:value="advancedSearchForm.status" placeholder="请选择状态">
              <a-select-option value="">所有状态</a-select-option>
              <a-select-option value="draft">草稿</a-select-option>
              <a-select-option value="published">已发布</a-select-option>
              <a-select-option value="pending">待审核</a-select-option>
            </a-select>
          </a-form-item>
        </a-form>
      </a-modal>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'
import {
  PlusOutlined,
  SyncOutlined,
  SearchOutlined,
  UnorderedListOutlined,
  AppstoreOutlined,
  PictureOutlined,
  DownOutlined
} from '@ant-design/icons-vue'

// 站点与栏目
const currentSite = ref('1')
const categoryTree = ref([
  {
    title: '轮播图',
    key: '1',
  },
  {
    title: '军事',
    key: '2',
  },
  {
    title: '社会',
    key: '3',
  },
  {
    title: '财经',
    key: '4',
  },
  {
    title: '娱乐',
    key: '5',
  },
  {
    title: '体育',
    key: '6',
  },
  {
    title: '时尚',
    key: '7',
  },
  {
    title: '科技',
    key: '8',
  },
  {
    title: '游戏',
    key: '9',
  },
  {
    title: '旅游',
    key: '10',
  },
  {
    title: '图片',
    key: '11',
  },
  {
    title: '视频',
    key: '12',
  },
  {
    title: '专题',
    key: '13',
    children: [
      {
        title: '主席视察过的武器装备',
        key: '14',
      },
      {
        title: '2019春晚',
        key: '15',
      },
      {
        title: '建党95周年',
        key: '16',
      },
    ],
  },
])
const selectedCategoryKeys = ref(['3'])
const currentCategoryId = ref('3')

// 栏目选项（用于栏目选择）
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

// 内容列表
const contentList = ref([])
const total = ref(0)
const page = ref(1)
const pageSize = ref(10)
const loading = ref(false)

// 搜索与筛选
const searchText = ref('')
const contentType = ref('')
const sortBy = ref('default')
const advancedSearchVisible = ref(false)
const advancedSearchForm = ref({
  type: '',
  publishTime: null,
  author: '',
  status: '',
})

// 视图模式
const viewMode = ref('list')

// 路由
const router = useRouter()

// 多选
const selectAll = ref(false)
const selectedRows = ref([])
const multiSelectEnabled = ref(false)

// 模态框
const modalVisible = ref(false)
const modalTitle = ref('新增内容')
const formState = ref({
  title: '',
  content: '',
  type: 'article',
  status: 'draft',
  category_id: 1,
  id: null,
})

// 表格列
const columns = [
  {
    title: '缩略图',
    dataIndex: 'thumbnail',
    key: 'thumbnail',
    width: 100,
    slots: { customRender: 'thumbnail' },
  },
  {
    title: '标题',
    dataIndex: 'title',
    key: 'title',
    ellipsis: true,
  },
  {
    title: '类型',
    dataIndex: 'type',
    key: 'type',
    width: 100,
  },
  {
    title: '状态',
    dataIndex: 'status',
    key: 'status',
    width: 100,
    slots: { customRender: 'status' },
  },
  {
    title: '发布时间',
    dataIndex: 'published_at',
    key: 'published_at',
    width: 180,
    customRender: (text) => {
      return text ? formatDate(text) : '-'
    },
  },
  {
    title: '添加时间',
    dataIndex: 'createdAt',
    key: 'createdAt',
    width: 180,
    customRender: (text) => {
      return formatDate(text)
    },
  },
  {
    title: '点击量',
    dataIndex: 'views',
    key: 'views',
    width: 80,
  },
  {
    title: '作者',
    dataIndex: 'author',
    key: 'author',
    width: 100,
  },
  {
    title: '操作',
    key: 'action',
    width: 300,
    slots: { customRender: 'action' },
  },
]

// 格式化日期
const formatDate = (date) => {
  if (!date) return ''
  const d = new Date(date)
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  const hours = String(d.getHours()).padStart(2, '0')
  const minutes = String(d.getMinutes()).padStart(2, '0')
  return `${year}-${month}-${day} ${hours}:${minutes}`
}

// 获取状态颜色
const getStatusColor = (status) => {
  switch (status) {
    case 'published':
      return 'green'
    case 'draft':
      return 'gray'
    case 'pending':
      return 'orange'
    default:
      return 'default'
  }
}

// 获取状态文本
const getStatusText = (status) => {
  switch (status) {
    case 'published':
      return '已发布'
    case 'draft':
      return '草稿'
    case 'pending':
      return '待审核'
    default:
      return status
  }
}

// 获取内容列表
const getContents = async () => {
  try {
    loading.value = true
    const token = localStorage.getItem('token')
    const response = await axios.get('http://localhost:3000/api/contents', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      params: {
        page: page.value,
        limit: pageSize.value,
        search: searchText.value,
        type: contentType.value,
        status: advancedSearchForm.value.status,
        category_id: currentCategoryId.value,
        sort: sortBy.value,
      },
    })
    
    if (response.data.code === 200) {
      // 模拟数据，实际项目中应该从后端获取
      const mockData = response.data.data.contents.map(item => ({
        ...item,
        thumbnail: item.thumbnail || `https://via.placeholder.com/80x60?text=${item.id}`,
        summary: item.content.substring(0, 150) + '...',
        views: Math.floor(Math.random() * 1000),
        author: '系统管理员',
      }))
      contentList.value = mockData
      total.value = response.data.data.total
    }
  } catch (error) {
    console.error('获取内容列表失败:', error)
  } finally {
    loading.value = false
  }
}

// 页面切换
const handlePageChange = (current) => {
  page.value = current
  getContents()
}

// 刷新列表
const refreshList = () => {
  page.value = 1
  getContents()
}

// 搜索内容
const searchContent = () => {
  page.value = 1
  getContents()
}

// 高级搜索
const openAdvancedSearch = () => {
  advancedSearchVisible.value = true
}

const handleAdvancedSearch = () => {
  advancedSearchVisible.value = false
  page.value = 1
  getContents()
}

// 站点切换
const handleSiteChange = () => {
  // 切换站点后刷新栏目树和内容列表
  refreshList()
}

// 栏目选择
const handleCategorySelect = (selectedKeys) => {
  selectedCategoryKeys.value = selectedKeys
  if (selectedKeys.length > 0) {
    currentCategoryId.value = selectedKeys[0]
  } else {
    currentCategoryId.value = ''
  }
  // 选择栏目后筛选内容
  page.value = 1
  getContents()
}

// 视图切换
const toggleMultiSelect = () => {
  multiSelectEnabled.value = !multiSelectEnabled.value
  selectedRows.value = []
}

// 行选择
const handleRowSelect = (selectedRowKeys) => {
  selectedRows.value = selectedRowKeys
  selectAll.value = selectedRowKeys.length === contentList.value.length
}

// 微信转载
const wechatRepost = () => {
  // 实现微信转载功能
  alert('微信转载功能开发中')
}

// Office导入
const officeImport = () => {
  // 实现Office导入功能
  alert('Office导入功能开发中')
}

// 内容迁移
const migrateContent = () => {
  // 实现内容迁移功能
  alert('内容迁移功能开发中')
}

// 上移
const moveUp = (id) => {
  // 实现上移功能
  alert('上移功能开发中')
}

// 下移
const moveDown = (id) => {
  // 实现下移功能
  alert('下移功能开发中')
}

// 重新发布
const republishContent = (id) => {
  // 实现重新发布功能
  alert('重新发布功能开发中')
}

// 置顶
const setTop = (id) => {
  // 实现置顶功能
  alert('置顶功能开发中')
}

// 推荐
const setRecommend = (id) => {
  // 实现推荐功能
  alert('推荐功能开发中')
}

// 复制
const copyContent = (id) => {
  // 实现复制功能
  alert('复制功能开发中')
}

// 打开新增页面
const openAddModal = () => {
  router.push('/content/edit')
}

// 打开编辑页面
const openEditModal = (record) => {
  router.push(`/content/edit/${record.id}`)
}

// 预览内容
const previewContent = (record) => {
  // 预览内容，这里可以打开新窗口或模态框展示内容
  window.open(`/preview/${record.id}`, '_blank')
}

// 保存内容
const handleModalOk = async () => {
  try {
    const token = localStorage.getItem('token')
    let response
    
    if (formState.value.id) {
      // 更新内容
      response = await axios.put(`http://localhost:3000/api/contents/${formState.value.id}`,
        formState.value,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )
    } else {
      // 创建内容
      response = await axios.post('http://localhost:3000/api/contents',
        formState.value,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )
    }
    
    if (response.data.code === 200) {
      modalVisible.value = false
      getContents()
    }
  } catch (error) {
    console.error('保存内容失败:', error)
  }
}

// 取消保存
const handleModalCancel = () => {
  modalVisible.value = false
}

// 删除内容
const deleteContent = async (id) => {
  try {
    const token = localStorage.getItem('token')
    const response = await axios.delete(`http://localhost:3000/api/contents/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    
    if (response.data.code === 200) {
      getContents()
    }
  } catch (error) {
    console.error('删除内容失败:', error)
  }
}

// 发布内容
const publishContent = async (id, status) => {
  try {
    const token = localStorage.getItem('token')
    const newStatus = status === 'draft' ? 'published' : 'draft'
    const response = await axios.put(`http://localhost:3000/api/contents/${id}`,
      { status: newStatus },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )
    
    if (response.data.code === 200) {
      getContents()
    }
  } catch (error) {
    console.error('发布内容失败:', error)
  }
}

// 初始化
onMounted(() => {
  getContents()
})
</script>