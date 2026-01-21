'use client'

import { Code2, Database, Cloud, Wrench, Layers } from 'lucide-react'
import { motion } from 'framer-motion'
import { skills } from '@/lib/resume-data'

// Icon mapping for different skill categories
const iconMap: Record<string, any> = {
  'Programming Languages': Code2,
  'Frontend': Layers,
  'Backend': Database,
  'Database': Database,
  'Cloud & DevOps': Cloud,
  'default': Wrench,
}

// Color mapping for different skill categories
const colorMap: Record<string, string> = {
  'Programming Languages': 'from-blue-500 to-cyan-500',
  'Frontend': 'from-purple-500 to-pink-500',
  'Backend': 'from-green-500 to-emerald-500',
  'Database': 'from-orange-500 to-red-500',
  'Cloud & DevOps': 'from-indigo-500 to-blue-500',
  'default': 'from-gray-500 to-slate-500',
}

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

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Technical Skills</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {skills.map((skill, idx) => {
            const Icon = iconMap[skill.category] || iconMap.default
            const color = colorMap[skill.category] || colorMap.default
            
            return (
              <motion.div
                key={skill.category}
                variants={item}
                className="group p-6 rounded-xl bg-card border border-border hover:shadow-lg transition-all duration-300"
              >
                {/* Icon with Gradient Background */}
                
                <div className="flex items-center gap-3 mb-4">
                  <div className={`flex-shrink-0 p-3 rounded-lg bg-gradient-to-br ${color} group-hover:scale-110 transition-transform`}>
                    <Icon size={28} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold">{skill.category}</h3>
                </div>
                
                {/* Skills List */}
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item, itemIdx) => (
                    <span
                      key={itemIdx}
                      className="px-3 py-1 bg-accent hover:bg-accent/80 rounded-full text-sm transition-colors cursor-default"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Key Highlights */}
        <motion.div
          className="mt-16 p-8 rounded-2xl bg-gradient-to-br from-blue-500/10 to-purple-600/10 border border-border"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="text-2xl font-bold mb-6 text-center">Core Expertise</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-4xl mb-3">⚡</div>
              <h4 className="font-semibold mb-2">Full-Stack Development</h4>
              <p className="text-sm text-muted-foreground">
                Expert in building end-to-end solutions with .NET and React
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">☁️</div>
              <h4 className="font-semibold mb-2">Cloud & DevOps</h4>
              <p className="text-sm text-muted-foreground">
                Experience with CI/CD pipelines and cloud deployment
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">🏢</div>
              <h4 className="font-semibold mb-2">Enterprise Systems</h4>
              <p className="text-sm text-muted-foreground">
                Built systems serving 2000+ employees with high reliability
              </p>
            </div>
          </div>
        </motion.div>

        {/* Always Learning Section */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <p className="text-muted-foreground mb-4">
            Always learning and exploring new technologies
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {['System Design', 'Microservices', 'GraphQL', 'Kubernetes'].map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 bg-accent rounded-full text-sm font-medium hover:bg-accent/80 transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}