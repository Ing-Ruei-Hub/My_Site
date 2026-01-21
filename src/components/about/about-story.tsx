'use client'

import { motion } from 'framer-motion'
import { Code2, Lightbulb, Target, Users } from 'lucide-react'

const values = [
  {
    icon: Code2,
    title: 'Clean Code',
    description: 'Writing maintainable, scalable code that reduces technical debt and improves team productivity.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'Implementing CI/CD pipelines and modern architectures that transform legacy systems into cloud-ready applications.',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: Target,
    title: 'Results-Driven',
    description: 'Delivered systems serving 2000+ employees with measurable impact: 50-80% time reduction in critical processes.',
    color: 'from-orange-500 to-red-500',
  },
  {
    icon: Users,
    title: 'Collaboration',
    description: 'Led cross-functional teams and mentored developers, fostering knowledge sharing and team growth.',
    color: 'from-green-500 to-emerald-500',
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
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

export function AboutStory() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Core Values */}
        <div className="mb-8">
          <motion.h2
            className="text-3xl md:text-4xl font-bold mb-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            What Drives Me
          </motion.h2>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {values.map((value) => (
              <motion.div
                key={value.title}
                variants={item}
                className="p-6 rounded-xl bg-card border border-border hover:shadow-lg transition-all duration-300 group"
              >
                <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${value.color} mb-4 group-hover:scale-110 transition-transform`}>
                  <value.icon size={24} className="text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Fun Facts */}
        <motion.div
          className="mt-16 p-8 rounded-2xl bg-gradient-to-br from-blue-500/10 to-purple-600/10 border border-border"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="text-2xl font-bold mb-6 text-center">When I'm Not Coding</h3>
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-4xl mb-2">🎓</div>
              <div className="font-medium mb-1">Continuous Learning</div>
              <div className="text-sm text-muted-foreground">Exploring new technologies and system design patterns</div>
            </div>
            <div>
              <div className="text-4xl mb-2">🌏</div>
              <div className="font-medium mb-1">Cultural Exchange</div>
              <div className="text-sm text-muted-foreground">Bridging Eastern and Western tech cultures</div>
            </div>
            <div>
              <div className="text-4xl mb-2">🏗️</div>
              <div className="font-medium mb-1">Side Projects</div>
              <div className="text-sm text-muted-foreground">Building tools that solve everyday problems</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}