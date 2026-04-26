'use client'

import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { motion } from 'framer-motion'
import { Cloud, CheckCircle } from 'lucide-react'

interface UploadWidgetProps {
  onUploadComplete: () => void
}

export function UploadWidget({ onUploadComplete }: UploadWidgetProps) {
  const [uploading, setUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [showSuccess, setShowSuccess] = useState(false)

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    if (acceptedFiles.length === 0) return

    setUploading(true)
    setUploadProgress(0)
    setShowSuccess(false)

    try {
      for (const file of acceptedFiles) {
        const formData = new FormData()
        formData.append('file', file)
        formData.append('upload_preset', process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || '')

        // Simulate progress
        const progressInterval = setInterval(() => {
          setUploadProgress((prev) => {
            if (prev >= 90) {
              clearInterval(progressInterval)
              return 90
            }
            return prev + Math.random() * 30
          })
        }, 200)

        const response = await fetch(
          `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/auto/upload`,
          {
            method: 'POST',
            body: formData,
          }
        )

        clearInterval(progressInterval)

        if (!response.ok) {
          throw new Error('Upload failed')
        }

        setUploadProgress(100)
      }

      // Show success message
      setShowSuccess(true)
      setTimeout(() => {
        setUploading(false)
        setUploadProgress(0)
        setShowSuccess(false)
        onUploadComplete()
      }, 2000)
    } catch (error) {
      console.error('Upload error:', error)
      setUploading(false)
      setUploadProgress(0)
      alert('Upload failed. Please try again.')
    }
  }, [onUploadComplete])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.webp'],
      'video/*': ['.mp4', '.webm', '.mov', '.avi'],
    },
  })

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="w-full"
    >
      {!showSuccess ? (
        <div
          {...getRootProps()}
          className={`relative rounded-2xl border-2 border-dashed transition-all cursor-pointer overflow-hidden ${
            isDragActive
              ? 'border-primary bg-primary/5 scale-105'
              : 'border-primary/30 bg-primary/2 hover:border-primary/50'
          }`}
        >
          <input {...getInputProps()} disabled={uploading} />

          <div className="p-12 md:p-16 text-center">
            <motion.div
              animate={isDragActive ? { scale: 1.1 } : { scale: 1 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <Cloud
                className="w-16 h-16 mx-auto mb-4 text-primary/60"
                strokeWidth={1.5}
              />
            </motion.div>

            {uploading ? (
              <div className="space-y-4">
                <p className="text-lg font-medium text-foreground">
                  Uploading your memories...
                </p>
                <div className="w-full bg-border rounded-full h-2 overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-primary to-accent"
                    initial={{ width: '0%' }}
                    animate={{ width: `${uploadProgress}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
                <p className="text-sm text-muted-foreground">
                  {Math.round(uploadProgress)}% complete
                </p>
              </div>
            ) : (
              <>
                <h3 className="text-xl md:text-2xl font-semibold text-foreground mb-2">
                  {isDragActive
                    ? 'Drop your files here'
                    : 'Drag and drop your photos & videos'}
                </h3>
                <p className="text-muted-foreground mb-6">
                  or click to browse from your device
                </p>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    document.querySelector('input[type="file"]')?.click()
                  }}
                  className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity"
                >
                  Choose Files
                </button>
                <p className="text-xs text-muted-foreground mt-4">
                  Supports JPG, PNG, GIF, WebP, MP4, WebM, MOV, AVI
                </p>
              </>
            )}
          </div>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-12"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200 }}
            className="mb-4"
          >
            <CheckCircle className="w-16 h-16 mx-auto text-primary" />
          </motion.div>
          <h3 className="text-2xl font-semibold text-foreground mb-2">
            Thank you for being part of our love story
          </h3>
          <p className="text-muted-foreground text-lg">
            and sharing your beautiful memories with us
          </p>
          <p className="text-3xl mt-4">❤️</p>
        </motion.div>
      )}
    </motion.div>
  )
}
