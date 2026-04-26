'use client'

import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'

export function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  }

  return (
    <motion.section
      className="relative w-full min-h-screen flex items-center justify-center px-4 py-12 md:py-0"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-10 left-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl"
          animate={{ y: [0, 30, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl"
          animate={{ y: [0, -40, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <div className="relative z-10 text-center max-w-2xl mx-auto">
        {/* Main heading */}
        <motion.h1
          variants={itemVariants}
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight"
        >
          <span className="text-balance">
            Share Your Beautiful Memories With Us
          </span>
        </motion.h1>

        {/* Decorative heart */}
        <motion.div
          variants={itemVariants}
          className="flex justify-center mb-8"
        >
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Heart className="w-8 h-8 text-primary fill-primary" />
          </motion.div>
        </motion.div>

        {/* Couple names */}
        <motion.div variants={itemVariants} className="mb-8">
          <h2 className="text-2xl md:text-4xl font-semibold text-primary mb-2">
            THARUSHI & KITHMIN
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground">
            14th May 2026
          </p>
        </motion.div>

        {/* Subheading */}
        <motion.p
          variants={itemVariants}
          className="text-lg md:text-xl text-muted-foreground mb-12 leading-relaxed"
        >
          We&apos;d love to see the beautiful moments you captured during our
          wedding. Upload your photos and videos below to help us relive this
          special day forever.
        </motion.p>

        {/* Decorative line */}
        <motion.div
          variants={itemVariants}
          className="flex items-center justify-center gap-4 mb-12"
        >
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-primary/50" />
          <span className="text-primary/60">✧</span>
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-primary/50" />
        </motion.div>

        {/* Call to action text */}
        <motion.div
          variants={itemVariants}
          className="text-center"
        >
          <p className="text-sm md:text-base text-muted-foreground mb-2">
            Scroll down to upload your memories
          </p>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex justify-center"
          >
            <span className="text-2xl">↓</span>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  )
}
