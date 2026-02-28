<template>
  <div>
    <a-card title="系统概览" style="margin-bottom: 24px;">
      <a-row :gutter="[16, 16]">
        <a-col :span="6">
          <a-statistic title="总内容数" :value="contentCount" />
        </a-col>
        <a-col :span="6">
          <a-statistic title="已发布内容" :value="publishedCount" />
        </a-col>
        <a-col :span="6">
          <a-statistic title="草稿内容" :value="draftCount" />
        </a-col>
        <a-col :span="6">
          <a-statistic title="分类数" :value="categoryCount" />
        </a-col>
      </a-row>
    </a-card>
    
    <a-card title="最近更新">
      <a-list :data-source="recentContents">
        <template #renderItem="{ item }">
          <a-list-item>
            <a-list-item-meta
              :title="item.title"
              :description="`${item.type} · ${item.status === 'draft' ? '草稿' : '已发布'} · ${item.createdAt}`"
            />
          </a-list-item>
        </template>
      </a-list>
    </a-card>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import axios from 'axios'

const contentCount = ref(0)
const publishedCount = ref(0)
const draftCount = ref(0)
const categoryCount = ref(3) // 默认分类数
const recentContents = ref([])

const getOverview = async () => {
  try {
    const token = localStorage.getItem('token')
    const response = await axios.get('http://localhost:3000/api/contents', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      params: {
        page: 1,
        limit: 5,
      },
    })
    
    if (response.data.code === 200) {
      const contents = response.data.data.contents
      contentCount.value = response.data.data.total
      publishedCount.value = contents.filter(item => item.status === 'published').length
      draftCount.value = contents.filter(item => item.status === 'draft').length
      recentContents.value = contents
    }
  } catch (error) {
    console.error('获取概览信息失败:', error)
  }
}

onMounted(() => {
  getOverview()
})
</script>