"use client";

import { motion } from 'framer-motion'
import { ExternalLink, Github, Filter, Search } from 'lucide-react'

const projects = [
  {
    id: 1,
    title: 'Early Gastric Cancer Risk Prediction Using Machine Learning',
    description: 'Built a multi-modal diagnostic system combining ResNet-50 and XGBoost, achieving 95% accuracy in early-stage gastric cancer detection.',
    longDescription: 'This comprehensive medical AI system integrates 245K+ images and clinical data from 2,029 patients for enhanced prediction reliability. Applied stacked ensemble learning to improve robustness against incomplete or noisy inputs, significantly improving potential for early intervention in gastric cancer and reducing diagnostic delays.',
    // Using CSS gradient instead of external image
    technologies: ['Python', 'ResNet-50', 'XGBoost', 'Deep Learning', 'Medical Data Analysis', 'Ensemble Learning'],
    github: 'https://github.com/prasath1708/gastric_cancer',
    demo: null,
    category: 'Machine Learning',
    featured: true,
    status: 'Completed',
  },
  {
    id: 2,
    title: 'Surgical Separation Simulation of Conjoined Twins',
    description: 'Developed an immersive surgical training tool using Unreal Engine to simulate real operating room scenarios.',
    longDescription: 'Created 3D anatomical models of conjoined organs in Blender for realistic visualization and enabled interactive procedures to support medical education and presurgical planning. Applied 3D modeling and real-time rendering to bridge healthcare and simulation technology.',
    // Using CSS gradient instead of external image
    technologies: ['Unreal Engine', 'Blender', '3D Modeling', 'Medical Simulation', 'Real-time Rendering'],
    github: null,
    demo: null,
    category: 'Simulation',
    featured: true,
    status: 'Completed',
  },
  {
    id: 3,
    title: '8-bit Processor Design Using Logic Gates and Digital Circuits',
    description: 'Built an 8-bit processor in Digital software with custom logic circuits for arithmetic and logical operations.',
    longDescription: 'Designed ALU, control unit, and data path using basic gates and sequential logic. Simulated full instruction execution in a visual environment, demonstrating comprehensive understanding of computer architecture and digital circuit design principles.',
    // Using CSS gradient instead of external image
    technologies: ['Digital Logic', 'ALU Design', 'Control Unit', 'Sequential Logic', 'Digital Software'],
    github: null,
    demo: null,
    category: 'Hardware',
    featured: true,
    status: 'Completed',
  },
  {
    id: 4,
    title: 'Lightweight Custom OS for Raspberry Pi',
    description: 'Currently developing a minimal, custom operating system designed specifically for Raspberry Pi with optimized performance and resource management.',
    longDescription: 'Building a from-scratch operating system using C and assembly language, focusing on minimal resource usage and maximum performance. The OS includes custom bootloader, kernel development, memory management, and hardware abstraction layers. Designed for embedded applications requiring real-time performance and efficient resource utilization.',
    // Using CSS gradient instead of external image
    technologies: ['C', 'Assembly', 'ARM Architecture', 'Bootloader', 'Kernel Development', 'Raspberry Pi', 'Embedded Systems'],
    github: null,
    demo: null,
    category: 'Operating Systems',
    featured: true,
    status: 'In Progress',
  },
];

const categories = ['All', 'Machine Learning', 'Simulation', 'Hardware', 'Operating Systems'];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

export default function ProjectsPage() {
  const featuredProjects = projects.filter(project => project.featured);

  return (
    <div className="min-h-screen py-12">
      <div className="container px-4 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-center">Projects</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-center">
            A collection of completed and ongoing projects showcasing my expertise in Machine Learning,
            Medical Technology, Hardware Design, and Operating Systems. Each project represents innovation 
            and real-world problem solving.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              className="px-4 py-2 text-sm font-medium bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Projects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16"
        >
          <h2 className="text-2xl font-bold mb-8 text-center">My Projects</h2>
          <div className="grid gap-8 lg:grid-cols-2">
            {featuredProjects.map((project) => (
              <motion.div
                key={project.id}
                whileHover={{ y: -5 }}
                className="group rounded-lg border bg-card overflow-hidden hover:shadow-lg transition-all duration-300"
              >
                <div className="relative overflow-hidden">
                  <div 
                    className={`w-full h-64 transition-transform duration-300 group-hover:scale-105 flex items-center justify-center text-white font-bold text-xl ${
                      project.id === 1 ? 'bg-gradient-to-br from-blue-500 to-blue-700' :
                      project.id === 2 ? 'bg-gradient-to-br from-green-500 to-green-700' :
                      project.id === 3 ? 'bg-gradient-to-br from-orange-500 to-orange-700' :
                      'bg-gradient-to-br from-purple-500 to-purple-700'
                    }`}
                  >
                    <div className="text-center">
                      <div className="text-6xl mb-3">
                        {project.id === 1 ? '🏥' : project.id === 2 ? '👶' : project.id === 3 ? '💻' : '🍓'}
                      </div>
                      <div className="text-lg opacity-90">
                        {project.id === 1 ? 'Medical AI' : project.id === 2 ? 'Medical Simulation' : project.id === 3 ? 'Hardware Design' : 'Operating System'}
                      </div>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
                    {project.demo && (
                      <motion.a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
                      >
                        <ExternalLink className="h-5 w-5 text-white" />
                      </motion.a>
                    )}
                    {project.github && (
                      <motion.a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
                      >
                        <Github className="h-5 w-5 text-white" />
                      </motion.a>
                    )}
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                      project.status === 'Completed'
                        ? 'bg-green-500/20 text-green-300'
                        : 'bg-yellow-500/20 text-yellow-300'
                    }`}>
                      {project.status}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                    {project.longDescription}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 text-xs bg-muted rounded border"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex space-x-3">
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-primary hover:text-primary/80 transition-colors"
                        >
                          Live Demo
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                        >
                          Source Code
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}