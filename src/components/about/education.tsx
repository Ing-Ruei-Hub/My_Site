'use client'

import { motion } from 'framer-motion'
import { GraduationCap, Award, BookOpen } from 'lucide-react'
import { education, certifications, formatEducationPeriod, isCurrentlyStudying, formatDateRange } from '@/lib/resume-data'

const continuousLearning = [
  {
    title: 'Academic Excellence',
    description: 'Pursuing advanced coursework in Data Science and Application Engineering',
    icon: '🎓',
  },
  {
    title: 'Hands-on Projects',
    description: 'Building real-world applications while studying at Northeastern',
    icon: '💻',
  },
  {
    title: 'Cross-cultural Experience',
    description: 'Bridging Eastern and Western tech perspectives and methodologies',
    icon: '🌍',
  },
]

export function Education() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Education & Learning</h2>
          <p className="text-lg text-muted-foreground">
            Academic foundation and continuous learning journey
          </p>
        </motion.div>

        {/* Formal Education */}
        <motion.div
          className="mb-12 space-y-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <GraduationCap className="text-primary" />
            Formal Education
          </h3>
          
          {education.map((edu, idx) => {
            const isCurrent = isCurrentlyStudying(edu.endDate)
            
            return (
              <div
                key={edu.id}
                className={`p-6 rounded-xl bg-card border border-border hover:shadow-lg transition-all duration-300 ${
                  isCurrent ? 'ring-2 ring-primary/50' : ''
                }`}
              >
                {isCurrent && (
                  <div className="inline-block px-3 py-1 bg-green-500/10 text-green-600 dark:text-green-400 rounded-full text-xs font-medium mb-3">
                    Currently Status
                  </div>
                )}
                
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div>
                    <h4 className="text-xl font-bold mb-1">
                      {edu.degree}
                      {edu.field && ` in ${edu.field}`}
                    </h4>
                    <div className="text-lg font-medium text-primary">{edu.school}</div>
                    
                  </div>
                  <div className="text-sm text-muted-foreground mt-2 md:mt-0 text-left md:text-right">
                  {edu.location && (
                      <div className="text-sm text-muted-foreground">{edu.location}</div>
                    )}
                </div>
                </div>

                {/* Relevant Coursework */}
                {edu.courses && edu.courses.length > 0 && (
                  <div className="mb-4">
                    <h5 className="font-semibold mb-2 text-sm">Relevant Coursework:</h5>
                    <div className="flex flex-wrap gap-2">
                      {edu.courses.map((course, courseIdx) => (
                        <span
                          key={courseIdx}
                          className="px-3 py-1 bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-full text-xs"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Honors & Achievements */}
                {edu.honors && edu.honors.length > 0 && (
                  <div className="mb-4">
                    <h5 className="font-semibold mb-2 text-sm">Honors & Achievements:</h5>
                    <ul className="space-y-2">
                      {edu.honors.map((honor, honorIdx) => (
                        <li
                          key={honorIdx}
                          className="flex items-center gap-2 text-sm text-muted-foreground"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-yellow-500"></div>
                          {honor}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Activities */}
                {edu.activities && edu.activities.length > 0 && (
                  <div>
                    <h5 className="font-semibold mb-2 text-sm">Leadership & Activities:</h5>
                    <ul className="space-y-2">
                      {edu.activities.map((activity, activityIdx) => (
                        <li
                          key={activityIdx}
                          className="flex items-center gap-2 text-sm text-muted-foreground"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                          {activity}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* GPA if available */}
                {edu.gpa && (
                  <div className="mt-4 pt-4 border-t border-border">
                    <span className="text-sm text-muted-foreground">GPA: </span>
                    <span className="text-sm font-semibold">{edu.gpa}</span>
                  </div>
                )}
              </div>
            )
          })}
        </motion.div>

        {/* Certifications */}
        {certifications.length > 0 && (
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Award className="text-primary" />
              Certifications
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              {certifications.map((cert, idx) => (
                <div
                  key={cert.id}
                  className="p-6 rounded-xl bg-card border border-border hover:shadow-lg transition-all duration-300 hover:scale-105"
                >
                  <div className="text-4xl mb-4">🏆</div>
                  <h4 className="font-bold mb-2">{cert.name}</h4>
                  <div className="text-sm text-muted-foreground mb-1">{cert.issuer}</div>
                  <div className="text-sm text-primary font-medium">{cert.date}</div>
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-blue-500 hover:underline mt-2 inline-block"
                    >
                      View Credential
                    </a>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Continuous Learning */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <BookOpen className="text-primary" />
            Continuous Learning
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {continuousLearning.map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-xl bg-gradient-to-br from-blue-500/5 to-purple-600/5 border border-border"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h4 className="font-bold mb-2">{item.title}</h4>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Learning Philosophy */}
        <motion.div
          className="mt-12 p-8 rounded-2xl bg-gradient-to-br from-blue-500/10 to-purple-600/10 border border-border"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <h3 className="text-2xl font-bold mb-4 text-center">My Learning Philosophy</h3>
          <p className="text-center text-muted-foreground max-w-2xl mx-auto">
            I believe in the power of combining academic rigor with practical experience. 
            My journey from building enterprise systems in Taiwan to studying advanced technologies 
            at Northeastern has taught me that the best learning happens when theory meets practice. 
            I'm committed to staying curious, embracing challenges, and continuously evolving as 
            a software engineer.
          </p>
        </motion.div>
      </div>
    </section>
  )
}