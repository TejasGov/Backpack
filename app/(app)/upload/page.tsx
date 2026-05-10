'use client'

import { useState, useRef, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { 
  Camera, 
  Upload, 
  FileImage, 
  X, 
  Loader2, 
  Sparkles,
  CheckCircle2,
  AlertCircle
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'
import useSWR from 'swr'
import type { Child } from '@/lib/types'

const fetcher = (url: string) => fetch(url).then(res => res.json())

type UploadStep = 'select' | 'preview' | 'analyzing' | 'success' | 'error'

export default function UploadPage() {
  const [step, setStep] = useState<UploadStep>('select')
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [selectedChildId, setSelectedChildId] = useState<string>('')
  const [analysisResult, setAnalysisResult] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const cameraInputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()

  const { data: children } = useSWR<Child[]>('/api/children', fetcher)

  const handleFileSelect = useCallback((file: File) => {
    if (!file.type.startsWith('image/') && file.type !== 'application/pdf') {
      toast.error('Please select an image or PDF file')
      return
    }

    if (file.size > 10 * 1024 * 1024) {
      toast.error('File size must be less than 10MB')
      return
    }

    setSelectedFile(file)
    
    // Create preview for images
    if (file.type.startsWith('image/')) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    } else {
      setPreview(null)
    }
    
    setStep('preview')
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file) handleFileSelect(file)
  }, [handleFileSelect])

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
  }, [])

  const handleAnalyze = async () => {
    if (!selectedFile) return

    setStep('analyzing')

    try {
      // Convert file to base64
      const reader = new FileReader()
      const base64 = await new Promise<string>((resolve, reject) => {
        reader.onload = () => {
          const result = reader.result as string
          // Extract base64 data from data URL
          const base64Data = result.split(',')[1]
          resolve(base64Data)
        }
        reader.onerror = reject
        reader.readAsDataURL(selectedFile)
      })

      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          file: {
            data: base64,
            mediaType: selectedFile.type,
            filename: selectedFile.name,
          },
          childId: selectedChildId || null,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data?.error || 'Analysis failed')
      }
      setAnalysisResult(data.cardId)
      setStep('success')
      toast.success('Document analyzed successfully!')
    } catch (error) {
      console.error('Analysis error:', error)
      setStep('error')
      toast.error(error instanceof Error ? error.message : 'Failed to analyze document')
    }
  }

  const resetUpload = () => {
    setSelectedFile(null)
    setPreview(null)
    setSelectedChildId('')
    setAnalysisResult(null)
    setStep('select')
  }

  return (
    <div className="px-4 py-6 max-w-lg mx-auto">
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold mb-2">Scan Document</h1>
        <p className="text-muted-foreground">
          Take a photo or upload a school document
        </p>
      </div>

      {/* Step: Select */}
      {step === 'select' && (
        <div className="space-y-4">
          {/* Drop Zone */}
          <Card
            className={cn(
              'border-2 border-dashed transition-colors cursor-pointer',
              'hover:border-primary hover:bg-muted/30'
            )}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onClick={() => fileInputRef.current?.click()}
          >
            <CardContent className="flex flex-col items-center justify-center py-12">
              <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-4">
                <Upload className="w-8 h-8 text-muted-foreground" />
              </div>
              <p className="font-medium mb-1">Drop a file or tap to browse</p>
              <p className="text-sm text-muted-foreground">
                Supports images and PDFs up to 10MB
              </p>
            </CardContent>
          </Card>

          {/* Camera Button */}
          <Button 
            variant="outline" 
            className="w-full gap-2 h-14"
            onClick={() => cameraInputRef.current?.click()}
          >
            <Camera className="w-5 h-5" />
            Take a Photo
          </Button>

          {/* Hidden file inputs */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*,application/pdf"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0]
              if (file) handleFileSelect(file)
            }}
          />
          <input
            ref={cameraInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0]
              if (file) handleFileSelect(file)
            }}
          />
        </div>
      )}

      {/* Step: Preview */}
      {step === 'preview' && selectedFile && (
        <div className="space-y-4">
          {/* Preview Card */}
          <Card className="overflow-hidden">
            <div className="relative">
              {preview ? (
                <img 
                  src={preview} 
                  alt="Document preview" 
                  className="w-full h-64 object-cover"
                />
              ) : (
                <div className="w-full h-64 bg-muted flex items-center justify-center">
                  <FileImage className="w-16 h-16 text-muted-foreground" />
                </div>
              )}
              <Button
                variant="secondary"
                size="icon"
                className="absolute top-2 right-2"
                onClick={resetUpload}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
            <CardContent className="p-4">
              <p className="font-medium truncate">{selectedFile.name}</p>
              <p className="text-sm text-muted-foreground">
                {(selectedFile.size / 1024).toFixed(1)} KB
              </p>
            </CardContent>
          </Card>

          {/* Child Selection */}
          {children && children.length > 0 && (
            <div className="space-y-2">
              <label className="text-sm font-medium">
                Assign to child (optional)
              </label>
              <Select value={selectedChildId} onValueChange={setSelectedChildId}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a child" />
                </SelectTrigger>
                <SelectContent>
                  {children.map((child) => (
                    <SelectItem key={child.id} value={child.id}>
                      <div className="flex items-center gap-2">
                        <span 
                          className="w-2 h-2 rounded-full" 
                          style={{ backgroundColor: child.color }}
                        />
                        {child.name}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3">
            <Button variant="outline" className="flex-1" onClick={resetUpload}>
              Cancel
            </Button>
            <Button className="flex-1 gap-2" onClick={handleAnalyze}>
              <Sparkles className="w-4 h-4" />
              Analyze
            </Button>
          </div>
        </div>
      )}

      {/* Step: Analyzing */}
      {step === 'analyzing' && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
              <Loader2 className="w-8 h-8 text-primary animate-spin" />
            </div>
            <h2 className="font-semibold text-lg mb-2">Analyzing document...</h2>
            <p className="text-sm text-muted-foreground text-center">
              Our AI is extracting action items and important dates
            </p>
          </CardContent>
        </Card>
      )}

      {/* Step: Success */}
      {step === 'success' && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <div className="w-16 h-16 rounded-2xl bg-success/10 flex items-center justify-center mb-4">
              <CheckCircle2 className="w-8 h-8 text-success" />
            </div>
            <h2 className="font-semibold text-lg mb-2">Analysis complete!</h2>
            <p className="text-sm text-muted-foreground text-center mb-6">
              We found action items in your document
            </p>
            <div className="flex gap-3 w-full">
              <Button variant="outline" className="flex-1" onClick={resetUpload}>
                Scan Another
              </Button>
              <Button className="flex-1" onClick={() => router.push('/inbox')}>
                View Inbox
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step: Error */}
      {step === 'error' && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <div className="w-16 h-16 rounded-2xl bg-destructive/10 flex items-center justify-center mb-4">
              <AlertCircle className="w-8 h-8 text-destructive" />
            </div>
            <h2 className="font-semibold text-lg mb-2">Analysis failed</h2>
            <p className="text-sm text-muted-foreground text-center mb-6">
              We couldn&apos;t analyze this document. Please try again.
            </p>
            <Button onClick={resetUpload} className="w-full">
              Try Again
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
