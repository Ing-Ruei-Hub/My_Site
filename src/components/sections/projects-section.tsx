'use client'

import Link from 'next/link'
import { ExternalLink, Github, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { featuredProjects } from '@/lib/resume-data'

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-accent/50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured Projects</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Real-world applications with measurable business impact and proven results
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          className="grid lg:grid-cols-3 gap-8 mb-12"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {featuredProjects.slice(0, 3).map((project) => (
            <motion.div
              key={project.id}
              variants={item}
              className="group rounded-xl overflow-hidden bg-card border border-border hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
            >
              {/* Project Image/Icon */}
              <div className="relative h-48 flex items-center justify-center text-6xl bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-500/5 dark:to-purple-600/5 border-b border-border">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-purple-600/0 group-hover:from-blue-500/10 group-hover:to-purple-600/10 transition-all duration-300"></div>
                <span className="relative z-10 text-4xl">
                  {getProjectIcon(project.title)}
                </span>
              </div>

              <div className="p-6">
                {/* Title & Role */}
                <div className="mb-3">
                  <h3 className="text-xl font-bold mb-1 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-muted-foreground">{project.role}</p>
                </div>

                {/* Description */}
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Achievements/Metrics */}
                {project.metrics && project.metrics.length > 0 ? (
                  <div className="mb-4 space-y-2">
                    {project.metrics.map((metric, idx) => (
                      <div key={idx} className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">{metric.label}:</span>
                        <span className="font-semibold text-green-600 dark:text-green-400">
                          {metric.value}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="mb-4">
                    <ul className="space-y-1">
                      {project.achievements.slice(0, 2).map((achievement, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-muted-foreground">
                          <div className="w-1 h-1 rounded-full bg-green-500 mt-1.5 flex-shrink-0"></div>
                          <span className="line-clamp-1">{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Tech Stack */}
                <div className="flex gap-2 flex-wrap mb-4">
                  {project.technologies.slice(0, 5).map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-full text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="px-3 py-1 bg-accent text-muted-foreground rounded-full text-xs font-medium">
                      +{project.technologies.length - 3}
                    </span>
                  )}
                </div>

                {/* Links */}
                <div className="flex gap-3">
                  {project.links?.live && (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium text-sm transition-all hover:shadow-lg hover:scale-105"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  )}
                  {project.links?.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${project.links?.live ? '' : 'flex-1'} flex items-center justify-center gap-2 px-4 py-2 bg-accent hover:bg-accent/80 rounded-lg font-medium text-sm transition-all hover:scale-105`}
                    >
                      <Github size={16} />
                      {!project.links?.live && 'Code'}
                    </a>
                  )}
                  {!project.links?.live && !project.links?.github && (
                    <div className="flex-1 flex items-center justify-center px-4 py-2 bg-accent/50 rounded-lg text-sm text-muted-foreground">
                      Enterprise Project
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Projects Button */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-6 py-3 bg-foreground text-background rounded-lg font-medium hover:scale-105 transition-all"
          >
            View All Projects
            <ArrowRight size={20} />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

// Helper function to get project icon
function getProjectIcon(title: string): string {
  const iconMap: Record<string, string> = {
    'Digital University System': '🎓',
    'Lottery Wheel Website': '🎰',
    'Food Gym': '💪',
    'Financial Audit System': '📊',
    'Financial Document Application System': '📄',
  }
  return iconMap[title] || '💼'
}