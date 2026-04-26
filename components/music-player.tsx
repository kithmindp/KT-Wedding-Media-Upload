'use client'

import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Music, Volume2, VolumeX } from 'lucide-react'

export function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      // Attempt to play with fallback for user interaction requirement
      const playPromise = audio.play()
      if (playPromise !== undefined) {
        playPromise.catch((error) => {
          console.log('Autoplay prevented:', error)
          setIsPlaying(false)
        })
      }
    } else {
      audio.pause()
    }
  }, [isPlaying])

  const togglePlay = () => {
    setIsPlaying(!isPlaying)
  }

  return (
    <>
      <audio
        ref={audioRef}
        src="https://assets.mixkit.co/active_storage/sfx/2722/2722-preview.mp3"
        loop
        muted={false}
      />

      <motion.button
        onClick={togglePlay}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-8 right-8 z-50 p-3 rounded-full bg-primary text-primary-foreground shadow-lg hover:shadow-xl transition-shadow"
        title={isPlaying ? 'Pause music' : 'Play music'}
      >
        <motion.div
          animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
          transition={
            isPlaying
              ? { duration: 3, repeat: Infinity, ease: 'linear' }
              : { duration: 0.3 }
          }
        >
          {isPlaying ? (
            <Volume2 className="w-5 h-5" />
          ) : (
            <VolumeX className="w-5 h-5" />
          )}
        </motion.div>

        {/* Animated music notes when playing */}
        {isPlaying && (
          <>
            <motion.div
              className="absolute top-0 left-0 w-2 h-2 bg-primary-foreground rounded-full"
              animate={{
                y: [0, -15, -30],
                opacity: [1, 0.5, 0],
              }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0 }}
            />
            <motion.div
              className="absolute top-1 right-0 w-2 h-2 bg-primary-foreground rounded-full"
              animate={{
                y: [0, -20, -40],
                opacity: [1, 0.5, 0],
              }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }}
            />
          </>
        )}
      </motion.button>
    </>
  )
}
