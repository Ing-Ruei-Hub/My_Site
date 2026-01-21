'use client'

import { useState } from 'react'
import { Filter } from 'lucide-react'
import { projects } from '@/lib/resume-data'

export function ProjectsFilter() {
  const [selectedFilter, setSelectedFilter] = useState<string>('all')

  // 獲取所有技術標籤
  const allTechs = [...new Set(projects.flatMap(p => p.technologies))]
  const topTechs = allTechs.slice(0, 8) // 顯示前 8 個常用技術

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'featured', label: 'Featured' },
    { id: 'enterprise', label: 'Enterprise' },
    { id: 'web', label: 'Web Apps' },
  ]

  return (
    <section className="py-8 px-4 sm:px-6 lg:px-8 border-b border-border">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          {/* Filter Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            <Filter size={20} className="text-muted-foreground flex-shrink-0" />
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setSelectedFilter(filter.id)}
                className={`px-4 py-2 rounded-lg font-medium text-sm transition-all whitespace-nowrap ${
                  selectedFilter === filter.id
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-accent hover:bg-accent/80'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {/* Tech Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {topTechs.slice(0, 4).map((tech) => (
              <button
                key={tech}
                className="px-3 py-1 bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-full text-xs font-medium hover:bg-blue-500/20 transition-colors"
              >
                {tech}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}