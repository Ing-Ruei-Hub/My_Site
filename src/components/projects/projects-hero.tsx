'use client'

import { motion } from 'framer-motion'
import { Code2, Rocket } from 'lucide-react'
import { projects, getStatistics } from '@/lib/resume-data'

export function ProjectsHero() {
  const stats = getStatistics()
  const featuredCount = projects.filter(p => p.featured).length

  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-accent/50 to-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Badge */}
          <div className="inline-block px-4 py-2 bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-full text-sm font-medium mb-6">
            <Code2 className="inline-block w-4 h-4 mr-2" />
            Portfolio
          </div>

          {/* Title */}
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            My{' '}
            <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
              Projects
            </span>
          </h1>

          {/* Description */}
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-12">
            A collection of web applications, enterprise systems, and innovative solutions 
            built with modern technologies. Each project showcases my skills in full-stack 
            development, problem-solving, and creating user-centric experiences.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            <motion.div
              className="p-6 rounded-xl bg-card border border-border"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <div className="text-3xl font-bold text-primary mb-2">
                {projects.length}
              </div>
              <div className="text-sm text-muted-foreground">Total Projects</div>
            </motion.div>

            <motion.div
              className="p-6 rounded-xl bg-card border border-border"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="text-3xl font-bold text-primary mb-2">
                {featuredCount}
              </div>
              <div className="text-sm text-muted-foreground">Featured</div>
            </motion.div>

            <motion.div
              className="p-6 rounded-xl bg-card border border-border"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="text-3xl font-bold text-primary mb-2">
                {stats.techCount}+
              </div>
              <div className="text-sm text-muted-foreground">Technologies</div>
            </motion.div>

            <motion.div
              className="p-6 rounded-xl bg-card border border-border"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <div className="text-3xl font-bold text-primary mb-2">
                <Rocket className="inline-block w-8 h-8" />
              </div>
              <div className="text-sm text-muted-foreground">In Production</div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}