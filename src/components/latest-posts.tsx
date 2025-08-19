"use client"

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Calendar, Clock } from 'lucide-react'
import { formatDate, readingTime } from '@/lib/utils'

const posts = [
  {
    id: 1,
    title: 'Building Machine Learning Models for Medical Diagnosis',
    excerpt: 'A deep dive into developing accurate ML models for early disease detection using ensemble learning techniques.',
    content: `Exploring the challenges and solutions in building medical diagnostic systems. Learn how combining multiple models can achieve remarkable accuracy in early detection systems.`,
    date: '2024-01-15',
    slug: 'machine-learning-medical-diagnosis',
    category: 'Machine Learning',
    readTime: '8 min read',
  },
  {
    id: 2,
    title: 'Creating Immersive 3D Medical Simulations',
    excerpt: 'How to develop realistic surgical training simulations using Unreal Engine and Blender for medical education.',
    content: `Step-by-step guide to creating medical simulation environments that bridge the gap between traditional learning and hands-on practice.`,
    date: '2024-01-10',
    slug: '3d-medical-simulations',
    category: 'Simulation',
    readTime: '6 min read',
  },
  {
    id: 3,
    title: 'Understanding Digital Logic and Processor Design',
    excerpt: 'Exploring the fundamentals of computer architecture through hands-on processor design using digital circuits.',
    content: `Learn the basics of computer architecture by building an 8-bit processor from scratch using digital logic gates and sequential circuits.`,
    date: '2024-01-05',
    slug: 'digital-logic-processor-design',
    category: 'Hardware',
    readTime: '10 min read',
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

export function LatestPosts() {
  return (
    <div className="space-y-8">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
      >
        {posts.map((post) => (
          <motion.article
            key={post.id}
            variants={itemVariants}
            whileHover={{ y: -5 }}
            className="group rounded-lg border bg-card p-6 hover:shadow-lg transition-all duration-300"
          >
            {/* Category */}
            <div className="mb-3">
              <span className="inline-block px-2 py-1 text-xs font-medium bg-primary/10 text-primary rounded">
                {post.category}
              </span>
            </div>

            {/* Title */}
            <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors line-clamp-2">
              <Link href={`/blog/${post.slug}`}>
                {post.title}
              </Link>
            </h3>

            {/* Excerpt */}
            <p className="text-muted-foreground text-sm mb-4 leading-relaxed line-clamp-3">
              {post.excerpt}
            </p>

            {/* Meta */}
            <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1">
                  <Calendar className="h-3 w-3" />
                  <span>{formatDate(post.date)}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="h-3 w-3" />
                  <span>{post.readTime}</span>
                </div>
              </div>
            </div>

            {/* Read More */}
            <Link href={`/blog/${post.slug}`}>
              <motion.div
                whileHover={{ x: 5 }}
                className="inline-flex items-center space-x-2 text-sm text-primary hover:text-primary/80 transition-colors"
              >
                <span>Read more</span>
                <ArrowRight className="h-3 w-3" />
              </motion.div>
            </Link>
          </motion.article>
        ))}
      </motion.div>

      {/* View All Posts */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="text-center"
      >
        <Link href="/blog">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center space-x-2 text-primary hover:text-primary/80 transition-colors"
          >
            <span>View all posts</span>
            <ArrowRight className="h-4 w-4" />
          </motion.div>
        </Link>
      </motion.div>
    </div>
  )
}