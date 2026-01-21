'use client'

import { motion } from 'framer-motion'
import { MapPin, Briefcase, Calendar, Mail } from 'lucide-react'
import { personal, getStatistics, currentEducation } from '@/lib/resume-data'

const quickInfo = [
  { 
    icon: MapPin, 
    label: 'Based in', 
    value: personal.location 
  },
  { 
    icon: Briefcase, 
    label: 'Current Status', 
    value: currentEducation 
      ? `${currentEducation.degree} Student` 
      : personal.title
  },
  { 
    icon: Calendar, 
    label: 'Experience', 
    value: `${getStatistics().yearsOfExperience}+ Years` 
  },
  { 
    icon: Mail, 
    label: 'Email', 
    value: personal.email, 
    href: `mailto:${personal.email}` 
  },
]

export function AboutHero() {
  const stats = getStatistics()
  
  const statsData = [
    { label: 'Years of Experience', value: `${stats.yearsOfExperience}+` },
    { label: 'Projects Completed', value: `${stats.projectCount}+` },
    { label: 'Technologies', value: `${stats.techCount}+` },
    { label: 'Users Served', value: stats.employeesServed },
  ]

  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-accent/50 to-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Image/Visual */}
          <motion.div
            className="order-2 lg:order-1"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative">
              {/* Profile Image Placeholder */}
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-500/10 dark:to-purple-600/10 border-2 border-border overflow-hidden">
                <div className="w-full h-full flex items-center justify-center text-9xl">
                  👨‍💻
                </div>
              </div>
              
              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-500 rounded-full blur-3xl opacity-20"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-purple-600 rounded-full blur-3xl opacity-20"></div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              {statsData.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="p-4 rounded-xl bg-card border border-border text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                >
                  <div className="text-3xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            className="order-1 lg:order-2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-block px-4 py-2 bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-full text-sm font-medium mb-6">
              About Me
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Building Digital Experiences That{' '}
              <br />
              <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
                Make a Difference
              </span>
            </h1>

            <p className="text-lg text-muted-foreground mb-6">
              I'm a passionate software engineer with a love for creating elegant, 
              performant web applications. With over {stats.yearsOfExperience} years of experience, I've helped 
              enterprises build systems that serve thousands of users daily.
            </p>

            <p className="text-lg text-muted-foreground mb-8">
              Currently pursuing my Master's in Information Systems at Northeastern University, 
              I bring a unique blend of enterprise experience and cutting-edge academic knowledge. 
              My journey has taken me from building financial systems in Taiwan to studying 
              advanced technologies in Boston.
            </p>

            {/* Quick Info Cards */}
            <div className="space-y-3">
              {quickInfo.map((info) => (
                <div
                  key={info.label}
                  className="flex items-center gap-3 p-3 rounded-lg bg-accent/50 hover:bg-accent transition-colors"
                >
                  <div className="p-2 rounded-lg bg-primary/10">
                    <info.icon size={20} className="text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm text-muted-foreground">{info.label}</div>
                    {info.href ? (
                      <a
                        href={info.href}
                        className="font-medium hover:text-primary transition-colors"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <div className="font-medium">{info.value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}