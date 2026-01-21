'use client'

import { motion } from 'framer-motion'
import { Briefcase, ExternalLink } from 'lucide-react'
import { experiences, formatDateRange, calculateDuration } from '@/lib/resume-data'

export function Experience() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-accent/50">
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Work Experience</h2>
          <p className="text-lg text-muted-foreground">
            My professional journey and key accomplishments
          </p>
        </motion.div>

        <div className="space-y-6">
          {experiences.map((exp, idx) => (
            <motion.div
              key={exp.id}
              className="p-6 rounded-xl bg-card border border-border hover:shadow-lg transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              {/* Header */}
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                <div>
                  <h4 className="text-xl font-bold mb-1">{exp.position}</h4>
                  {exp.companyUrl ? (
                    <a
                      href={exp.companyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-lg font-medium text-primary hover:underline inline-flex items-center gap-1"
                    >
                      {exp.company}
                      <ExternalLink size={14} />
                    </a>
                  ) : (
                    <div className="text-lg font-medium text-primary">{exp.company}</div>
                  )}
                  
                </div>
                <div className="text-sm text-muted-foreground mt-2 md:mt-0 text-left md:text-right">
                  {exp.location && (
                    <div className="text-sm text-muted-foreground">{exp.location}</div>
                  )}
                </div>
              </div>

              {/* Description */}
              {exp.description && (
                <p className="text-muted-foreground mb-4">{exp.description}</p>
              )}

              {/* Highlights (like honors in education) */}
              {exp.highlights && exp.highlights.length > 0 && (
                <div className="mb-4">
                  <h5 className="font-semibold mb-2 text-sm">Highlights:</h5>
                  <ul className="space-y-2">
                    {exp.highlights.map((highlight, highlightIdx) => (
                      <li
                        key={highlightIdx}
                        className="flex items-center gap-2 text-sm text-muted-foreground"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-yellow-500"></div>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Technologies */}
              {exp.technologies && exp.technologies.length > 0 && (
                <div>
                  <h5 className="font-semibold mb-2 text-sm">Technologies:</h5>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech, techIdx) => (
                      <span
                        key={techIdx}
                        className="px-3 py-1 bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-full text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}

            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}