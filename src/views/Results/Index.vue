<template>
  <div class="results-container">
    <!-- 顶部导航 -->
    <header class="header">
      <div class="header-content">
        <h1 class="logo">
          <el-icon><Reading /></el-icon>
          教育资源AI推荐
        </h1>
        <nav class="nav">
          <router-link to="/" class="nav-link">首页</router-link>
          <router-link to="/about" class="nav-link">关于</router-link>
        </nav>
      </div>
    </header>

    <!-- 主要内容区域 -->
    <main class="main-content">
      <!-- 推荐结果标题 -->
      <div class="results-header">
        <h2 class="results-title">AI为你推荐的Top3资源</h2>
        <p class="results-subtitle">基于你的需求：{{ userDescription }}</p>
      </div>

      <!-- 加载状态 -->
      <div v-if="isLoading" class="loading-section">
        <el-skeleton :rows="6" animated />
        <div class="loading-text">
          <el-icon class="loading-icon"><Loading /></el-icon>
          AI正在分析你的需求并匹配最佳资源...
        </div>
      </div>

      <!-- 推荐结果 -->
      <div v-else class="results-section">
        <div class="resources-grid">
          <div 
            v-for="(resource, index) in recommendedResources" 
            :key="resource.id"
            class="resource-card"
            :class="`rank-${index + 1}`"
          >
            <!-- 排名标识 -->
            <div class="rank-badge">
              <span class="rank-number">{{ index + 1 }}</span>
            </div>

            <!-- 资源信息 -->
            <div class="resource-content">
              <h3 class="resource-title">{{ resource.name }}</h3>
              
              <div class="resource-meta">
                <div class="meta-item">
                  <el-icon><OfficeBuilding /></el-icon>
                  <span>{{ resource.provider }}</span>
                </div>
                
                <div class="meta-item">
                  <el-icon><Clock /></el-icon>
                  <span>{{ resource.duration || '长期有效' }}</span>
                </div>
                
                <div class="meta-item">
                  <el-icon><Star /></el-icon>
                  <span>评分：{{ resource.score }}/10</span>
                </div>
              </div>

              <!-- 内容大纲 -->
              <div class="outline-section">
                <h4 class="outline-title">内容大纲：</h4>
                <ul class="outline-list">
                  <li v-for="(item, outlineIndex) in resource.outline" :key="outlineIndex">
                    {{ item }}
                  </li>
                </ul>
              </div>

              <!-- 推荐理由 -->
              <div class="reason-section">
                <h4 class="reason-title">推荐理由：</h4>
                <p class="reason-text">{{ resource.reason }}</p>
              </div>

              <!-- 操作按钮 -->
              <div class="actions-section">
                <el-button 
                  type="primary" 
                  @click="openResource(resource.link)"
                  class="action-btn"
                >
                  <template #icon>
                    <el-icon><Link /></el-icon>
                  </template>
                  访问资源
                </el-button>
                
                <el-button 
                  @click="copyLink(resource.link)"
                  class="action-btn"
                >
                  <template #icon>
                    <el-icon><CopyDocument /></el-icon>
                  </template>
                  复制链接
                </el-button>
              </div>
            </div>
          </div>
        </div>

        <!-- 底部操作 -->
        <div class="bottom-actions">
          <el-button 
            type="success" 
            @click="handleNewSearch"
            class="new-search-btn"
          >
            <template #icon>
              <el-icon><Refresh /></el-icon>
            </template>
            重新搜索
          </el-button>
          
          <el-button 
            @click="handleFeedback"
            class="feedback-btn"
          >
            <template #icon>
              <el-icon><ChatDotRound /></el-icon>
            </template>
            提供反馈
          </el-button>
        </div>
      </div>

      <!-- 使用提示 -->
      <div class="tips-section">
        <el-alert 
          title="使用提示" 
          type="info" 
          show-icon 
          :closable="false"
        >
          <ul class="tips-list">
            <li>推荐资源基于AI分析，结果仅供参考</li>
            <li>建议结合个人实际情况选择最适合的资源</li>
            <li>如有特殊需求，可调整搜索条件重新获取推荐</li>
          </ul>
        </el-alert>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/user'

const router = useRouter()
const userStore = useUserStore()

const isLoading = ref(true)

// 计算属性
const userDescription = computed(() => userStore.fullDescription)
const recommendedResources = computed(() => userStore.recommendedResources)

// 生命周期
onMounted(async () => {
  try {
    // 如果没有用户输入，返回首页
    if (!userStore.userInput.keywords) {
      router.push('/')
      return
    }

    // 获取推荐结果
    await userStore.getRecommendations()
    
  } catch (error) {
    ElMessage.error('获取推荐结果失败，请重试')
  } finally {
    isLoading.value = false
  }
})

// 打开资源链接
const openResource = (link: string) => {
  window.open(link, '_blank')
  ElMessage.success('已在新窗口打开资源页面')
}

// 复制链接
const copyLink = async (link: string) => {
  try {
    await navigator.clipboard.writeText(link)
    ElMessage.success('链接已复制到剪贴板')
  } catch (error) {
    ElMessage.error('复制失败，请手动复制链接')
  }
}

// 重新搜索
const handleNewSearch = () => {
  userStore.clearUserData()
  router.push('/')
}

// 提供反馈
const handleFeedback = () => {
  ElMessage.info('反馈功能将在后续版本中开放')
}
</script>

<style lang="scss" scoped>
.results-container {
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
      
      &:hover {
        color: white;
      }
    }
  }
}

.main-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.results-header {
  text-align: center;
  margin-bottom: 2rem;
  
  .results-title {
    color: white;
    font-size: 2.2rem;
    font-weight: bold;
    margin-bottom: 0.5rem;
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }
  
  .results-subtitle {
    color: rgba(255, 255, 255, 0.9);
    font-size: 1.1rem;
    font-style: italic;
  }
}

.loading-section {
  background: white;
  border-radius: 12px;
  padding: 2rem;
  margin-bottom: 2rem;
  
  .loading-text {
    text-align: center;
    margin-top: 1rem;
    color: #666;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    
    .loading-icon {
      animation: spin 1s linear infinite;
    }
  }
}

.results-section {
  .resources-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
    gap: 2rem;
    margin-bottom: 2rem;
    
    .resource-card {
      background: white;
      border-radius: 12px;
      padding: 1.5rem;
      position: relative;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
      transition: transform 0.3s, box-shadow 0.3s;
      
      &:hover {
        transform: translateY(-5px);
        box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
      }
      
      // 排名样式
      &.rank-1 {
        border-left: 4px solid #ffd700;
      }
      
      &.rank-2 {
        border-left: 4px solid #c0c0c0;
      }
      
      &.rank-3 {
        border-left: 4px solid #cd7f32;
      }
      
      .rank-badge {
        position: absolute;
        top: -10px;
        right: -10px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        border-radius: 50%;
        width: 40px;
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-weight: bold;
        font-size: 1.2rem;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
      }
      
      .resource-content {
        .resource-title {
          font-size: 1.3rem;
          font-weight: bold;
          color: #333;
          margin-bottom: 1rem;
          line-height: 1.4;
        }
        
        .resource-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
          margin-bottom: 1rem;
          
          .meta-item {
            display: flex;
            align-items: center;
            gap: 0.3rem;
            color: #666;
            font-size: 0.9rem;
          }
        }
        
        .outline-section {
          margin-bottom: 1rem;
          
          .outline-title {
            font-size: 1rem;
            font-weight: 600;
            color: #333;
            margin-bottom: 0.5rem;
          }
          
          .outline-list {
            list-style: none;
            padding: 0;
            
            li {
              padding: 0.3rem 0;
              color: #666;
              position: relative;
              padding-left: 1rem;
              
              &::before {
                content: '•';
                color: #409eff;
                position: absolute;
                left: 0;
              }
            }
          }
        }
        
        .reason-section {
          margin-bottom: 1.5rem;
          
          .reason-title {
            font-size: 1rem;
            font-weight: 600;
            color: #333;
            margin-bottom: 0.5rem;
          }
          
          .reason-text {
            color: #666;
            line-height: 1.5;
            background: #f8f9fa;
            padding: 0.8rem;
            border-radius: 6px;
            border-left: 3px solid #409eff;
          }
        }
        
        .actions-section {
          display: flex;
          gap: 0.8rem;
          
          .action-btn {
            flex: 1;
          }
        }
      }
    }
  }
  
  .bottom-actions {
    text-align: center;
    margin-top: 2rem;
    
    .new-search-btn {
      width: 150px;
      margin-right: 1rem;
    }
    
    .feedback-btn {
      width: 150px;
    }
  }
}

.tips-section {
  margin-top: 2rem;
  
  .tips-list {
    margin: 0;
    padding-left: 1rem;
    
    li {
      margin: 0.3rem 0;
      color: #666;
    }
  }
}

// 动画
@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

// 响应式设计
@media (max-width: 768px) {
  .main-content {
    padding: 1rem;
  }
  
  .results-title {
    font-size: 1.8rem !important;
  }
  
  .resources-grid {
    grid-template-columns: 1fr !important;
    gap: 1.5rem !important;
  }
  
  .header-content {
    flex-direction: column;
    gap: 1rem;
  }
  
  .actions-section {
    flex-direction: column;
  }
}
</style>