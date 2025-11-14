<template>
  <div class="home-container">
    <!-- 顶部导航 -->
    <header class="header">
      <div class="header-content">
        <h1 class="logo">
          <el-icon><Reading /></el-icon>
          教育资源AI推荐
        </h1>
        <nav class="nav">
          <router-link to="/" class="nav-link active">首页</router-link>
          <router-link to="/about" class="nav-link">关于</router-link>
        </nav>
      </div>
    </header>

    <!-- 主要内容区域 -->
    <main class="main-content">
      <div class="hero-section">
        <h2 class="hero-title">
          10秒找到最适合你的教育资源
        </h2>
        <p class="hero-subtitle">
          输入关键词，AI帮你筛选Top3优质资源
        </p>
      </div>

      <!-- 需求输入表单 -->
      <div class="input-section">
        <el-card class="input-card" shadow="hover">
          <template #header>
            <div class="card-header">
              <span class="card-title">告诉我你的学习需求</span>
            </div>
          </template>

          <!-- 关键词输入 -->
          <div class="input-group">
            <label class="input-label">关键词</label>
            <el-input
              v-model="userInput.keywords"
              placeholder="例如：Python零基础课程、会计初级考证资料..."
              size="large"
              clearable
            />
          </div>

          <!-- 标签选择 -->
          <div class="input-group">
            <label class="input-label">学习目标</label>
            <el-radio-group v-model="userInput.learningGoal" size="large">
              <el-radio-button value="exam">考证</el-radio-button>
              <el-radio-button value="skill">技能提升</el-radio-button>
            </el-radio-group>
          </div>

          <div class="input-group">
            <label class="input-label">资源类型</label>
            <el-radio-group v-model="userInput.resourceType" size="large">
              <el-radio-button value="course">课程</el-radio-button>
              <el-radio-button value="material">资料</el-radio-button>
            </el-radio-group>
          </div>

          <div class="input-group">
            <label class="input-label">费用偏好</label>
            <el-radio-group v-model="userInput.costPreference" size="large">
              <el-radio-button value="free">免费</el-radio-button>
              <el-radio-button value="low-cost">低价</el-radio-button>
            </el-radio-group>
          </div>

          <!-- 自定义需求 -->
          <div class="input-group">
            <label class="input-label">自定义需求（选填）</label>
            <el-input
              v-model="userInput.customRequirements"
              type="textarea"
              :rows="3"
              placeholder="例如：适合零基础、包含真题解析、需要10小时内完成..."
              maxlength="200"
              show-word-limit
            />
          </div>

          <!-- 提交按钮 -->
          <div class="submit-section">
            <el-button
              type="primary"
              size="large"
              :loading="isLoading"
              @click="handleSubmit"
              class="submit-btn"
            >
              <template #icon>
                <el-icon><Search /></el-icon>
              </template>
              开始AI推荐
            </el-button>
          </div>
        </el-card>
      </div>

      <!-- 示例场景 -->
      <div class="examples-section">
        <h3 class="examples-title">不知道如何描述？看看这些示例：</h3>
        <div class="examples-grid">
          <el-card 
            v-for="(example, index) in examples" 
            :key="index"
            class="example-card"
            shadow="hover"
            @click="fillExample(example)"
          >
            <template #header>
              <div class="example-header">
                <el-icon><Pointer /></el-icon>
                <span>{{ example.title }}</span>
              </div>
            </template>
            <div class="example-content">
              <p><strong>关键词：</strong>{{ example.keywords }}</p>
              <p><strong>标签：</strong>{{ example.tags }}</p>
              <p><strong>需求：</strong>{{ example.requirements }}</p>
            </div>
          </el-card>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/user'

const router = useRouter()
const userStore = useUserStore()

// 用户输入数据
const userInput = reactive({
  keywords: '',
  learningGoal: '',
  resourceType: '',
  costPreference: '',
  customRequirements: ''
})

const isLoading = ref(false)

// 示例场景数据
const examples = [
  {
    title: 'Python编程入门',
    keywords: 'Python零基础',
    tags: '技能提升 + 课程 + 免费',
    requirements: '适合零基础，10小时内完成'
  },
  {
    title: '会计初级考证',
    keywords: '会计初级考证',
    tags: '考证 + 资料 + 免费',
    requirements: '包含真题解析，最新版教材'
  },
  {
    title: '英语四级备考',
    keywords: '英语四级备考',
    tags: '考证 + 资料 + 免费',
    requirements: '包含真题和模拟题，重点词汇整理'
  }
]

// 填充示例数据
const fillExample = (example: any) => {
  userInput.keywords = example.keywords
  userInput.customRequirements = example.requirements
  
  // 解析标签
  if (example.tags.includes('考证')) userInput.learningGoal = 'exam'
  if (example.tags.includes('技能提升')) userInput.learningGoal = 'skill'
  if (example.tags.includes('课程')) userInput.resourceType = 'course'
  if (example.tags.includes('资料')) userInput.resourceType = 'material'
  if (example.tags.includes('免费')) userInput.costPreference = 'free'
  
  ElMessage.success('已填充示例数据，请检查并修改')
}

// 提交表单
const handleSubmit = async () => {
  // 验证输入
  if (!userInput.keywords.trim()) {
    ElMessage.warning('请输入关键词')
    return
  }
  
  if (!userInput.learningGoal || !userInput.resourceType || !userInput.costPreference) {
    ElMessage.warning('请选择完整的学习标签')
    return
  }
  
  isLoading.value = true
  
  try {
    // 保存用户输入到store
    userStore.setUserInput(userInput)
    
    // 模拟AI处理时间
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // 跳转到结果页面
    router.push('/results')
  } catch (error) {
    ElMessage.error('处理请求失败，请重试')
  } finally {
    isLoading.value = false
  }
}
</script>

<style lang="scss" scoped>
.home-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.header {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  
  .header-content {
    max-width: 1200px;
    margin: 0 auto;
    padding: 1rem 2rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .logo {
    color: white;
    font-size: 1.5rem;
    font-weight: bold;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin: 0;
  }
  
  .nav {
    display: flex;
    gap: 2rem;
    
    .nav-link {
      color: rgba(255, 255, 255, 0.8);
      text-decoration: none;
      font-weight: 500;
      transition: color 0.3s;
      
      &.active {
        color: white;
      }
      
      &:hover {
        color: white;
      }
    }
  }
}

.main-content {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
}

.hero-section {
  text-align: center;
  margin-bottom: 3rem;
  
  .hero-title {
    color: white;
    font-size: 2.5rem;
    font-weight: bold;
    margin-bottom: 1rem;
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }
  
  .hero-subtitle {
    color: rgba(255, 255, 255, 0.9);
    font-size: 1.2rem;
  }
}

.input-section {
  margin-bottom: 3rem;
  
  .input-card {
    :deep(.el-card__header) {
      background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
      color: white;
      
      .card-header {
        display: flex;
        align-items: center;
        justify-content: center;
      }
      
      .card-title {
        font-size: 1.3rem;
        font-weight: bold;
      }
    }
  }
  
  .input-group {
    margin-bottom: 1.5rem;
    
    .input-label {
      display: block;
      font-weight: 600;
      margin-bottom: 0.5rem;
      color: #333;
    }
  }
  
  .submit-section {
    text-align: center;
    margin-top: 2rem;
    
    .submit-btn {
      width: 200px;
      height: 50px;
      font-size: 1.1rem;
    }
  }
}

.examples-section {
  .examples-title {
    text-align: center;
    color: white;
    margin-bottom: 2rem;
    font-size: 1.5rem;
  }
  
  .examples-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 1.5rem;
    
    .example-card {
      cursor: pointer;
      transition: transform 0.3s, box-shadow 0.3s;
      
      &:hover {
        transform: translateY(-5px);
        box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
      }
      
      .example-header {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        font-weight: bold;
        color: #409eff;
      }
      
      .example-content {
        p {
          margin: 0.5rem 0;
          line-height: 1.5;
        }
      }
    }
  }
}

// 响应式设计
@media (max-width: 768px) {
  .main-content {
    padding: 1rem;
  }
  
  .hero-title {
    font-size: 2rem !important;
  }
  
  .examples-grid {
    grid-template-columns: 1fr;
  }
  
  .header-content {
    flex-direction: column;
    gap: 1rem;
  }
}
</style>