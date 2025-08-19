"use client"

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Code, Lightbulb, Users, ChevronDown } from 'lucide-react'
import { HeroSection } from '@/components/hero-section'
import { AboutPreview } from '@/components/about-preview'
import { FeaturedProjects } from '@/components/featured-projects'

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

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection />

      {/* About Preview */}
      <section className="py-20 bg-muted/30">
        <div className="container px-4 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.h2 
              variants={itemVariants}
              className="text-3xl md:text-4xl font-bold mb-4 text-center"
            >
              About Me
            </motion.h2>
            <motion.p 
              variants={itemVariants}
              className="text-lg text-muted-foreground max-w-2xl mx-auto text-center"
            >
              Computer Science Engineering student with expertise in Machine Learning and Full-Stack Development
            </motion.p>
          </motion.div>
          <AboutPreview />
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20">
        <div className="container px-4 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.h2 
              variants={itemVariants}
              className="text-3xl md:text-4xl font-bold mb-4 text-center"
            >
              Featured Projects
            </motion.h2>
            <motion.p 
              variants={itemVariants}
              className="text-lg text-muted-foreground max-w-2xl mx-auto text-center"
            >
              Some of my completed projects and current ongoing work, including my latest custom OS development
            </motion.p>
          </motion.div>
          <FeaturedProjects />
        </div>
      </section>



      {/* CTA Section */}
      <section className="py-20">
        <div className="container px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
              Let's Work Together
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto text-center">
              I'm always interested in hearing about new opportunities and projects. 
              Let's connect and see how we can collaborate.
            </p>
            <Link href="/contact">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center space-x-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors"
              >
                <span>Get In Touch</span>
                <ArrowRight className="h-4 w-4" />
              </motion.div>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}