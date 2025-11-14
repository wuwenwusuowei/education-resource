// 用户输入相关类型
export interface UserInput {
  keyword: string
  tags: string[]
  customRequirement: string
}

// 教育资源类型
export interface EducationResource {
  id: string
  name: string
  provider: string
  duration: string
  cost: string
  description: string
  outline: string[]
  reason: string
  score: number
  url: string
  tags: string[]
  category: string
  level: string
  rating: number
  ratingCount: number
}

// 推荐结果类型
export interface RecommendationResult {
  userInput: UserInput
  resources: EducationResource[]
  searchTime: number
  totalResources: number
  matchPercentage: number
}

// AI 分析结果类型
export interface AIAnalysis {
  keywords: string[]
  intent: string
  difficulty: string
  duration: string
  costPreference: string
  bestMatch: string
}

// API 响应类型
export interface ApiResponse<T> {
  code: number
  message: string
  data: T
  timestamp: number
}

// 标签类型
export interface Tag {
  label: string
  value: string
  category: 'learningGoal' | 'resourceType' | 'costPreference'
}

// 搜索参数类型
export interface SearchParams {
  keyword: string
  tags: string[]
  customRequirement: string
  page: number
  pageSize: number
  sortBy: string
  sortOrder: 'asc' | 'desc'
}

// 分页信息类型
export interface PaginationInfo {
  page: number
  pageSize: number
  total: number
  totalPages: number
}

// 错误处理类型
export interface ErrorInfo {
  code: string
  message: string
  details?: any
  timestamp: number
}

// 组件 Props 类型
export interface RequirementInputProps {
  modelValue: UserInput
  disabled?: boolean
}

export interface RecommendationCardProps {
  resource: EducationResource
  rank: number
  showActions?: boolean
}

// 工具函数类型
export type DebounceFunction = (...args: any[]) => void