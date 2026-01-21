import resumeData from '@/data/resume.json'
import type { ResumeData } from '@/data/types'

// 類型斷言
const data = resumeData as ResumeData

// 導出完整數據
export const resume = data

// 個人資訊
export const personal = data.personal
export const social = data.social

// 工作經驗
export const experiences = data.experience
export const currentJob = experiences.find(exp => exp.endDate === 'present')
export const pastJobs = experiences.filter(exp => exp.endDate !== 'present')
export const latestJob = experiences[0] // Shin Kong Life Insurance full-time

// 教育背景
export const education = data.education
export const currentEducation = education.find(edu => {
  const endDate = new Date(edu.endDate + '-01')
  return endDate > new Date()
})
export const completedEducation = education.filter(edu => {
  const endDate = new Date(edu.endDate + '-01')
  return endDate <= new Date()
})

// 技能
export const skills = data.skills
export const allTechnologies = experiences.flatMap(exp => exp.technologies)
export const uniqueTechnologies = [...new Set(allTechnologies)]

// 專案
export const projects = data.projects
export const featuredProjects = projects.filter(proj => proj.featured)
export const recentProjects = [...projects].sort((a, b) => {
  return new Date(b.date).getTime() - new Date(a.date).getTime()
}).slice(0, 3)

// 證照
export const certifications = data.certifications

// 語言
export const languages = data.languages

// 興趣
export const interests = data.interests

// 輔助函數：計算工作年資
export function calculateYearsOfExperience(): number {
  const totalMonths = experiences.reduce((total, exp) => {
    // 從 YYYY-MM 格式解析
    const [startYear, startMonth] = exp.startDate.split('-').map(Number)
    const start = new Date(startYear, startMonth - 1, 1)
    
    let end: Date
    if (exp.endDate === 'present') {
      end = new Date()
    } else {
      const [endYear, endMonth] = exp.endDate.split('-').map(Number)
      end = new Date(endYear, endMonth - 1, 1)
    }
    
    // 加 1 因為包含起始月和結束月
    const months = (end.getFullYear() - start.getFullYear()) * 12 
                 + (end.getMonth() - start.getMonth()) + 1
    return total + months
  }, 0)
  
  return Math.floor(totalMonths / 12)
}

// 輔助函數：格式化日期範圍
export function formatDateRange(startDate: string, endDate: string | 'present'): string {
  // 從 YYYY-MM 格式解析，月份從 1 開始
  const [startYear, startMonth] = startDate.split('-').map(Number)
  const start = new Date(startYear, startMonth - 1, 1) // 月份需要 -1 因為 Date 的月份是 0-11
  
  const startFormatted = start.toLocaleDateString('en-US', { 
    month: 'long', 
    year: 'numeric' 
  })
  
  if (endDate === 'present') {
    return `${startFormatted} - Present`
  }
  
  const [endYear, endMonth] = endDate.split('-').map(Number)
  const end = new Date(endYear, endMonth - 1, 1) // 月份需要 -1
  
  const endFormatted = end.toLocaleDateString('en-US', { 
    month: 'long', 
    year: 'numeric' 
  })
  
  return `${startFormatted} - ${endFormatted}`
}

// 輔助函數：計算經驗時長
export function calculateDuration(startDate: string, endDate: string | 'present'): string {
  // 從 YYYY-MM 格式解析
  const [startYear, startMonth] = startDate.split('-').map(Number)
  const start = new Date(startYear, startMonth - 1, 1)
  
  let end: Date
  if (endDate === 'present') {
    end = new Date()
  } else {
    const [endYear, endMonth] = endDate.split('-').map(Number)
    end = new Date(endYear, endMonth - 1, 1)
  }
  
  // 計算月份差異，並加 1 因為包含起始月和結束月
  let months = (end.getFullYear() - start.getFullYear()) * 12 
               + (end.getMonth() - start.getMonth()) + 1
  
  const years = Math.floor(months / 12)
  const remainingMonths = months % 12
  
  if (years === 0) {
    return `${remainingMonths} month${remainingMonths > 1 ? 's' : ''}`
  }
  
  if (remainingMonths === 0) {
    return `${years} year${years > 1 ? 's' : ''}`
  }
  
  return `${years} year${years > 1 ? 's' : ''} ${remainingMonths} month${remainingMonths > 1 ? 's' : ''}`
}

// 輔助函數：格式化教育時期
export function formatEducationPeriod(startDate: string, endDate: string): string {
  // 從 YYYY-MM 格式解析
  const [startYear, startMonth] = startDate.split('-').map(Number)
  const [endYear, endMonth] = endDate.split('-').map(Number)
  
  const end = new Date(endYear, endMonth - 1, 1)
  const endMonthFormatted = end.toLocaleDateString('en-US', { month: 'long' })
  
  return `${startYear} - ${endMonthFormatted} ${endYear}`
}

// 輔助函數：判斷是否正在就讀
export function isCurrentlyStudying(endDate: string): boolean {
  const end = new Date(endDate + '-01')
  return end > new Date()
}

// 輔助函數：獲取統計數據
export function getStatistics() {
  const yearsOfExperience = calculateYearsOfExperience()
  const projectCount = projects.length
  const techCount = uniqueTechnologies.length
  const companiesWorked = [...new Set(experiences.map(exp => exp.company))].length
  
  return {
    yearsOfExperience,
    projectCount,
    techCount,
    companiesWorked,
    // 從經驗中提取的統計
    employeesServed: '2000+', // From Shin Kong Life Insurance
    automationImprovement: '50-80%', // From Financial Audit System
  }
}

// 輔助函數：獲取技能按類別
export function getSkillsByCategory(category: string) {
  return skills.find(skill => skill.category === category)?.items || []
}

// 輔助函數：獲取所有技能標籤（扁平化）
export function getAllSkillTags(): string[] {
  return skills.flatMap(skill => skill.items)
}

// 輔助函數：檢查是否有特定技能
export function hasSkill(skillName: string): boolean {
  return getAllSkillTags().some(
    skill => skill.toLowerCase() === skillName.toLowerCase()
  )
}

// 輔助函數：獲取項目使用的技術
export function getProjectTechnologies(projectId: string): string[] {
  return projects.find(proj => proj.id === projectId)?.technologies || []
}

// 輔助函數：根據技術篩選項目
export function getProjectsByTechnology(tech: string) {
  return projects.filter(proj => 
    proj.technologies.some(t => t.toLowerCase().includes(tech.toLowerCase()))
  )
}