'use client'

import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { HeroSection } from '@/components/hero-section'
import { UploadWidget } from '@/components/upload-widget'
import { MusicPlayer } from '@/components/music-player'

export default function Home() {
  const [uploadKey, setUploadKey] = useState(0)
  const uploadRef = useRef<HTMLDivElement>(null)

  const handleUploadComplete = () => {
    // Reset the upload widget to allow another upload
    setTimeout(() => {
      setUploadKey((prev) => prev + 1)
      // Scroll to upload section
      uploadRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, 3000)
  }

  return (
    <main className="w-full bg-background">
      {/* Music Player */}
      <MusicPlayer />

      {/* Hero Section */}
      <HeroSection />

      {/* Upload Section */}
      <motion.section
        ref={uploadRef}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: false, margin: '-100px' }}
        className="w-full px-4 py-12 md:py-20"
      >
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: false }}
            className="mb-12 text-center"
          >
            <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-4">
              Upload Your Memories
            </h2>
            <p className="text-muted-foreground text-lg">
              Photos & Videos from our special day
            </p>
          </motion.div>

          <div key={uploadKey}>
            <UploadWidget onUploadComplete={handleUploadComplete} />
          </div>

          {/* Footer message */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: false }}
            className="mt-12 text-center"
          >
            <p className="text-muted-foreground">
              Every photo is a cherished moment in our journey together
            </p>
            <p className="text-4xl mt-4">💕</p>
          </motion.div>
        </div>
      </motion.section>

      {/* Bottom spacing */}
      <div className="h-12 md:h-20" />
    </main>
  )
}
