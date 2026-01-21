'use client'

import { motion } from 'framer-motion'
import { Trophy, TrendingUp, Users, Star, Award, Zap } from 'lucide-react'
import { getStatistics } from '@/lib/resume-data'

const achievements = [
  {
    icon: TrendingUp,
    title: 'Efficiency Champion',
    description: 'Reduced audit processing time by 50-80% through system digitization',
    date: '2023',
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: Zap,
    title: 'CI/CD Implementation',
    description: 'Deployed automated pipeline reducing deployment time by 50%+',
    date: '2023',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Star,
    title: 'Cloud Transformation',
    description: 'Selected for key company initiative in cloud transformation plan',
    date: '2024',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: Award,
    title: 'Project Excellence',
    description: 'Honorable Mention in Graduation Project Competition for Food Gym app',
    date: '2021',
    color: 'from-yellow-500 to-orange-500',
  },
  {
    icon: Users,
    title: 'Team Leadership',
    description: 'Led project coordination for Digital University System development',
    date: '2025',
    color: 'from-indigo-500 to-blue-500',
  },
  {
    icon: Trophy,
    title: 'User Satisfaction',
    description: 'Achieved 100% user satisfaction in Lottery Wheel testing phase',
    date: '2025',
    color: 'from-red-500 to-pink-500',
  },
]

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
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1 },
}

export function Achievements() {
  const stats = getStatistics()

  const metrics = [
    { value: `${stats.yearsOfExperience}+`, label: 'Years Experience', icon: '⏱️' },
    { value: `${stats.projectCount}+`, label: 'Projects Built', icon: '🚀' },
    { value: stats.employeesServed, label: 'Users Served', icon: '👥' },
    { value: `${stats.techCount}+`, label: 'Technologies', icon: '🛠️' },
    { value: '50-80%', label: 'Time Reduction', icon: '⚡' },
    { value: '100%', label: 'User Satisfaction', icon: '⭐' },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-accent/50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Achievements & Impact</h2>
          <p className="text-lg text-muted-foreground">
            Measurable contributions and recognition throughout my career
          </p>
        </motion.div>

        {/* Achievement Cards */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {achievements.map((achievement, idx) => (
            <motion.div
              key={idx}
              variants={item}
              className="group p-6 rounded-xl bg-card border border-border hover:shadow-xl transition-all duration-300"
            >
              <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${achievement.color} mb-4 group-hover:scale-110 transition-transform`}>
                <achievement.icon size={24} className="text-white" />
              </div>
              <div className="text-sm text-primary font-medium mb-2">{achievement.date}</div>
              <h3 className="font-bold mb-2">{achievement.title}</h3>
              <p className="text-sm text-muted-foreground">{achievement.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Metrics Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="text-2xl font-bold mb-8 text-center">By The Numbers</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {metrics.map((metric, idx) => (
              <motion.div
                key={idx}
                className="text-center p-6 rounded-xl bg-card border border-border hover:shadow-lg transition-all duration-300 hover:scale-105"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.05 * idx }}
              >
                <div className="text-3xl mb-2">{metric.icon}</div>
                <div className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent mb-1">
                  {metric.value}
                </div>
                <div className="text-sm text-muted-foreground">{metric.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Key Highlights Section */}
        <motion.div
          className="mt-16 grid md:grid-cols-2 gap-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          {/* Enterprise Impact */}
          <div className="p-8 rounded-2xl bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-border">
            <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <TrendingUp className="text-blue-500" />
              Enterprise Impact
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <span className="text-muted-foreground">
                  Built Financial Audit System digitizing processes for enterprise operations
                </span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <span className="text-muted-foreground">
                  Optimized shareholding systems serving financial holding, life insurance, and banking divisions
                </span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <span className="text-muted-foreground">
                  Administered attendance management system supporting 1000+ daily users
                </span>
              </li>
            </ul>
          </div>

          {/* Technical Excellence */}
          <div className="p-8 rounded-2xl bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-border">
            <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <Zap className="text-purple-500" />
              Technical Excellence
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                <span className="text-muted-foreground">
                  Implemented CI/CD automated deployment achieving end-to-end automation
                </span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                <span className="text-muted-foreground">
                  Developed with modern tech stack: .NET Core 8, ReactJS, TypeScript
                </span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                <span className="text-muted-foreground">
                  Built systems with focus on scalability, maintainability, and performance
                </span>
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Recognition Quote */}
        <motion.div
          className="mt-16 p-8 rounded-2xl bg-gradient-to-br from-blue-500/10 to-purple-600/10 border border-border"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <div className="max-w-3xl mx-auto text-center">
            <div className="text-5xl mb-4">💡</div>
            <blockquote className="text-lg italic text-muted-foreground mb-4">
              "The Financial Document Application System Rex developed was selected as a key 
              initiative for our company's cloud transformation plan due to its enhanced user 
              experience and system intuitiveness."
            </blockquote>
            <div className="font-semibold">— Shin Kong Life Insurance</div>
            <div className="text-sm text-muted-foreground">Enterprise Recognition</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}