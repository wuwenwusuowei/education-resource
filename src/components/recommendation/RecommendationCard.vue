<template>
  <el-card class="recommendation-card" shadow="hover">
    <template #header>
      <div class="card-header">
        <span class="rank">#{{ rank }}</span>
        <h3 class="title">{{ resource.name }}</h3>
        <el-tag :type="getScoreType(resource.score)" size="small">
          {{ resource.score.toFixed(1) }}分
        </el-tag>
      </div>
    </template>

    <div class="card-content">
      <div class="resource-info">
        <div class="provider">
          <el-icon><OfficeBuilding /></el-icon>
          <span>{{ resource.provider }}</span>
        </div>
        
        <div class="duration">
          <el-icon><Clock /></el-icon>
          <span>{{ resource.duration }}</span>
        </div>
        
        <div class="cost">
          <el-icon><Money /></el-icon>
          <span>{{ resource.cost }}</span>
        </div>
      </div>

      <div class="description">
        <h4>内容简介</h4>
        <p>{{ resource.description }}</p>
      </div>

      <div class="outline">
        <h4>学习大纲</h4>
        <ul>
          <li v-for="(item, index) in resource.outline" :key="index">
            {{ item }}
          </li>
        </ul>
      </div>

      <div class="reason">
        <h4>推荐理由</h4>
        <p>{{ resource.reason }}</p>
      </div>
    </div>

    <template #footer>
      <div class="card-footer">
        <el-button type="primary" @click="handleVisit">
          <el-icon><Link /></el-icon>
          前往学习
        </el-button>
        <el-button @click="handleShare">
          <el-icon><Share /></el-icon>
          分享
        </el-button>
      </div>
    </template>
  </el-card>
</template>

<script setup lang="ts">
import { OfficeBuilding, Clock, Money, Link, Share } from '@element-plus/icons-vue'

interface Resource {
  name: string
  provider: string
  duration: string
  cost: string
  description: string
  outline: string[]
  reason: string
  score: number
  url: string
}

interface Props {
  resource: Resource
  rank: number
}

const props = defineProps<Props>()

const getScoreType = (score: number) => {
  if (score >= 8) return 'success'
  if (score >= 6) return 'warning'
  return 'danger'
}

const handleVisit = () => {
  window.open(props.resource.url, '_blank')
}

const handleShare = () => {
  // 分享功能实现
  console.log('分享资源:', props.resource.name)
}
</script>

<style lang="scss" scoped>
.recommendation-card {
  margin-bottom: $spacing-lg;
  transition: $transition-base;

  &:hover {
    transform: translateY(-2px);
    box-shadow: $box-shadow;
  }

  .card-header {
    display: flex;
    align-items: center;
    gap: $spacing-base;

    .rank {
      font-size: $font-size-large;
      font-weight: bold;
      color: $primary;
      min-width: 30px;
    }

    .title {
      margin: 0;
      flex: 1;
      color: $text-primary;
      font-size: $font-size-large;
    }
  }

  .card-content {
    .resource-info {
      display: flex;
      gap: $spacing-lg;
      margin-bottom: $spacing-base;
      padding: $spacing-sm 0;
      border-bottom: 1px solid $border-color-light;

      .provider,
      .duration,
      .cost {
        display: flex;
        align-items: center;
        gap: $spacing-xs;
        color: $text-regular;
        font-size: $font-size-small;

        .el-icon {
          color: $info-color;
        }
      }
    }

    .description,
    .outline,
    .reason {
      margin-bottom: $spacing-base;

      h4 {
        margin: 0 0 $spacing-xs 0;
        color: $text-primary;
        font-size: $font-size-base;
        font-weight: 600;
      }

      p {
        margin: 0;
        color: $text-regular;
        line-height: 1.6;
      }

      ul {
        margin: 0;
        padding-left: $spacing-base;
        color: $text-regular;

        li {
          margin-bottom: $spacing-xs;
          line-height: 1.5;
        }
      }
    }
  }

  .card-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
}

@media (max-width: $breakpoint-sm) {
  .recommendation-card {
    .card-header {
      flex-direction: column;
      align-items: flex-start;
      gap: $spacing-xs;

      .title {
        font-size: $font-size-base;
      }
    }

    .card-content {
      .resource-info {
        flex-direction: column;
        gap: $spacing-xs;
      }
    }

    .card-footer {
      flex-direction: column;
      gap: $spacing-xs;

      .el-button {
        width: 100%;
      }
    }
  }
}
</style>