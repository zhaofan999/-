<template>
  <div class="system-setting">
    <h1>系统设置</h1>
    
    <!-- 标签页 -->
    <a-tabs v-model:activeKey="activeTab">
      <a-tab-pane key="basic" tab="基本设置">
        <a-form
          :model="basicSettings"
          layout="vertical"
          style="max-width: 600px;"
        >
          <a-form-item
            label="站点名称"
            name="siteName"
            :rules="[{ required: true, message: '请输入站点名称' }]"
          >
            <a-input v-model:value="basicSettings.siteName" placeholder="请输入站点名称" />
          </a-form-item>
          <a-form-item
            label="站点描述"
            name="siteDescription"
          >
            <a-textarea v-model:value="basicSettings.siteDescription" placeholder="请输入站点描述" rows="4" />
          </a-form-item>
          <a-form-item
            label="站点Logo"
            name="siteLogo"
          >
            <a-upload
              name="logo"
              :show-upload-list="false"
              :action="'/api/upload'"
              @change="handleLogoUpload"
            >
              <a-button>
                <template #icon>
                  <upload-outlined />
                </template>
                上传Logo
              </a-button>
            </a-upload>
            <div v-if="basicSettings.siteLogo" style="margin-top: 16px;">
              <img :src="basicSettings.siteLogo" style="width: 200px; height: auto;" />
            </div>
          </a-form-item>
          <a-form-item
            label="默认分类"
            name="defaultCategory"
          >
            <a-select v-model:value="basicSettings.defaultCategory" placeholder="请选择默认分类">
              <a-select-option value="1">新闻</a-select-option>
              <a-select-option value="2">技术</a-select-option>
              <a-select-option value="3">生活</a-select-option>
            </a-select>
          </a-form-item>
          <a-form-item>
            <a-button type="primary" @click="saveBasicSettings">保存设置</a-button>
          </a-form-item>
        </a-form>
      </a-tab-pane>
      
      <a-tab-pane key="system" tab="系统设置">
        <a-form
          :model="systemSettings"
          layout="vertical"
          style="max-width: 600px;"
        >
          <a-form-item
            label="缓存设置"
            name="cacheEnabled"
          >
            <a-switch v-model:checked="systemSettings.cacheEnabled" />
            <span style="margin-left: 8px;">{{ systemSettings.cacheEnabled ? '启用' : '禁用' }}</span>
          </a-form-item>
          <a-form-item
            label="缓存过期时间"
            name="cacheExpire"
          >
            <a-input-number v-model:value="systemSettings.cacheExpire" :min="1" :max="86400" />
            <span style="margin-left: 8px;">秒</span>
          </a-form-item>
          <a-form-item
            label="日志级别"
            name="logLevel"
          >
            <a-select v-model:value="systemSettings.logLevel">
              <a-select-option value="debug">Debug</a-select-option>
              <a-select-option value="info">Info</a-select-option>
              <a-select-option value="warn">Warn</a-select-option>
              <a-select-option value="error">Error</a-select-option>
            </a-select>
          </a-form-item>
          <a-form-item
            label="自动备份"
            name="autoBackup"
          >
            <a-switch v-model:checked="systemSettings.autoBackup" />
            <span style="margin-left: 8px;">{{ systemSettings.autoBackup ? '启用' : '禁用' }}</span>
          </a-form-item>
          <a-form-item>
            <a-button type="primary" @click="saveSystemSettings">保存设置</a-button>
          </a-form-item>
        </a-form>
      </a-tab-pane>
      
      <a-tab-pane key="security" tab="安全设置">
        <a-form
          :model="securitySettings"
          layout="vertical"
          style="max-width: 600px;"
        >
          <a-form-item
            label="密码策略"
            name="passwordPolicy"
          >
            <a-select v-model:value="securitySettings.passwordPolicy">
              <a-select-option value="weak">弱（6位以上）</a-select-option>
              <a-select-option value="medium">中（8位以上，包含字母和数字）</a-select-option>
              <a-select-option value="strong">强（10位以上，包含字母、数字和特殊字符）</a-select-option>
            </a-select>
          </a-form-item>
          <a-form-item
            label="登录失败限制"
            name="loginFailLimit"
          >
            <a-input-number v-model:value="securitySettings.loginFailLimit" :min="0" :max="10" />
            <span style="margin-left: 8px;">次（0表示无限制）</span>
          </a-form-item>
          <a-form-item
            label="登录失败锁定时间"
            name="loginFailLockTime"
          >
            <a-input-number v-model:value="securitySettings.loginFailLockTime" :min="0" :max="3600" />
            <span style="margin-left: 8px;">秒</span>
          </a-form-item>
          <a-form-item>
            <a-button type="primary" @click="saveSecuritySettings">保存设置</a-button>
          </a-form-item>
        </a-form>
      </a-tab-pane>
    </a-tabs>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import axios from 'axios'
import { UploadOutlined } from '@ant-design/icons-vue'

// 标签页
const activeTab = ref('basic')

// 基本设置
const basicSettings = ref({
  siteName: '泽元内容管理系统',
  siteDescription: '一个功能强大的内容管理系统',
  siteLogo: 'https://www.wdit.com.cn/assets/img/logo_big_whilt.png',
  defaultCategory: '1',
})

// 系统设置
const systemSettings = ref({
  cacheEnabled: true,
  cacheExpire: 3600,
  logLevel: 'info',
  autoBackup: true,
})

// 安全设置
const securitySettings = ref({
  passwordPolicy: 'medium',
  loginFailLimit: 5,
  loginFailLockTime: 300,
})

// 处理Logo上传
const handleLogoUpload = (info) => {
  if (info.file.status === 'done') {
    // 模拟上传成功
    basicSettings.value.siteLogo = info.file.response.url
  }
}

// 保存基本设置
const saveBasicSettings = async () => {
  try {
    // 模拟保存，实际项目中应该调用后端API
    alert('保存成功')
  } catch (error) {
    console.error('保存基本设置失败:', error)
  }
}

// 保存系统设置
const saveSystemSettings = async () => {
  try {
    // 模拟保存，实际项目中应该调用后端API
    alert('保存成功')
  } catch (error) {
    console.error('保存系统设置失败:', error)
  }
}

// 保存安全设置
const saveSecuritySettings = async () => {
  try {
    // 模拟保存，实际项目中应该调用后端API
    alert('保存成功')
  } catch (error) {
    console.error('保存安全设置失败:', error)
  }
}

// 初始化
onMounted(() => {
  // 加载设置，实际项目中应该从后端获取
})
</script>