<template>
  <div class="login-container">
    <a-card title="泽元内容管理系统" style="width: 400px; margin: 100px auto;">
      <a-form
        :model="formState"
        @finish="handleLogin"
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
          :rules="[{ required: true, message: '请输入密码' }]"
        >
          <a-input-password v-model:value="formState.password" placeholder="请输入密码" />
        </a-form-item>
        <a-form-item>
          <a-button type="primary" html-type="submit" style="width: 100%;">
            登录
          </a-button>
        </a-form-item>
      </a-form>
    </a-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'

const router = useRouter()
const formState = ref({
  username: '',
  password: '',
})

const handleLogin = async () => {
  try {
    const response = await axios.post('http://localhost:3000/api/auth/login', {
      username: formState.value.username,
      password: formState.value.password,
    })
    
    if (response.data.code === 200) {
      // 保存token到本地存储
      localStorage.setItem('token', response.data.data.token)
      // 跳转到首页
      router.push('/')
    } else {
      // 显示错误信息
      alert(response.data.message)
    }
  } catch (error) {
    console.error('登录失败:', error)
    alert('登录失败，请稍后重试')
  }
}
</script>

<style scoped>
.login-container {
  height: 100vh;
  background-color: #f0f2f5;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>