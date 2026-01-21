import { Metadata } from 'next'
import { ProjectsHero } from '@/components/projects/projects-hero'
import { ProjectsList } from '@/components/projects/projects-list'
import { ProjectsFilter } from '@/components/projects/projects-filter'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Explore my portfolio of web applications, enterprise systems, and innovative projects built with modern technologies.',
}

export default function ProjectsPage() {
  return (
    <div className="flex flex-col">
      <ProjectsHero />
      <ProjectsFilter />
      <ProjectsList />
    </div>
  )
}