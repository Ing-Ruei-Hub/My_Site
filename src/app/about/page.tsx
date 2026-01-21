import { Metadata } from 'next'
import { AboutHero } from '@/components/about/about-hero'
import { AboutStory } from '@/components/about/about-story'
import { Experience } from '@/components/about/experience'
import { Education } from '@/components/about/education'
import { Achievements } from '@/components/about/achievements'
import { WorkingStyle } from '@/components/about/working-style'

export const metadata: Metadata = {
  title: 'About Me',
  description: 'Learn more about my journey, experience, and passion for building exceptional web applications',
}

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      <AboutHero />
      <AboutStory />
      <Experience />
      <Education />
      <Achievements />
      <WorkingStyle />
    </div>
  )
}