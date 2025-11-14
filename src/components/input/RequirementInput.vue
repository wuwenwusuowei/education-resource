<template>
  <div class="requirement-input">
    <div class="section">
      <h3>输入您的学习需求</h3>
      <el-input
        v-model="userInput.keyword"
        placeholder="例如：Python零基础课程、会计初级考证资料"
        clearable
        @input="handleInputChange"
      >
        <template #prefix>
          <el-icon><Search /></el-icon>
        </template>
      </el-input>
    </div>

    <div class="section">
      <h3>选择标签（可选1-2个）</h3>
      <div class="tags-container">
        <div class="tag-group">
          <label>学习目标</label>
          <div class="tag-list">
            <el-tag
              v-for="tag in learningGoals"
              :key="tag.value"
              :type="userInput.tags.includes(tag.value) ? 'primary' : 'info'"
              class="tag-item"
              @click="toggleTag(tag.value)"
            >
              {{ tag.label }}
            </el-tag>
          </div>
        </div>

        <div class="tag-group">
          <label>资源类型</label>
          <div class="tag-list">
            <el-tag
              v-for="tag in resourceTypes"
              :key="tag.value"
              :type="userInput.tags.includes(tag.value) ? 'primary' : 'info'"
              class="tag-item"
              @click="toggleTag(tag.value)"
            >
              {{ tag.label }}
            </el-tag>
          </div>
        </div>

        <div class="tag-group">
          <label>费用偏好</label>
          <div class="tag-list">
            <el-tag
              v-for="tag in costPreferences"
              :key="tag.value"
              :type="userInput.tags.includes(tag.value) ? 'primary' : 'info'"
              class="tag-item"
              @click="toggleTag(tag.value)"
            >
              {{ tag.label }}
            </el-tag>
          </div>
        </div>
      </div>
      <div class="tag-tip">已选择 {{ userInput.tags.length }}/2 个标签</div>
    </div>

    <div class="section">
      <h3>自定义需求（可选）</h3>
      <el-input
        v-model="userInput.customRequirement"
        type="textarea"
        :rows="3"
        placeholder="例如：适合零基础、包含真题解析、10小时内完成"
        maxlength="200"
        show-word-limit
        @input="handleInputChange"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { Search } from '@element-plus/icons-vue'
import { useUserStore } from '@/stores/user'

interface UserInput {
  keyword: string
  tags: string[]
  customRequirement: string
}

const userStore = useUserStore()

// 标签选项
const learningGoals = [
  { label: '考证', value: 'certification' },
  { label: '技能提升', value: 'skill-improvement' }
]

const resourceTypes = [
  { label: '课程', value: 'course' },
  { label: '资料', value: 'material' }
]

const costPreferences = [
  { label: '免费', value: 'free' },
  { label: '低价', value: 'low-cost' }
]

// 用户输入数据
const userInput = ref<UserInput>({
  keyword: '',
  tags: [],
  customRequirement: ''
})

// 处理标签切换
const toggleTag = (tagValue: string) => {
  const index = userInput.value.tags.indexOf(tagValue)
  if (index > -1) {
    userInput.value.tags.splice(index, 1)
  } else if (userInput.value.tags.length < 2) {
    userInput.value.tags.push(tagValue)
  }
  handleInputChange()
}

// 处理输入变化
const handleInputChange = () => {
  userStore.updateUserInput(userInput.value)
}

// 监听存储的变化
watch(() => userStore.userInput, (newValue) => {
  userInput.value = { ...newValue }
}, { deep: true })
</script>

<style lang="scss" scoped>
.requirement-input {
  max-width: 600px;
  margin: 0 auto;
  padding: $spacing-lg;

  .section {
    margin-bottom: $spacing-xl;

    h3 {
      margin-bottom: $spacing-sm;
      color: $text-primary;
      font-weight: 600;
    }

    .tags-container {
      display: flex;
      flex-direction: column;
      gap: $spacing-base;

      .tag-group {
        label {
          display: block;
          margin-bottom: $spacing-xs;
          color: $text-regular;
          font-size: $font-size-small;
        }

        .tag-list {
          display: flex;
          gap: $spacing-xs;
          flex-wrap: wrap;

          .tag-item {
            cursor: pointer;
            transition: $transition-base;

            &:hover {
              transform: translateY(-1px);
              box-shadow: $box-shadow-light;
            }
          }
        }
      }
    }

    .tag-tip {
      margin-top: $spacing-xs;
      color: $text-secondary;
      font-size: $font-size-small;
      text-align: right;
    }
  }
}

@media (max-width: $breakpoint-sm) {
  .requirement-input {
    padding: $spacing-base;

    .tags-container {
      .tag-list {
        justify-content: center;
      }
    }
  }
}
</style>