'use client'

import { Mail, Github, Linkedin, Send, MapPin, Phone } from 'lucide-react'
import { motion } from 'framer-motion'
import { personal, social } from '@/lib/resume-data'

const contactMethods = [
  {
    name: 'Email',
    value: personal.email,
    href: `mailto:${personal.email}`,
    icon: Mail,
    color: 'from-blue-500 to-cyan-500',
    description: 'Best way to reach me',
  },
  {
    name: 'GitHub',
    value: '@Ing-Ruei-Hub',
    href: social.github || '#',
    icon: Github,
    color: 'from-gray-700 to-gray-900',
    description: 'Check out my code',
  },
  {
    name: 'LinkedIn',
    value: 'Ing-Ruei Huang',
    href: social.linkedin || '#',
    icon: Linkedin,
    color: 'from-blue-600 to-blue-800',
    description: 'Let\'s connect professionally',
  },
]


export function ContactSection() {
  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-accent/50">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Let's Work Together</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {personal.availability.status === 'available' 
              ? personal.availability.message
              : "I'm always open to discussing new opportunities and interesting projects"}
          </p>
        </motion.div>

        {/* Contact Methods */}
        <motion.div
          className="grid md:grid-cols-3 gap-6 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {contactMethods.map((method) => (
            <a
              key={method.name}
              href={method.href}
              target={method.href.startsWith('http') ? '_blank' : undefined}
              rel={method.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="group p-6 rounded-xl bg-card border border-border hover:shadow-lg transition-all duration-300 hover:scale-105"
            >
              <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${method.color} mb-4 group-hover:scale-110 transition-transform`}>
                <method.icon size={24} className="text-white" />
              </div>
              <h3 className="font-semibold mb-1 group-hover:text-primary transition-colors">
                {method.name}
              </h3>
              <p className="text-sm text-muted-foreground mb-2">{method.value}</p>
              <p className="text-xs text-muted-foreground">{method.description}</p>
            </a>
          ))}
        </motion.div>

        {/* Availability Status */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-card border border-border">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
            <span className="text-sm">
              <span className="font-semibold">Currently:</span>{' '}
              <span className="text-muted-foreground">
                {personal.availability.status === 'available' 
                  ? 'Available for opportunities'
                  : 'Open to discussing projects'}
              </span>
            </span>
          </div>
          <p className="text-sm text-muted-foreground mt-4">
            Average response time: <span className="font-semibold text-foreground">24 hours</span>
          </p>
        </motion.div>

        {/* Call to Action Box */}
        <motion.div
          className="mt-12 p-8 rounded-2xl bg-gradient-to-br from-blue-500/10 to-purple-600/10 border border-border"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">Looking for a Full-Stack Developer?</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              I'm currently pursuing my Master's at Northeastern University and actively seeking full-time opportunities starting May 2027. 
              With 3+ years of experience building enterprise systems, I bring proven expertise in .NET, React, and cloud technologies.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}