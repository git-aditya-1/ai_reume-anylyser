"use client"

import { useState, useCallback } from "react"
import { Upload, FileText, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface UploadBoxProps {
  onFileSelect?: (file: File) => void
  onAnalyze?: () => void
  disabled?: boolean
}

export function UploadBox({ onFileSelect, onAnalyze, disabled }: UploadBoxProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragging(false)
      const file = e.dataTransfer.files[0]
      if (file && file.type === "application/pdf") {
        setSelectedFile(file)
        onFileSelect?.(file)
      }
    },
    [onFileSelect]
  )

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0]
      if (file) {
        setSelectedFile(file)
        onFileSelect?.(file)
      }
    },
    [onFileSelect]
  )

  const handleRemoveFile = useCallback(() => {
    setSelectedFile(null)
  }, [])

  return (
    <div className="flex flex-col gap-6">
      <Card
        className={cn(
          "border-2 border-dashed bg-card transition-colors",
          isDragging
            ? "border-primary bg-primary/5"
            : "border-border hover:border-muted-foreground/50",
          disabled && "pointer-events-none opacity-50"
        )}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <CardContent className="flex flex-col items-center gap-4 py-12">
          <div className="flex size-16 items-center justify-center rounded-full bg-muted">
            <Upload className="size-8 text-muted-foreground" />
          </div>
          <div className="flex flex-col items-center gap-1 text-center">
            <p className="text-lg font-medium text-foreground">
              Drag and drop your resume or click to upload
            </p>
            <p className="text-sm text-muted-foreground">
              Supported format: PDF
            </p>
          </div>
          <label className="cursor-pointer">
            <input
              type="file"
              accept=".pdf,application/pdf"
              className="hidden"
              onChange={handleFileChange}
              disabled={disabled}
            />
            <Button variant="outline" asChild>
              <span>Select File</span>
            </Button>
          </label>
        </CardContent>
      </Card>

      {selectedFile && (
        <Card className="bg-card border-border">
          <CardContent className="flex items-center gap-4 py-4">
            <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10">
              <FileText className="size-6 text-primary" />
            </div>
            <div className="flex flex-1 flex-col gap-0.5">
              <p className="font-medium text-foreground">{selectedFile.name}</p>
              <p className="text-sm text-muted-foreground">
                {(selectedFile.size / 1024).toFixed(1)} KB
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleRemoveFile}
              className="text-muted-foreground hover:text-foreground"
            >
              <X className="size-5" />
              <span className="sr-only">Remove file</span>
            </Button>
          </CardContent>
        </Card>
      )}

      <Button
        size="lg"
        disabled={!selectedFile || disabled}
        onClick={onAnalyze}
        className="w-full"
      >
        Analyze Resume
      </Button>
    </div>
  )
}
