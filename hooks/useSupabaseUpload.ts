'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { UploadResult } from '@/lib/types'

export function useSupabaseUpload() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function uploadImage(file: File): Promise<UploadResult> {
    setLoading(true)
    setError(null)

    try {
      const dimensions = await getImageDimensions(file)
      const fileId = crypto.randomUUID()
      const bucketPath = `${fileId}/${file.name}`

      const { error: uploadError } = await supabase.storage
        .from('originals')
        .upload(bucketPath, file, { upsert: true })

      if (uploadError) throw new Error(uploadError.message)

      const { data: urlData } = supabase.storage
        .from('originals')
        .getPublicUrl(bucketPath)

      const publicUrl = urlData.publicUrl

      const { data: record, error: dbError } = await supabase
        .from('images')
        .insert({
          file_name: file.name,
          bucket_path: bucketPath,
          public_url: publicUrl,
          width: dimensions.width,
          height: dimensions.height,
        })
        .select('id')
        .single()

      if (dbError) throw new Error(dbError.message)

      return {
        publicUrl,
        imageId: record.id as string,
        width: dimensions.width,
        height: dimensions.height,
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Upload failed'
      setError(message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  return { uploadImage, loading, error }
}

function getImageDimensions(file: File): Promise<{ width: number; height: number }> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      resolve({ width: img.naturalWidth, height: img.naturalHeight })
      URL.revokeObjectURL(url)
    }
    img.onerror = () => {
      reject(new Error('Failed to load image for dimension detection'))
      URL.revokeObjectURL(url)
    }
    img.src = url
  })
}
