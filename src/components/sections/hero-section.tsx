'use client'

import Link from 'next/link'
import { Download, Mail, Github, Linkedin, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { personal, social, getStatistics } from '@/lib/resume-data'

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

export function HeroSection() {
  const stats = getStatistics()
  
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left - Text Content */}
          <motion.div 
            className="flex-1 text-center lg:text-left"
            initial="hidden"
            animate="visible"
            transition={{ staggerChildren: 0.1 }}
          >
            {/* Status Badge */}
            {personal.availability.status === 'available' && (
              <motion.div variants={fadeIn} className="inline-block mb-6">
                <span className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/10 text-green-600 dark:text-green-400 rounded-full text-sm font-medium">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                  </span>
                  {personal.availability.message}
                </span>
              </motion.div>
            )}

            {/* Main Heading */}
            <motion.h1 
              variants={fadeIn}
              className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6"
            >
              Hi, I'm{' '}
              <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
                Rex
              </span>
            </motion.h1>

            <motion.h2 
              variants={fadeIn}
              className="text-3xl md:text-4xl font-bold mb-4 text-foreground/90"
            >
              {personal.title}
            </motion.h2>

            {/* Tech Stack */}
            <motion.p 
              variants={fadeIn}
              className="text-xl mb-4 text-muted-foreground"
            >
              .NET • React • TypeScript • Cloud Technologies
            </motion.p>

            {/* Description */}
            <motion.p 
              variants={fadeIn}
              className="text-lg mb-8 max-w-2xl mx-auto lg:mx-0 text-muted-foreground"
            >
              {stats.yearsOfExperience}+ years {personal.summary}
            </motion.p>

            {/* Quick Stats */}
            <motion.div 
              variants={fadeIn}
              className="grid grid-cols-3 gap-4 mb-8 max-w-xl mx-auto lg:mx-0"
            >
              <div className="text-center p-4 rounded-lg bg-accent/50">
                <div className="text-2xl font-bold text-primary">{stats.yearsOfExperience}+</div>
                <div className="text-xs text-muted-foreground">Years Exp</div>
              </div>
              <div className="text-center p-4 rounded-lg bg-accent/50">
                <div className="text-2xl font-bold text-primary">{stats.projectCount}+</div>
                <div className="text-xs text-muted-foreground">Projects</div>
              </div>
              <div className="text-center p-4 rounded-lg bg-accent/50">
                <div className="text-2xl font-bold text-primary">2000+</div>
                <div className="text-xs text-muted-foreground">Users Served</div>
              </div>
            </motion.div>

            {/* Social Links */}
            <motion.div 
              variants={fadeIn}
              className="flex gap-4 justify-center lg:justify-start"
            >
              {social.github && (
                <a
                  href={social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-lg bg-accent hover:bg-accent/80 transition-all hover:scale-110"
                  aria-label="GitHub"
                >
                  <Github size={24} />
                </a>
              )}
              {social.linkedin && (
                <a
                  href={social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-lg bg-accent hover:bg-accent/80 transition-all hover:scale-110"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={24} />
                </a>
              )}
              <a
                href={`mailto:${personal.email}`}
                className="p-3 rounded-lg bg-accent hover:bg-accent/80 transition-all hover:scale-110"
                aria-label="Email"
              >
                <Mail size={24} />
              </a>
            </motion.div>
          </motion.div>

          {/* Right - Visual Element */}
          <motion.div 
            className="flex-1 flex justify-center lg:justify-end"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="relative">
              {/* Main Circle */}
              <div className="relative w-80 h-80 md:w-96 md:h-96">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-600/20 blur-3xl"></div>
                <div className="relative w-full h-full rounded-full bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-500/10 dark:to-purple-600/10 flex items-center justify-center border border-border">
                  <div className="w-[90%] h-[90%] rounded-full bg-background flex items-center justify-center text-8xl">
                    👨‍💻
                  </div>
                </div>
              </div>

              {/* Floating Tech Badges */}
              <motion.div
                className="absolute -top-4 -right-4 px-4 py-2 bg-blue-500 text-white rounded-lg shadow-lg font-medium text-sm"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                .NET Core
              </motion.div>
              <motion.div
                className="absolute -bottom-4 -left-4 px-4 py-2 bg-purple-600 text-white rounded-lg shadow-lg font-medium text-sm"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              >
                React
              </motion.div>
              <motion.div
                className="absolute top-1/2 -right-8 px-4 py-2 bg-green-500 text-white rounded-lg shadow-lg font-medium text-sm"
                animate={{ x: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              >
                TypeScript
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          className="mt-20 flex justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <div className="flex flex-col items-center gap-2 text-muted-foreground">
            <span className="text-sm">Scroll to explore</span>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowRight size={20} className="rotate-90" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}