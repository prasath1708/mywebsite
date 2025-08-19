"use client"

import { motion } from 'framer-motion'
import { Code, Lightbulb, Users, Award, BookOpen, Coffee, Music, Camera, Heart, Plane, Download } from 'lucide-react'

const skills = [
  {
    category: 'Programming Languages',
    technologies: ['Python', 'Java', 'C++', 'SQL'],
  },
  {
    category: 'Machine Learning & AI',
    technologies: ['ResNet-50', 'XGBoost', 'Deep Learning', 'Medical Data Analysis'],
  },
  {
    category: 'Development & Tools',
    technologies: ['Git', 'CI/CD', 'Linux/Unix', 'MongoDB', 'Cassandra', 'Agile'],
  },
  {
    category: 'Specialized Skills',
    technologies: ['Unreal Engine', 'Blender', '3D Modeling', 'Digital Logic Design', 'CCNA'],
  },
]

const experience = [
  {
    title: 'B.Tech Computer Science and Engineering',
    company: 'Amrita Vishwa Vidyapeetham',
    period: '2022 - Present',
    description: 'Currently pursuing Computer Science Engineering with CGPA 7.7. Focusing on Machine Learning, Software Development, and System Integration with hands-on project experience.',
  },
  {
    title: 'Higher Secondary Education (CBSE)',
    company: 'The Velammal International School',
    period: '2020 - 2022',
    description: 'Completed higher secondary education with 87.4% marks. Built strong foundation in Mathematics, Physics, and Computer Science.',
  },

]

const achievements = [
  {
    icon: Award,
    title: 'Hardware Hackathon Finalist',
    description: 'Finalist at Ingenium Pragyan Hardware Hackathon at NIT Trichy 2024, demonstrating excellence in hardware design.',
  },
  {
    icon: BookOpen,
    title: 'CCNA Certified Professional',
    description: 'Completed multiple CCNA certifications including Enterprise Networking, Security, Automation, and Wireless Essentials.',
  },
  {
    icon: Users,
    title: 'Machine Learning Specialist',
    description: 'Achieved 95% accuracy in early gastric cancer detection using advanced ML techniques and ensemble learning.',
  },
]

const interests = [
  { icon: Code, name: 'Machine Learning' },
  { icon: Lightbulb, name: 'Hardware Design' },
  { icon: Heart, name: 'Healthcare Innovation' },
  { icon: Plane, name: 'Aviation Technology' },
  { icon: BookOpen, name: 'Medical Technology' },
  { icon: Camera, name: '3D Modeling' },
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

export default function AboutPage() {
  return (
    <div className="min-h-screen py-12">
      <div className="container px-4 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-center">About Me</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-center">
            Get to know more about my journey, skills, and what drives me as a developer.
          </p>
        </motion.div>

        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-20"
        >
          <div className="grid gap-12 lg:grid-cols-2 items-center max-w-7xl mx-auto">
        
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-center lg:text-left">Building Intelligent Solutions</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed text-center lg:text-left">
              <p>
                Hi! I'm Mohan Prasath S, a Computer Science Engineering student at Amrita Vishwa Vidyapeetham 
                with proven experience in software development, computer networking, and system integration. 
                I specialize in developing scalable solutions with hands-on experience in the complete product 
                development lifecycle.
              </p>
              <p>
                                     My expertise spans from machine learning model development (achieving 95% accuracy in medical 
                     diagnostics) to immersive 3D simulation and digital processor design. Currently, I'm developing 
                     a lightweight custom operating system for Raspberry Pi. I'm passionate about bridging healthcare 
                     and technology through innovative solutions that make a real difference.
              </p>
              <p>
                With multiple CCNA certifications and recognition as a finalist in prestigious hardware hackathons, 
                I bring both theoretical knowledge and practical implementation skills to every project I undertake.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 p-8">
              <div className="w-full h-full rounded-xl bg-muted/50 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center">
                    <Code className="h-12 w-12 text-primary" />
                  </div>
                  <p className="text-sm text-muted-foreground">Profile Photo Coming Soon</p>
                </div>
              </div>
            </div>
          </div>
          </div>
        </motion.div>

        {/* Skills */}
        <motion.section
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-20"
        >
          <motion.h2 
            variants={itemVariants}
            className="text-3xl font-bold text-center mb-12"
          >
            Skills & Technologies
          </motion.h2>
          
          <div className="max-w-7xl mx-auto">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {skills.map((skillGroup) => (
                <motion.div
                  key={skillGroup.category}
                  variants={itemVariants}
                  className="space-y-4"
                >
                <h3 className="text-xl font-semibold text-center">{skillGroup.category}</h3>
                <div className="grid gap-2">
                  {skillGroup.technologies.map((tech) => (
                    <div
                      key={tech}
                      className="p-3 text-center bg-muted rounded-lg border hover:bg-accent transition-colors"
                    >
                      {tech}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
            </div>
          </div>
        </motion.section>

        {/* Experience */}
        <motion.section
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-20"
        >
          <motion.h2 
            variants={itemVariants}
            className="text-3xl font-bold text-center mb-12"
          >
            Education & Experience
          </motion.h2>
          
          <div className="max-w-3xl mx-auto space-y-8">
            {experience.map((job, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="relative pl-8 pb-8 border-l-2 border-muted last:border-l-0 last:pb-0"
              >
                <div className="absolute -left-2 top-0 w-4 h-4 bg-primary rounded-full" />
                <div className="space-y-2">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                    <h3 className="text-xl font-semibold">{job.title}</h3>
                    <span className="text-sm text-muted-foreground">{job.period}</span>
                  </div>
                  <p className="font-medium text-primary">{job.company}</p>
                  <p className="text-muted-foreground leading-relaxed">{job.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Achievements */}
        <motion.section
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-20"
        >
          <motion.h2 
            variants={itemVariants}
            className="text-3xl font-bold text-center mb-12"
          >
            Achievements
          </motion.h2>
          
          <div className="max-w-6xl mx-auto">
            <div className="grid gap-8 md:grid-cols-3">
              {achievements.map((achievement, index) => {
              const Icon = achievement.icon
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="text-center space-y-4 p-6 rounded-lg border hover:bg-muted/50 transition-colors"
                >
                  <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">{achievement.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{achievement.description}</p>
                </motion.div>
              )
            })}
            </div>
          </div>
        </motion.section>

        {/* Interests */}
        <motion.section
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-20"
        >
          <motion.h2 
            variants={itemVariants}
            className="text-3xl font-bold text-center mb-12"
          >
            My Interests
          </motion.h2>
          
          <div className="max-w-5xl mx-auto">
            <div className="flex flex-wrap justify-center gap-6">
              {interests.map((interest, index) => {
              const Icon = interest.icon
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center space-x-3 p-4 bg-muted rounded-full border hover:bg-accent transition-colors"
                >
                  <Icon className="h-5 w-5 text-primary" />
                  <span className="font-medium">{interest.name}</span>
                </motion.div>
              )
            })}
            </div>
          </div>
        </motion.section>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center bg-muted/30 rounded-2xl p-12"
        >
          <h2 className="text-3xl font-bold mb-4 text-center">Let's work together</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto text-center">
            I'm always excited about new opportunities and interesting projects. 
            Whether you have a project in mind or just want to connect, I'd love to hear from you.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.a
              href="/contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center space-x-2 bg-primary text-primary-foreground px-8 py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors"
            >
              <span>Get in touch</span>
            </motion.a>
            <motion.a
              href="/MohanPrasathS_Resume.pdf"
              download="MohanPrasathS_Resume.pdf"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center space-x-2 border border-border px-8 py-3 rounded-lg font-medium hover:bg-accent transition-colors"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </div>
  )
}