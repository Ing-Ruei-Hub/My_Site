'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ExternalLink, Github, ArrowRight } from 'lucide-react'
import { projects } from '@/lib/resume-data'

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

export function ProjectsList() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* All Projects */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={container}
          initial="hidden"
          animate="visible"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={item}
              className="group"
            >
              <Link href={`/projects/${project.id}`}>
                <div className="rounded-xl overflow-hidden bg-card border border-border hover:shadow-xl transition-all duration-300 hover:scale-[1.02] h-full">
                  {/* Project Image/Icon */}
                  <div className="relative h-48 flex items-center justify-center text-6xl bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-500/5 dark:to-purple-600/5 border-b border-border">
                    <span className="relative z-10 text-5xl">{project.icon || '💼'}</span>
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-purple-600/0 group-hover:from-blue-500/10 group-hover:to-purple-600/10 transition-all duration-300"></div>
                  </div>

                  <div className="p-6">
                    {/* Title & Role */}
                    <div className="mb-3">
                      <h3 className="text-xl font-bold mb-1 group-hover:text-primary transition-colors line-clamp-1">
                        {project.title}
                      </h3>
                      <p className="text-xs text-muted-foreground">{project.role}</p>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {project.description}
                    </p>

                    {/* Metrics or Key Achievement */}
                    {project.metrics && project.metrics.length > 0 ? (
                      <div className="mb-4 grid grid-cols-2 gap-2">
                        {project.metrics.slice(0, 2).map((metric, idx) => (
                          <div key={idx} className="text-center p-2 rounded-lg bg-accent">
                            <div className="text-sm font-bold text-green-600 dark:text-green-400">
                              {metric.value}
                            </div>
                            <div className="text-xs text-muted-foreground">{metric.label}</div>
                          </div>
                        ))}
                      </div>
                    ) : project.achievements && project.achievements.length > 0 && (
                      <div className="mb-4">
                        <div className="flex items-start gap-2 text-sm text-muted-foreground">
                          <div className="w-1 h-1 rounded-full bg-green-500 mt-1.5 flex-shrink-0"></div>
                          <span className="line-clamp-1">{project.achievements[0]}</span>
                        </div>
                      </div>
                    )}

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.slice(0, 3).map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-full text-xs font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="px-2 py-1 bg-accent text-muted-foreground rounded-full text-xs font-medium">
                          +{project.technologies.length - 3}
                        </span>
                      )}
                    </div>

                    {/* Quick Links */}
                    <div className="flex gap-2">
                      {project.links?.live && (
                        <div className="flex-1 px-3 py-2 bg-primary/10 text-primary rounded-lg text-xs font-medium text-center">
                          Live Demo
                        </div>
                      )}
                      {project.links?.github && (
                        <div className="flex-1 px-3 py-2 bg-accent text-foreground rounded-lg text-xs font-medium text-center">
                          Code
                        </div>
                      )}
                      {!project.links?.live && !project.links?.github && (
                        <div className="flex-1 px-3 py-2 bg-accent/50 text-muted-foreground rounded-lg text-xs font-medium text-center">
                          Enterprise
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}