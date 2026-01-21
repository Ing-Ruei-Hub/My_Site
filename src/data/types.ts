// 個人基本資訊
export interface PersonalInfo {
  name: string
  title: string
  location: string
  email: string
  phone?: string
  website?: string
  summary: string
  availability: {
    status: 'available' | 'employed' | 'not-looking'
    message: string
  }
}

// 社交連結
export interface SocialLinks {
  github?: string
  linkedin?: string
  twitter?: string
  medium?: string
  portfolio?: string
}

// 工作經驗
export interface Experience {
  id: string
  company: string
  companyUrl?: string
  position: string
  location: string
  type: 'full-time' | 'part-time' | 'contract' | 'freelance' | 'internship'
  startDate: string // YYYY-MM
  endDate: string | 'present' // YYYY-MM or 'present'
  description: string
  achievements: string[]
  technologies: string[]
  highlights?: string[] // 可選：重點成就
}

// 教育背景
export interface Education {
  id: string
  degree: string
  field?: string
  school: string
  location: string
  startDate: string // YYYY-MM
  endDate: string // YYYY-MM
  gpa?: string
  honors?: string[]
  courses?: string[]
  activities?: string[]
}

// 技能
export interface Skills {
  category: string
  items: string[]
  proficiency?: 'beginner' | 'intermediate' | 'advanced' | 'expert'
}

// 專案
export interface Project {
  id: string
  title: string
  description: string
  longDescription?: string
  role: string
  date: string
  technologies: string[]
  achievements: string[]
  metrics?: {
    label: string
    value: string
  }[]
  links?: {
    live?: string
    github?: string
    demo?: string
  }
  featured: boolean
  image?: string
  // Optional emoji or icon string shown in project headers
  icon?: string
}

// 證照
export interface Certification {
  id: string
  name: string
  issuer: string
  date: string
  expiryDate?: string
  credentialId?: string
  credentialUrl?: string
}

// 語言能力
export interface Language {
  language: string
  proficiency: 'native' | 'fluent' | 'professional' | 'intermediate' | 'basic'
}

// 完整履歷資料
export interface ResumeData {
  personal: PersonalInfo
  social: SocialLinks
  experience: Experience[]
  education: Education[]
  skills: Skills[]
  projects: Project[]
  certifications: Certification[]
  languages: Language[]
  interests?: string[]
}