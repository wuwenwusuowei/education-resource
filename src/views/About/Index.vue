<template>
  <div class="about-container">
    <!-- 顶部导航 -->
    <header class="header">
      <div class="header-content">
        <h1 class="logo">
          <el-icon><Reading /></el-icon>
          教育资源AI推荐
        </h1>
        <nav class="nav">
          <router-link to="/" class="nav-link">首页</router-link>
          <router-link to="/about" class="nav-link active">关于</router-link>
        </nav>
      </div>
    </header>

    <!-- 主要内容区域 -->
    <main class="main-content">
      <!-- 项目介绍 -->
      <div class="intro-section">
        <h2 class="intro-title">关于教育资源AI推荐工具</h2>
        <p class="intro-subtitle">
          让每个人都能轻松找到最适合的学习资源
        </p>
      </div>

      <!-- 项目概述 -->
      <div class="overview-section">
        <el-card class="overview-card" shadow="hover">
          <template #header>
            <div class="card-header">
              <span class="card-title">项目概述</span>
            </div>
          </template>

          <div class="overview-content">
            <p>
              教育资源AI推荐工具是一个基于Vue 3和AI技术的智能推荐平台，旨在解决用户在寻找教育资源时面临的三大痛点：
            </p>
            
            <ul class="feature-list">
              <li>
                <strong>资源分散：</strong>官方平台、垂直社区、考证网站等多渠道资源碎片化
              </li>
              <li>
                <strong>选择困难：</strong>同类资源数量多，无法快速判断匹配度和质量
              </li>
              <li>
                <strong>成本浪费：</strong>误选不符合预期的资源导致学习效率低
              </li>
            </ul>

            <p>
              通过AI技术，我们为用户提供"极简输入→AI筛选→精准推荐"的一站式服务，
              让用户在10秒内获取符合需求的Top3免费/低价教育资源。
            </p>
          </div>
        </el-card>
      </div>

      <!-- 功能特点 -->
      <div class="features-section">
        <h3 class="features-title">核心功能特点</h3>
        
        <div class="features-grid">
          <div class="feature-item">
            <div class="feature-icon">
              <el-icon><Search /></el-icon>
            </div>
            <h4>智能需求分析</h4>
            <p>通过AI技术理解用户的学习需求，将关键词、标签和自定义需求转化为可量化维度</p>
          </div>
          
          <div class="feature-item">
            <div class="feature-icon">
              <el-icon><Star /></el-icon>
            </div>
            <h4>精准资源匹配</h4>
            <p>基于需求匹配度、内容质量、学习成本等多维度进行综合评分</p>
          </div>
          
          <div class="feature-item">
            <div class="feature-icon">
              <el-icon><TrendCharts /></el-icon>
            </div>
            <h4>权威数据源</h4>
            <p>整合国家中小学智慧教育平台、中国大学MOOC、B站知识区等权威平台资源</p>
          </div>
          
          <div class="feature-item">
            <div class="feature-icon">
              <el-icon><Clock /></el-icon>
            </div>
            <h4>快速响应</h4>
            <p>10秒内完成需求分析和推荐，提高学习决策效率</p>
          </div>
        </div>
      </div>

      <!-- 技术栈 -->
      <div class="tech-section">
        <h3 class="tech-title">技术栈</h3>
        
        <div class="tech-grid">
          <div class="tech-category">
            <h4>前端技术</h4>
            <ul class="tech-list">
              <li>Vue 3 (Composition API)</li>
              <li>TypeScript</li>
              <li>Element Plus</li>
              <li>Vite</li>
              <li>Pinia</li>
              <li>Vue Router</li>
            </ul>
          </div>
          
          <div class="tech-category">
            <h4>后端技术</h4>
            <ul class="tech-list">
              <li>Supabase (PostgreSQL)</li>
              <li>AI模型集成</li>
              <li>n8n工作流自动化</li>
              <li>RESTful API</li>
            </ul>
          </div>
          
          <div class="tech-category">
            <h4>开发工具</h4>
            <ul class="tech-list">
              <li>ESLint + Prettier</li>
              <li>Vitest</li>
              <li>Git + GitHub</li>
              <li>Vue DevTools</li>
            </ul>
          </div>
        </div>
      </div>

      <!-- 开发计划 -->
      <div class="roadmap-section">
        <h3 class="roadmap-title">开发计划</h3>
        
        <div class="roadmap-timeline">
          <div class="timeline-item">
            <div class="timeline-marker"></div>
            <div class="timeline-content">
              <h5>第一阶段：基础框架搭建 (1周)</h5>
              <p>项目初始化和环境配置，路由和状态管理设置</p>
            </div>
          </div>
          
          <div class="timeline-item">
            <div class="timeline-marker"></div>
            <div class="timeline-content">
              <h5>第二阶段：核心功能开发 (2周)</h5>
              <p>需求输入组件开发，推荐结果展示组件，数据模拟和API集成</p>
            </div>
          </div>
          
          <div class="timeline-item">
            <div class="timeline-marker"></div>
            <div class="timeline-content">
              <h5>第三阶段：AI集成和优化 (1周)</h5>
              <p>AI推荐算法集成，用户体验优化，响应式设计完善</p>
            </div>
          </div>
          
          <div class="timeline-item">
            <div class="timeline-marker"></div>
            <div class="timeline-content">
              <h5>第四阶段：测试和部署 (1周)</h5>
              <p>功能测试和调试，性能优化，生产环境部署</p>
            </div>
          </div>
        </div>
      </div>

      <!-- 底部信息 -->
      <div class="footer-section">
        <p class="footer-text">
          © 2024 教育资源AI推荐工具 MVP版本 | 基于Vue 3开发
        </p>
        <p class="footer-note">
          本项目为开源项目，旨在帮助用户更高效地找到适合的学习资源
        </p>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
// 关于页面逻辑，暂时不需要复杂功能
</script>

<style lang="scss" scoped>
.about-container {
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
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.intro-section {
  text-align: center;
  margin-bottom: 3rem;
  
  .intro-title {
    color: white;
    font-size: 2.5rem;
    font-weight: bold;
    margin-bottom: 1rem;
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }
  
  .intro-subtitle {
    color: rgba(255, 255, 255, 0.9);
    font-size: 1.2rem;
  }
}

.overview-section {
  margin-bottom: 3rem;
  
  .overview-card {
    :deep(.el-card__header) {
      background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
      color: white;
      
      .card-header {
        display: flex;
        align-items: center;
        justify-content: center;
      }
      
      .card-title {
        font-size: 1.5rem;
        font-weight: bold;
      }
    }
    
    .overview-content {
      font-size: 1.1rem;
      line-height: 1.6;
      
      .feature-list {
        margin: 1.5rem 0;
        padding-left: 1.5rem;
        
        li {
          margin: 0.8rem 0;
          color: #333;
        }
      }
    }
  }
}

.features-section {
  margin-bottom: 3rem;
  
  .features-title {
    text-align: center;
    color: white;
    font-size: 2rem;
    margin-bottom: 2rem;
  }
  
  .features-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 2rem;
    
    .feature-item {
      background: white;
      border-radius: 12px;
      padding: 2rem;
      text-align: center;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
      transition: transform 0.3s;
      
      &:hover {
        transform: translateY(-5px);
      }
      
      .feature-icon {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        border-radius: 50%;
        width: 80px;
        height: 80px;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 auto 1.5rem;
        
        .el-icon {
          font-size: 2rem;
          color: white;
        }
      }
      
      h4 {
        font-size: 1.3rem;
        font-weight: bold;
        color: #333;
        margin-bottom: 1rem;
      }
      
      p {
        color: #666;
        line-height: 1.5;
      }
    }
  }
}

.tech-section {
  margin-bottom: 3rem;
  
  .tech-title {
    text-align: center;
    color: white;
    font-size: 2rem;
    margin-bottom: 2rem;
  }
  
  .tech-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 2rem;
    
    .tech-category {
      background: white;
      border-radius: 12px;
      padding: 2rem;
      
      h4 {
        font-size: 1.3rem;
        font-weight: bold;
        color: #333;
        margin-bottom: 1rem;
        text-align: center;
      }
      
      .tech-list {
        list-style: none;
        padding: 0;
        
        li {
          padding: 0.8rem 0;
          color: #666;
          border-bottom: 1px solid #f0f0f0;
          
          &:last-child {
            border-bottom: none;
          }
        }
      }
    }
  }
}

.roadmap-section {
  margin-bottom: 3rem;
  
  .roadmap-title {
    text-align: center;
    color: white;
    font-size: 2rem;
    margin-bottom: 2rem;
  }
  
  .roadmap-timeline {
    background: white;
    border-radius: 12px;
    padding: 2rem;
    
    .timeline-item {
      display: flex;
      align-items: flex-start;
      margin-bottom: 2rem;
      
      &:last-child {
        margin-bottom: 0;
      }
      
      .timeline-marker {
        width: 16px;
        height: 16px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        border-radius: 50%;
        margin-right: 1rem;
        margin-top: 0.3rem;
        flex-shrink: 0;
      }
      
      .timeline-content {
        flex: 1;
        
        h5 {
          font-size: 1.2rem;
          font-weight: bold;
          color: #333;
          margin-bottom: 0.5rem;
        }
        
        p {
          color: #666;
          line-height: 1.5;
        }
      }
    }
  }
}

.footer-section {
  text-align: center;
  border-top: 1px solid rgba(255, 255, 255, 0.2);
  padding-top: 2rem;
  
  .footer-text {
    color: white;
    font-size: 1.1rem;
    margin-bottom: 0.5rem;
  }
  
  .footer-note {
    color: rgba(255, 255, 255, 0.8);
    font-size: 0.9rem;
  }
}

// 响应式设计
@media (max-width: 768px) {
  .main-content {
    padding: 1rem;
  }
  
  .intro-title {
    font-size: 2rem !important;
  }
  
  .features-grid {
    grid-template-columns: 1fr !important;
  }
  
  .tech-grid {
    grid-template-columns: 1fr !important;
  }
  
  .header-content {
    flex-direction: column;
    gap: 1rem;
  }
}
</style>