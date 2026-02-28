<template>
  <div class="content-edit" style="display: flex; height: 100%;">
    <!-- 左侧编辑区 -->
    <div class="edit-area" style="flex: 1; padding: 16px; overflow-y: auto;">
      <!-- 面包屑导航 -->
      <div style="margin-bottom: 16px;">
        <a-breadcrumb>
          <a-breadcrumb-item><a href="/content">内容管理</a></a-breadcrumb-item>
          <a-breadcrumb-item>{{ isEdit ? '编辑内容' : '新建内容' }}</a-breadcrumb-item>
        </a-breadcrumb>
      </div>
      
      <!-- 顶部操作栏 -->
      <div class="top-bar" style="margin-bottom: 16px; padding-bottom: 16px; border-bottom: 1px solid #e8e8e8;">
        <div style="display: flex; align-items: center; margin-bottom: 16px;">
          <a-button @click="goBack" style="margin-right: 16px;">
            <template #icon>
              <left-outlined />
            </template>
            返回
          </a-button>
          <h1 style="margin: 0; margin-right: 16px;">{{ isEdit ? '编辑内容' : '新建内容' }}</h1>
          <a-button type="primary" @click="saveContent">保存</a-button>
          <a-button @click="publishContent" style="margin-left: 8px;">{{ formState.status === 'published' ? '取消发布' : '发布' }}</a-button>
          <a-button @click="previewContent" style="margin-left: 8px;">预览</a-button>
        </div>
        
        <!-- 标题输入 -->
        <div style="display: flex; align-items: center; margin-bottom: 16px;">
          <label style="font-weight: 500; margin-right: 8px;">标题：</label>
          <a-input
            v-model:value="formState.title"
            placeholder="请输入标题"
            :max-length="150"
            style="flex: 1;"
          >
            <template #append>
              <a-button @click="generateTitle">生成标题</a-button>
            </template>
          </a-input>
          <a-checkbox v-model:checked="isTitleNews" style="margin-left: 16px;">标题新闻</a-checkbox>
          <span style="margin-left: 8px; color: #999;">{{ formState.title.length }}/150</span>
        </div>
        
        <!-- 远程图片下载开关 -->
        <div style="display: flex; align-items: center;">
          <label style="margin-right: 8px;">下载远程图片：</label>
          <a-switch v-model:checked="downloadRemoteImages" />
        </div>
      </div>
      
      <!-- 富文本编辑区 -->
      <div class="editor" style="border: 1px solid #e8e8e8; border-radius: 4px; margin-bottom: 16px;">
        <Editor
          api-key="193qzqyr4ms60041bqv8j7pav2sdclkhevwnegaixkhbsxec"
          v-model="formState.content"
          :init="{
            height: 500,
            menubar: true,
            plugins: [
              // Core editing features
              'anchor', 'autolink', 'charmap', 'codesample', 'emoticons', 'link', 'lists', 'media', 'searchreplace', 'table', 'visualblocks', 'wordcount',
              // Premium features
              'checklist', 'mediaembed', 'casechange', 'formatpainter', 'pageembed', 'a11ychecker', 'tinymcespellchecker', 'permanentpen', 'powerpaste', 'advtable', 'advcode', 'advtemplate', 'ai', 'uploadcare', 'mentions', 'tinycomments', 'tableofcontents', 'footnotes', 'mergetags', 'autocorrect', 'typography', 'inlinecss', 'markdown','importword', 'exportword', 'exportpdf'
            ],
            toolbar: 'undo redo | blocks fontfamily fontsize | bold italic underline strikethrough | link media table mergetags | addcomment showcomments | spellcheckdialog a11ycheck typography uploadcare | align lineheight | checklist numlist bullist indent outdent | emoticons charmap | removeformat',
            tinycomments_mode: 'embedded',
            tinycomments_author: 'Author name',
            mergetags_list: [
              { value: 'First.Name', title: 'First Name' },
              { value: 'Email', title: 'Email' },
            ],
            ai_request: (request, respondWith) => respondWith.string(() => Promise.reject('See docs to implement AI Assistant')),
            uploadcare_public_key: '8b8d3f9a25d11538680b',
            content_css: 'default'
          }"
        />
      </div>
      
      <!-- AI辅助按钮 -->
      <div style="text-align: center;">
        <a-button type="dashed" @click="openAIAssistant">
          <template #icon>
            <robot-outlined />
          </template>
          按Tab键唤起AI辅助功能
        </a-button>
      </div>
      
      <!-- 浮动AI编写图标 -->
      <div style="position: fixed; bottom: 30px; right: 30px; z-index: 1000;">
        <a-button type="primary" shape="circle" size="large" @click="openAIContentGenerator" style="box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);">
          <template #icon>
            <robot-outlined />
          </template>
        </a-button>
      </div>
    </div>
    
    <!-- 右侧属性面板 -->
    <div class="property-panel" style="width: 320px; border-left: 1px solid #e8e8e8; padding: 16px; overflow-y: auto; transition: all 0.3s;">
      <!-- 面板折叠按钮 -->
      <div style="position: absolute; left: 0; top: 50%; transform: translateX(-100%) translateY(-50%); background: #fff; border: 1px solid #e8e8e8; border-right: none; border-radius: 4px 0 0 4px; padding: 8px; cursor: pointer;" @click="togglePanel">
        <span v-if="panelVisible">‹</span>
        <span v-else>›</span>
      </div>
      
      <div v-if="panelVisible">
        <!-- 基本属性 -->
        <div style="margin-bottom: 24px;">
          <h3 style="margin-top: 0; margin-bottom: 16px; font-size: 16px;">基本属性</h3>
          
          <div style="margin-bottom: 16px;">
            <label style="display: block; margin-bottom: 8px;">作者</label>
            <a-input v-model:value="formState.author" placeholder="请输入作者" />
          </div>
          
          <div style="margin-bottom: 16px;">
            <label style="display: block; margin-bottom: 8px;">编辑</label>
            <a-input v-model:value="formState.editor" placeholder="请输入编辑" />
          </div>
          
          <div style="margin-bottom: 16px;">
            <label style="display: block; margin-bottom: 8px;">所属栏目</label>
            <a-select v-model:value="formState.category_id" placeholder="请选择栏目">
              <a-select-option v-for="item in categoryOptions" :key="item.value" :value="item.value">
                {{ item.label }}
              </a-select-option>
            </a-select>
            <a-button type="link" style="margin-top: 8px;">切换</a-button>
          </div>
          
          <div style="margin-bottom: 16px;">
            <label style="display: block; margin-bottom: 8px;">同时发布到</label>
            <div style="display: flex; align-items: center; gap: 8px;">
              <a-checkbox v-model:checked="publishTo.pc">PC</a-checkbox>
              <a-checkbox v-model:checked="publishTo.mobile">移动端</a-checkbox>
              <a-button type="link" size="small">+添加</a-button>
            </div>
          </div>
          
          <div style="margin-bottom: 16px;">
            <label style="display: block; margin-bottom: 8px;">封面图</label>
            <div style="display: flex; gap: 8px; margin-bottom: 8px;">
              <a-radio v-model:value="coverType" value="single" @change="resetCover">单图</a-radio>
              <a-radio v-model:value="coverType" value="multiple" @change="resetCover">多图</a-radio>
            </div>
            <div style="border: 1px dashed #d9d9d9; border-radius: 4px; padding: 24px; text-align: center; cursor: pointer;" @click="uploadCover">
              <plus-outlined style="font-size: 24px; color: #d9d9d9;" />
              <p style="margin-top: 8px; color: #999;">点击上传封面图</p>
            </div>
          </div>
          
          <div style="margin-bottom: 16px;">
            <label style="display: block; margin-bottom: 8px;">内容属性</label>
            <div style="display: flex; flex-wrap: wrap; gap: 16px;">
              <a-checkbox v-model:checked="contentProps.image">图片</a-checkbox>
              <a-checkbox v-model:checked="contentProps.video">视频</a-checkbox>
              <a-checkbox v-model:checked="contentProps.attachment">附件</a-checkbox>
              <a-checkbox v-model:checked="contentProps.hot">热点</a-checkbox>
              <a-checkbox v-model:checked="contentProps.recommend">推荐</a-checkbox>
            </div>
          </div>
        </div>
        
        <!-- SEO与摘要 -->
        <div style="margin-bottom: 24px;">
          <h3 style="margin-top: 0; margin-bottom: 16px; font-size: 16px;">SEO与摘要</h3>
          
          <div style="margin-bottom: 16px;">
            <label style="display: block; margin-bottom: 8px;">Tag词</label>
            <div style="display: flex; gap: 8px;">
              <a-input v-model:value="formState.tags" placeholder="请输入Tag词" />
              <a-button>+</a-button>
            </div>
          </div>
          
          <div style="margin-bottom: 16px;">
            <label style="display: block; margin-bottom: 8px;">关键词</label>
            <a-input v-model:value="formState.keywords" placeholder="请输入关键词" />
          </div>
          
          <div style="margin-bottom: 16px;">
            <label style="display: block; margin-bottom: 8px;">摘要 ({{ formState.summary.length }}/500)</label>
            <a-textarea v-model:value="formState.summary" placeholder="请输入摘要" rows="4" :max-length="500" />
            <a-button type="link" style="margin-top: 8px;" @click="extractSummary">提取摘要</a-button>
          </div>
          
          <div style="margin-bottom: 16px;">
            <label style="display: block; margin-bottom: 8px;">发布时间</label>
            <a-date-picker v-model:value="formState.published_at" show-time style="width: 100%;" />
          </div>
          
          <div style="margin-bottom: 16px;">
            <label style="display: block; margin-bottom: 8px;">下线时间</label>
            <a-date-picker v-model:value="formState.expired_at" show-time style="width: 100%;" />
            <span v-if="timeError" style="color: #ff4d4f; font-size: 12px; display: block; margin-top: 4px;">{{ timeError }}</span>
          </div>
          
          <div style="margin-bottom: 16px;">
            <label style="display: block; margin-bottom: 8px;">来源</label>
            <div style="display: flex; gap: 8px;">
              <a-input v-model:value="formState.source" placeholder="请输入来源" />
              <a-button>+</a-button>
            </div>
          </div>
          
          <div style="margin-bottom: 16px;">
            <label style="display: block; margin-bottom: 8px;">来源地址</label>
            <a-input v-model:value="formState.source_url" placeholder="http://" />
            <span v-if="urlError" style="color: #ff4d4f; font-size: 12px; display: block; margin-top: 4px;">{{ urlError }}</span>
          </div>
        </div>
        
        <!-- 权重与互动 -->
        <div style="margin-bottom: 24px;">
          <h3 style="margin-top: 0; margin-bottom: 16px; font-size: 16px;">权重与互动</h3>
          
          <div style="margin-bottom: 16px;">
            <label style="display: block; margin-bottom: 8px;">权重</label>
            <div style="display: flex; align-items: center; gap: 8px;">
              <a-button size="small" @click="decreaseWeight">-</a-button>
              <span>{{ formState.weight }}</span>
              <a-button size="small" @click="increaseWeight">+</a-button>
            </div>
          </div>
          
          <div style="margin-bottom: 16px;">
            <label style="display: block; margin-bottom: 8px;">允许评论</label>
            <a-switch v-model:checked="allowComment" />
          </div>
          
          <div v-if="allowComment" style="margin-bottom: 16px;">
            <label style="display: block; margin-bottom: 8px;">允许评论时间</label>
            <div style="display: flex; gap: 8px;">
              <a-date-picker v-model:value="commentStartTime" show-time style="flex: 1;" />
              <span>至</span>
              <a-date-picker v-model:value="commentEndTime" show-time style="flex: 1;" />
            </div>
          </div>
          
          <div style="margin-bottom: 16px;">
            <label style="display: block; margin-bottom: 8px;">独立模板</label>
            <a-switch v-model:checked="formState.independent_template" />
          </div>
        </div>
      </div>
    </div>
    
    <!-- AI辅助模态框 -->
    <a-modal
      v-model:visible="aiModalVisible"
      title="AI辅助写作"
      width="600px"
      @ok="handleAIOk"
      @cancel="aiModalVisible = false"
    >
      <a-form
        :model="aiForm"
        layout="vertical"
      >
        <a-form-item
          label="AI任务"
        >
          <a-select v-model:value="aiForm.task">
            <a-select-option value="generate_title">生成标题</a-select-option>
            <a-select-option value="extract_summary">提取摘要</a-select-option>
            <a-select-option value="improve_content">优化内容</a-select-option>
            <a-select-option value="expand_content">扩展内容</a-select-option>
          </a-select>
        </a-form-item>
        <a-form-item
          label="提示词"
        >
          <a-textarea v-model:value="aiForm.prompt" placeholder="请输入提示词" rows="4" />
        </a-form-item>
        <a-form-item>
          <a-button type="primary" @click="callAI">调用AI</a-button>
        </a-form-item>
        <a-form-item
          label="AI结果"
        >
          <a-textarea v-model:value="aiForm.result" placeholder="AI结果将显示在这里" rows="6" />
        </a-form-item>
      </a-form>
    </a-modal>
    
    <!-- AI内容生成器模态框 -->
    <a-modal
      v-model:visible="aiContentGeneratorVisible"
      title="AI内容生成器"
      width="600px"
      :footer="null"
    >
      <div v-if="!aiGeneratedContent">
        <div style="margin-bottom: 16px;">
          <label style="font-weight: 500; display: block; margin-bottom: 8px;">主题</label>
          <a-input v-model:value="aiContentForm.topic" placeholder="请输入主题" />
        </div>
        
        <div style="margin-bottom: 16px;">
          <label style="font-weight: 500; display: block; margin-bottom: 8px;">写作类型</label>
          <div style="display: flex; flex-wrap: wrap; gap: 8px;">
            <a-button 
              v-for="type in writingTypes" 
              :key="type"
              :type="aiContentForm.type === type ? 'primary' : 'default'"
              @click="aiContentForm.type = type"
            >
              {{ type }}
            </a-button>
          </div>
        </div>
        
        <div style="margin-bottom: 16px;">
          <label style="font-weight: 500; display: block; margin-bottom: 8px;">写作风格</label>
          <div style="display: flex; flex-wrap: wrap; gap: 8px;">
            <a-button 
              v-for="style in writingStyles" 
              :key="style"
              :type="aiContentForm.style === style ? 'primary' : 'default'"
              @click="aiContentForm.style = style"
            >
              {{ style }}
            </a-button>
          </div>
        </div>
        
        <div style="margin-bottom: 16px;">
          <label style="font-weight: 500; display: block; margin-bottom: 8px;">写作字数</label>
          <div style="display: flex; flex-wrap: wrap; gap: 8px;">
            <a-button 
              v-for="wordCount in wordCounts" 
              :key="wordCount"
              :type="aiContentForm.wordCount === wordCount ? 'primary' : 'default'"
              @click="aiContentForm.wordCount = wordCount"
            >
              {{ wordCount }}
            </a-button>
          </div>
        </div>
        
        <div style="display: flex; justify-content: space-between; margin-top: 24px;">
          <a-button @click="aiContentGeneratorVisible = false">取消</a-button>
          <a-button type="primary" @click="generateContent" :loading="aiGenerating">
            生成内容
          </a-button>
        </div>
      </div>
      
      <div v-else>
        <div style="margin-bottom: 16px;">
          <h4 style="margin-top: 0; margin-bottom: 12px;">生成结果</h4>
          <div style="border: 1px solid #e8e8e8; border-radius: 4px; padding: 16px; min-height: 200px;">
            {{ aiGeneratedContent }}
          </div>
        </div>
        
        <div style="display: flex; justify-content: space-between; gap: 8px; margin-top: 24px;">
          <a-button @click="aiGeneratedContent = ''">返回</a-button>
          <div style="display: flex; gap: 8px;">
            <a-button @click="copyContent">复制</a-button>
            <a-button @click="regenerateContent">重新生成</a-button>
            <a-button type="primary" @click="insertContent">插入</a-button>
          </div>
        </div>
      </div>
    </a-modal>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import axios from 'axios'
import { PlusOutlined, RobotOutlined, LeftOutlined } from '@ant-design/icons-vue'
import Editor from '@tinymce/tinymce-vue'

const router = useRouter()
const route = useRoute()

// 编辑模式
const isEdit = ref(route.params.id !== undefined)

// 表单状态
const formState = ref({
  title: '',
  content: '',
  type: 'article',
  status: 'draft',
  category_id: '3',
  author: '系统管理员',
  editor: '系统管理员',
  tags: '',
  keywords: '',
  summary: '',
  published_at: null,
  expired_at: null,
  source: '',
  source_url: 'http://',
  weight: 0,
  independent_template: false,
  id: route.params.id,
})

// 其他状态
const isTitleNews = ref(false)
const downloadRemoteImages = ref(true)
const coverType = ref('single')
const allowComment = ref(true)
const commentStartTime = ref(null)
const commentEndTime = ref(null)
const panelVisible = ref(true)
const timeError = ref('')
const urlError = ref('')

// 发布平台
const publishTo = ref({
  pc: true,
  mobile: false,
})

// 内容属性
const contentProps = ref({
  image: false,
  video: false,
  attachment: false,
  hot: false,
  recommend: false,
})

// AI相关
const aiModalVisible = ref(false)
const aiForm = ref({
  task: 'generate_title',
  prompt: '',
  result: '',
})

// AI内容生成器相关
const aiContentGeneratorVisible = ref(false)
const aiContentForm = ref({
  topic: '',
  type: '新闻类',
  style: '正式',
  wordCount: '不限',
})
const aiGeneratedContent = ref('')
const aiGenerating = ref(false)

// 写作类型选项
const writingTypes = ['新闻类', '调研类', '计划类', '方案类', '总结类', '演讲类', '党建类', '报告类', '公众号', '头条号', '百家号', '小红书']

// 写作风格选项
const writingStyles = ['正式', '非正式', '职场', '简洁']

// 字数选项
const wordCounts = ['不限', '500字', '800字', '1000字', '2000字']

// 栏目选项
const categoryOptions = computed(() => {
  const options = []
  const categoryTree = [
    { title: '轮播图', key: '1' },
    { title: '军事', key: '2' },
    { title: '社会', key: '3' },
    { title: '财经', key: '4' },
    { title: '娱乐', key: '5' },
    { title: '体育', key: '6' },
    { title: '时尚', key: '7' },
    { title: '科技', key: '8' },
    { title: '游戏', key: '9' },
    { title: '旅游', key: '10' },
    { title: '图片', key: '11' },
    { title: '视频', key: '12' },
    { title: '专题', key: '13', children: [
      { title: '主席视察过的武器装备', key: '14' },
      { title: '2019春晚', key: '15' },
      { title: '建党95周年', key: '16' },
    ]},
  ]
  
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
  flattenTree(categoryTree)
  return options
})

// 监听时间变化，进行校验
watch([() => formState.value.published_at, () => formState.value.expired_at], ([published, expired]) => {
  if (published && expired) {
    if (new Date(published) >= new Date(expired)) {
      timeError.value = '发布时间必须早于下线时间'
    } else {
      timeError.value = ''
    }
  } else {
    timeError.value = ''
  }
})

// 监听来源地址变化，进行校验
watch(() => formState.value.source_url, (url) => {
  if (url && url !== 'http://') {
    const urlRegex = /^https?:\/\/.+$/i
    if (!urlRegex.test(url)) {
      urlError.value = '来源地址必须以http://或https://开头'
    } else {
      urlError.value = ''
    }
  } else {
    urlError.value = ''
  }
})

// 处理键盘事件
const handleKeydown = (e) => {
  // 按Tab键唤起AI辅助
  if (e.key === 'Tab') {
    e.preventDefault()
    openAIAssistant()
  }
}

// 打开AI辅助
const openAIAssistant = () => {
  aiModalVisible.value = true
}

// 打开AI内容生成器
const openAIContentGenerator = () => {
  aiContentGeneratorVisible.value = true
  aiGeneratedContent.value = ''
}

// 调用AI
const callAI = async () => {
  try {
    // 调用AI接口
    const response = await axios.post('https://ai.wdit.com.cn/v1/chat/completions', {
      model: 'CTYUN-SJZL-Qwen3-Coder-480B-A35B-Instruct',
      messages: [
        { role: 'user', content: aiForm.value.prompt }
      ],
      temperature: 0.7
    }, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer sk-VcV5zLxLZ3XJivAiTKTKXQ4Ff0tTG7L9RP05qfdqlpSqiIGw'
      }
    })
    
    aiForm.value.result = response.data.choices[0].message.content
  } catch (error) {
    console.error('AI调用失败:', error)
    aiForm.value.result = 'AI调用失败，请稍后重试'
  }
}

// 处理AI结果
const handleAIOk = () => {
  if (aiForm.value.task === 'generate_title') {
    formState.value.title = aiForm.value.result
  } else if (aiForm.value.task === 'extract_summary') {
    formState.value.summary = aiForm.value.result
  } else if (aiForm.value.task === 'improve_content') {
    formState.value.content = aiForm.value.result
  }
  aiModalVisible.value = false
}

// 生成标题
const generateTitle = async () => {
  try {
    // 调用AI生成标题
    const response = await axios.post('https://ai.wdit.com.cn/v1/chat/completions', {
      model: 'CTYUN-SJZL-Qwen3-Coder-480B-A35B-Instruct',
      messages: [
        { role: 'user', content: `请为以下内容生成一个吸引人的标题：${formState.value.content.substring(0, 200)}` }
      ],
      temperature: 0.7
    }, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer sk-VcV5zLxLZ3XJivAiTKTKXQ4Ff0tTG7L9RP05qfdqlpSqiIGw'
      }
    })
    
    formState.value.title = response.data.choices[0].message.content
  } catch (error) {
    console.error('生成标题失败:', error)
  }
}

// 提取摘要
const extractSummary = async () => {
  try {
    // 调用AI提取摘要
    const response = await axios.post('https://ai.wdit.com.cn/v1/chat/completions', {
      model: 'CTYUN-SJZL-Qwen3-Coder-480B-A35B-Instruct',
      messages: [
        { role: 'user', content: `请为以下内容提取一个不超过500字的摘要：${formState.value.content}` }
      ],
      temperature: 0.7
    }, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer sk-VcV5zLxLZ3XJivAiTKTKXQ4Ff0tTG7L9RP05qfdqlpSqiIGw'
      }
    })
    
    formState.value.summary = response.data.choices[0].message.content
  } catch (error) {
    console.error('提取摘要失败:', error)
  }
}

// 上传封面
const uploadCover = () => {
  // 模拟上传封面
  console.log('Upload cover')
}

// 重置封面
const resetCover = () => {
  // 清空已有封面图并重置上传区域
  console.log('Reset cover')
}

// 切换面板显示/隐藏
const togglePanel = () => {
  panelVisible.value = !panelVisible.value
}

// 增加权重
const increaseWeight = () => {
  formState.value.weight++
}

// 减少权重
const decreaseWeight = () => {
  if (formState.value.weight > 0) {
    formState.value.weight--
  }
}

// 保存内容
const saveContent = async () => {
  try {
    // 表单校验
    if (!formState.value.title) {
      alert('请输入标题')
      return
    }
    
    if (timeError.value) {
      alert(timeError.value)
      return
    }
    
    if (urlError.value) {
      alert(urlError.value)
      return
    }
    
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
      alert('保存成功')
      router.push('/content')
    }
  } catch (error) {
    console.error('保存内容失败:', error)
  }
}

// 发布内容
const publishContent = async () => {
  try {
    const token = localStorage.getItem('token')
    const newStatus = formState.value.status === 'published' ? 'draft' : 'published'
    const response = await axios.put(`http://localhost:3000/api/contents/${formState.value.id}`,
      { status: newStatus },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )
    
    if (response.data.code === 200) {
      formState.value.status = newStatus
      alert(newStatus === 'published' ? '发布成功' : '取消发布成功')
    }
  } catch (error) {
    console.error('发布内容失败:', error)
  }
}

// 生成内容
const generateContent = async () => {
  try {
    aiGenerating.value = true
    
    // 构建提示词
    let prompt = `请生成一篇关于"${aiContentForm.value.topic}"的${aiContentForm.value.type}文章，风格为${aiContentForm.value.style}`
    if (aiContentForm.value.wordCount !== '不限') {
      prompt += `，字数约${aiContentForm.value.wordCount}`
    }
    prompt += '。请确保内容质量高，结构清晰，逻辑连贯。'
    
    console.log('调用AI API，提示词:', prompt)
    
    // 调用AI接口
    const response = await axios.post('https://ark.cn-beijing.volces.com/api/v3/chat/completions', {
      model: 'doubao-1-5-pro-32k-250115',
      messages: [
        { role: 'system', content: '你是人工智能助手.' },
        { role: 'user', content: prompt }
      ],
      temperature: 0.7
    }, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer aa9b075f-2e56-4ccc-972f-66f5db75d309'
      }
    })
    
    console.log('AI API响应:', response.data)
    aiGeneratedContent.value = response.data.choices[0].message.content
  } catch (error) {
    console.error('生成内容失败:', error)
    console.error('错误详情:', error.response ? error.response.data : error.message)
    alert(`生成内容失败: ${error.response ? error.response.data.error?.message || '服务器内部错误' : error.message}`)
  } finally {
    aiGenerating.value = false
  }
}

// 复制内容
const copyContent = () => {
  navigator.clipboard.writeText(aiGeneratedContent.value)
  alert('复制成功')
}

// 重新生成内容
const regenerateContent = () => {
  aiGeneratedContent.value = ''
}

// 插入内容
const insertContent = () => {
  formState.value.content += aiGeneratedContent.value
  aiContentGeneratorVisible.value = false
}

// 预览内容
const previewContent = () => {
  // 模拟预览内容
  window.open(`/preview/${formState.value.id}`, '_blank')
}

// 返回上一页
const goBack = () => {
  router.push('/content')
}

// 初始化
onMounted(() => {
  if (isEdit.value) {
    // 加载内容详情，实际项目中应该从后端获取
    console.log('加载内容详情:', formState.value.id)
  }
  
  // 响应式适配
  const handleResize = () => {
    if (window.innerWidth < 768) {
      panelVisible.value = false
    }
  }
  
  window.addEventListener('resize', handleResize)
  handleResize()
})
</script>