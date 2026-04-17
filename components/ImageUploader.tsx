'use client'

import { useState, useRef, DragEvent, ChangeEvent } from 'react'
import Image from 'next/image'
import { useSupabaseUpload } from '@/hooks/useSupabaseUpload'
import { UploadResult } from '@/lib/types'

const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp']
const MAX_SIZE_MB = 10

interface Props {
  onUploaded: (result: UploadResult) => void
}

export default function ImageUploader({ onUploaded }: Props) {
  const [preview, setPreview] = useState<string | null>(null)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [dragOver, setDragOver] = useState(false)
  const [validationError, setValidationError] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const { uploadImage, loading, error } = useSupabaseUpload()

  function validateFile(file: File): string | null {
    if (!ACCEPTED_TYPES.includes(file.type)) return 'Only JPG, PNG, and WebP files are accepted.'
    if (file.size > MAX_SIZE_MB * 1024 * 1024) return `File must be smaller than ${MAX_SIZE_MB}MB.`
    return null
  }

  function handleFile(file: File) {
    const err = validateFile(file)
    if (err) { setValidationError(err); return }
    setValidationError(null)
    setSelectedFile(file)
    setPreview(URL.createObjectURL(file))
  }

  function onDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault()
    setDragOver(false)
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }

  function onInputChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (file) handleFile(file)
  }

  async function handleConfirm() {
    if (!selectedFile) return
    const result = await uploadImage(selectedFile)
    onUploaded(result)
  }

  return (
    <div className="flex flex-col gap-5">
      {/* Drop zone */}
      <div
        onDrop={onDrop}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
        onDragLeave={() => setDragOver(false)}
        onClick={() => inputRef.current?.click()}
        className={`group flex cursor-pointer flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed p-14 transition-all ${
          dragOver
            ? 'border-blue-500 bg-blue-50'
            : 'border-slate-300 bg-white hover:border-blue-400 hover:bg-blue-50/40'
        }`}
      >
        <input ref={inputRef} type="file" accept=".jpg,.jpeg,.png,.webp" className="hidden" onChange={onInputChange} />
        <div className={`flex h-14 w-14 items-center justify-center rounded-2xl transition-colors ${dragOver ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-400 group-hover:bg-blue-100 group-hover:text-blue-600'}`}>
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
          </svg>
        </div>
        <div className="text-center">
          <p className="text-sm font-semibold text-slate-700">
            {dragOver ? 'Drop to upload' : 'Drag & drop, or click to browse'}
          </p>
          <p className="mt-1 text-xs text-slate-400">JPG, PNG, WebP — max {MAX_SIZE_MB} MB</p>
        </div>
      </div>

      {(validationError || error) && (
        <div className="flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          <svg className="h-4 w-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
          </svg>
          {validationError || error}
        </div>
      )}

      {preview && selectedFile && (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="relative h-56 w-full bg-slate-100">
            <Image src={preview} alt="Preview" fill className="object-contain" />
          </div>
          <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3">
            <div>
              <p className="text-sm font-medium text-slate-700 truncate max-w-[220px]">{selectedFile.name}</p>
              <p className="text-xs text-slate-400">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
            </div>
            {loading ? (
              <div className="flex items-center gap-2 text-sm text-blue-600">
                <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
                Uploading…
              </div>
            ) : (
              <button
                onClick={handleConfirm}
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 transition-colors"
              >
                Continue
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </button>
            )}
          </div>
          {loading && (
            <div className="h-1 bg-slate-100">
              <div className="h-1 w-2/3 animate-pulse bg-blue-500 rounded-full" />
            </div>
          )}
        </div>
      )}
    </div>
  )
}
