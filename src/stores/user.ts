import { defineStore } from 'pinia'

interface UserInput {
  keywords: string
  learningGoal: string
  resourceType: string
  costPreference: string
  customRequirements: string
}

interface Resource {
  id: string
  name: string
  provider: string
  type: 'course' | 'material'
  duration?: string
  score: number
  outline: string[]
  link: string
  reason: string
}

export const useUserStore = defineStore('user', {
  state: () => ({
    userInput: {
      keywords: '',
      learningGoal: '',
      resourceType: '',
      costPreference: '',
      customRequirements: ''
    } as UserInput,
    recommendedResources: [] as Resource[],
    isLoading: false
  }),

  getters: {
    // 获取用户输入的完整描述
    fullDescription: (state) => {
      const { keywords, learningGoal, resourceType, costPreference, customRequirements } = state.userInput
      
      const goalMap = {
        exam: '考证',
        skill: '技能提升'
      }
      
      const typeMap = {
        course: '课程',
        material: '资料'
      }
      
      const costMap = {
        free: '免费',
        'low-cost': '低价'
      }
      
      let description = `寻找"${keywords}"的${goalMap[learningGoal as keyof typeof goalMap]}${typeMap[resourceType as keyof typeof typeMap]}（${costMap[costPreference as keyof typeof costMap]}）`
      
      if (customRequirements) {
        description += `，要求：${customRequirements}`
      }
      
      return description
    }
  },

  actions: {
    // 设置用户输入
    setUserInput(input: UserInput) {
      this.userInput = { ...input }
    },

    // 模拟AI推荐过程
    async getRecommendations() {
      this.isLoading = true
      
      try {
        // 模拟API调用延迟
        await new Promise(resolve => setTimeout(resolve, 1500))
        
        // 根据用户输入生成模拟推荐结果
        this.recommendedResources = this.generateMockRecommendations()
        
        return this.recommendedResources
      } catch (error) {
        console.error('获取推荐失败:', error)
        throw error
      } finally {
        this.isLoading = false
      }
    },

    // 生成模拟推荐数据
    generateMockRecommendations(): Resource[] {
      const { keywords, learningGoal, resourceType, costPreference, customRequirements } = this.userInput
      
      // 基于用户输入生成不同的推荐结果
      const baseResources: Resource[] = [
        {
          id: '1',
          name: `${keywords}入门教程`,
          provider: '中国大学MOOC',
          type: resourceType as 'course' | 'material',
          duration: resourceType === 'course' ? '8小时' : undefined,
          score: 9.2,
          outline: [
            '基础概念讲解',
            '实战案例演示',
            '常见问题解答'
          ],
          link: 'https://www.icourse163.org/',
          reason: '内容全面系统，适合零基础学习'
        },
        {
          id: '2',
          name: `${keywords}实战指南`,
          provider: 'B站知识区',
          type: resourceType as 'course' | 'material',
          duration: resourceType === 'course' ? '6小时' : undefined,
          score: 8.8,
          outline: [
            '项目实战演示',
            '技巧分享',
            '经验总结'
          ],
          link: 'https://www.bilibili.com/',
          reason: '讲解生动有趣，案例丰富实用'
        },
        {
          id: '3',
          name: `${keywords}官方文档`,
          provider: learningGoal === 'exam' ? '人社局官方' : '技术社区',
          type: resourceType as 'course' | 'material',
          duration: undefined,
          score: 9.5,
          outline: [
            '官方标准文档',
            '最新政策解读',
            '权威指南'
          ],
          link: learningGoal === 'exam' ? 'http://www.mohrss.gov.cn/' : 'https://github.com/',
          reason: '权威可靠，信息准确及时'
        }
      ]

      // 根据自定义需求调整推荐理由
      if (customRequirements.includes('零基础')) {
        baseResources[0].reason = '专门为零基础设计，循序渐进，易于理解'
        baseResources[0].score = 9.5
      }
      
      if (customRequirements.includes('真题')) {
        baseResources[1].name = `${keywords}真题解析`
        baseResources[1].reason = '包含历年真题详解，备考针对性强'
        baseResources[1].score = 9.0
      }
      
      if (customRequirements.includes('10小时')) {
        baseResources.forEach(resource => {
          if (resource.duration) {
            resource.reason += '，时长控制在10小时内，学习效率高'
          }
        })
      }

      return baseResources
    },

    // 清除用户数据
    clearUserData() {
      this.userInput = {
        keywords: '',
        learningGoal: '',
        resourceType: '',
        costPreference: '',
        customRequirements: ''
      }
      this.recommendedResources = []
    }
  }
})