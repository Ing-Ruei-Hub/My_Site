'use client'

import { motion } from 'framer-motion'
import { Zap, MessageSquare, Target, GitBranch, Clock, CheckCircle } from 'lucide-react'
import { personal } from '@/lib/resume-data'

const workingStyles = [
  {
    icon: Zap,
    title: 'Enterprise Experience',
    description: 'Built mission-critical systems serving 2000+ employees with high reliability and performance',
  },
  {
    icon: MessageSquare,
    title: 'Cross-Cultural',
    description: 'Bridge Eastern and Western tech perspectives, bringing diverse problem-solving approaches',
  },
  {
    icon: Target,
    title: 'Results-Oriented',
    description: 'Focus on measurable impact: 50-80% efficiency improvements in enterprise processes',
  },
  {
    icon: GitBranch,
    title: 'Team Leadership',
    description: 'Led project coordination and organized large-scale events for 120+ participants',
  },
  {
    icon: Clock,
    title: 'Efficient Delivery',
    description: 'Implemented CI/CD pipelines reducing deployment time by over 50%',
  },
  {
    icon: CheckCircle,
    title: 'Quality-Focused',
    description: 'Achieved 100% user satisfaction through attention to detail and user experience',
  },
]

const techPreferences = [
  {
    category: 'Development Approach',
    items: [
      'Enterprise-grade architecture',
      'CI/CD automation',
      'Code quality and maintainability',
      'Performance optimization',
    ],
  },
  {
    category: 'Technical Stack',
    items: [
      '.NET Core ecosystem',
      'React and modern frontend',
      'Cloud-native applications',
      'Database optimization',
    ],
  },
  {
    category: 'Work Environment',
    items: [
      'Cross-functional collaboration',
      'Continuous learning culture',
      'Innovation-driven projects',
      'International team exposure',
    ],
  },
]

const idealRole = [
  {
    emoji: '🏢',
    title: 'Enterprise Systems',
    description: 'Building scalable systems that serve thousands of users with high reliability',
  },
  {
    emoji: '☁️',
    title: 'Cloud Architecture',
    description: 'Modernizing applications with cloud-native technologies and best practices',
  },
  {
    emoji: '🌍',
    title: 'Global Impact',
    description: 'Working with diverse international teams on products with worldwide reach',
  },
  {
    emoji: '📈',
    title: 'Growth & Learning',
    description: 'Continuous technical challenges and opportunities to expand expertise',
  },
]

export function WorkingStyle() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Working Style</h2>
          <p className="text-lg text-muted-foreground">
            How I work and what I bring to a team
          </p>
        </motion.div>

        {/* Working Style Cards */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ staggerChildren: 0.1 }}
        >
          {workingStyles.map((style, idx) => (
            <motion.div
              key={idx}
              className="p-6 rounded-xl bg-card border border-border hover:shadow-lg transition-all duration-300 group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 * idx }}
            >
              <div className="inline-flex p-3 rounded-lg bg-primary/10 mb-4 group-hover:scale-110 transition-transform">
                <style.icon size={24} className="text-primary" />
              </div>
              <h3 className="font-bold mb-2">{style.title}</h3>
              <p className="text-sm text-muted-foreground">{style.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Technical Preferences */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold mb-8 text-center">How I Work Best</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {techPreferences.map((pref, idx) => (
              <div
                key={idx}
                className="p-6 rounded-xl bg-accent/50 border border-border"
              >
                <h4 className="font-bold mb-4 text-primary">{pref.category}</h4>
                <ul className="space-y-2">
                  {pref.items.map((item, itemIdx) => (
                    <li
                      key={itemIdx}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <CheckCircle size={16} className="text-green-500 mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>

        {/* What I'm Looking For */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold mb-8 text-center">What I'm Looking For</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {idealRole.map((item, idx) => (
              <motion.div
                key={idx}
                className="text-center p-6 rounded-xl bg-card border border-border hover:shadow-lg transition-all duration-300"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.05 * idx }}
              >
                <div className="text-4xl mb-3">{item.emoji}</div>
                <h4 className="font-bold mb-2">{item.title}</h4>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Timeline & Availability */}
          <div className="p-8 rounded-2xl bg-gradient-to-br from-blue-500/10 to-purple-600/10 border border-border mb-8">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold mb-4">Career Timeline & Availability</h3>
              <div className="max-w-3xl mx-auto">
                <div className="grid md:grid-cols-3 gap-6 mb-6">
                  <div className="p-4 rounded-lg bg-card border border-border">
                    <div className="text-sm text-muted-foreground mb-1">Past</div>
                    <div className="font-bold">2021-2024</div>
                    <div className="text-sm">Enterprise Experience</div>
                  </div>
                  <div className="p-4 rounded-lg bg-primary/20 border-2 border-primary">
                    <div className="text-sm text-primary mb-1">Present</div>
                    <div className="font-bold">2025-2027</div>
                    <div className="text-sm">Graduate Studies</div>
                  </div>
                  <div className="p-4 rounded-lg bg-card border border-border">
                    <div className="text-sm text-muted-foreground mb-1">Available</div>
                    <div className="font-bold">May 2027</div>
                    <div className="text-sm">Full-time Ready</div>
                  </div>
                </div>
                <p className="text-muted-foreground">
                  Currently pursuing Master's at Northeastern University while building projects 
                  and staying current with industry trends. Open to internships and discussions 
                  about future opportunities.
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-blue-500/10 to-purple-600/10 border border-border">
            <h3 className="text-2xl font-bold mb-4">Think We'd Be a Good Fit?</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              I bring a unique combination of enterprise experience and cutting-edge academic knowledge. I'm particularly 
              interested in roles that leverage both my full-stack & cloud tech expertise and my passion 
              for building scalable systems.
            </p>
            
            {/* Contact Info */}
            <div className="mt-6 pt-6 border-t border-border">
              <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <span>📧</span>
                  <a href={`mailto:${personal.email}`} className="hover:text-primary transition-colors">
                    {personal.email}
                  </a>
                </div>
                {personal.phone && (
                  <div className="flex items-center gap-2">
                    <span>📱</span>
                    <span>{personal.phone}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}