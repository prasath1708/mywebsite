"use client"

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Code, Lightbulb, Users, ArrowRight } from 'lucide-react'

const skills = [
  'Python',
  'Java',
  'C++',
  'Machine Learning',
  'SQL',
  'MongoDB',
  'Git',
  'Linux/Unix',
]

const values = [
  {
    icon: Code,
    title: 'Clean Code',
    description: 'Writing maintainable, scalable, and efficient code that stands the test of time.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'Always exploring new technologies and approaches to solve complex problems.',
  },
  {
    icon: Users,
    title: 'Collaboration',
    description: 'Working effectively with teams to deliver exceptional user experiences.',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
}

export function AboutPreview() {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="grid gap-12 lg:grid-cols-2 items-center">
        {/* Left Side - Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-6 text-center lg:text-left"
        >
        <motion.div variants={itemVariants}>
          <h3 className="text-2xl font-bold mb-4 text-center lg:text-left">
            Building Intelligent Solutions with Technology
          </h3>
          <p className="text-muted-foreground leading-relaxed text-center lg:text-left">
                             I'm a Computer Science Engineering student at Amrita Vishwa Vidyapeetham with proven 
                 experience in software development, computer networking, and system integration. 
            I specialize in developing scalable solutions and have hands-on experience with the 
            complete product development lifecycle.
          </p>
        </motion.div>

        <motion.div variants={itemVariants}>
          <p className="text-muted-foreground leading-relaxed text-center lg:text-left">
            My expertise spans from machine learning model development (achieving 95% accuracy in 
            medical diagnostics) to 3D simulation and processor design. I'm passionate about 
            bridging healthcare and technology through innovative solutions.
          </p>
        </motion.div>

        {/* Skills */}
        <motion.div variants={itemVariants} className="space-y-3">
          <h4 className="font-semibold text-center lg:text-left">Technologies I work with:</h4>
          <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
            {skills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1 text-sm bg-muted rounded-full border"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="text-center lg:text-left">
          <Link href="/about">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center space-x-2 text-primary hover:text-primary/80 transition-colors"
            >
              <span>Learn more about me</span>
              <ArrowRight className="h-4 w-4" />
            </motion.div>
          </Link>
        </motion.div>
      </motion.div>

      {/* Right Side - Values */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="space-y-6"
      >
        {values.map((value, index) => {
          const Icon = value.icon
          return (
            <motion.div
              key={value.title}
              variants={itemVariants}
              className="flex items-start space-x-4 p-4 rounded-lg hover:bg-muted/50 transition-colors"
            >
              <div className="flex-shrink-0 p-2 bg-primary/10 rounded-lg">
                <Icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold mb-2">{value.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </div>
            </motion.div>
          )
        })}
      </motion.div>
      </div>
    </div>
  )
}