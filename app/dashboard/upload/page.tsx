"use client"

import { useState } from "react"
import { DashboardHeader } from "@/components/dashboard/header"
import { UploadBox } from "@/components/dashboard/upload-box"
import { ProcessingState } from "@/components/dashboard/processing-state"
import { Card, CardContent } from "@/components/ui/card"
import { FileCheck, Brain, Zap } from "lucide-react"

export default function UploadPage() {
  const [isProcessing, setIsProcessing] = useState(false)
  const [step, setStep] = useState(1)
  const [progress, setProgress] = useState(0)

  const handleAnalyze = () => {
    setIsProcessing(true)
    setStep(1)
    setProgress(0)

    // Simulate processing steps
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        const newProgress = prev + 2
        if (newProgress > 66) {
          setStep(3)
        } else if (newProgress > 33) {
          setStep(2)
        }
        return newProgress
      })
    }, 100)
  }

  return (
    <>
      <DashboardHeader
        title="Upload Resume"
        description="Upload your resume for AI-powered analysis"
      />
      <main className="flex-1 overflow-auto">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="max-w-2xl mx-auto">
            {isProcessing ? (
              <ProcessingState currentStep={step} progress={progress} />
            ) : (
              <>
                <UploadBox onAnalyze={handleAnalyze} />

                <div className="mt-12 grid gap-4 md:grid-cols-3">
                  {[
                    {
                      icon: FileCheck,
                      title: "ATS Compatibility",
                      description:
                        "Get your resume scored against applicant tracking systems.",
                    },
                    {
                      icon: Brain,
                      title: "AI Analysis",
                      description:
                        "Advanced AI detects skills and identifies gaps.",
                    },
                    {
                      icon: Zap,
                      title: "Instant Results",
                      description:
                        "Receive actionable suggestions in seconds.",
                    },
                  ].map((feature) => (
                    <Card key={feature.title} className="bg-card border-border">
                      <CardContent className="flex flex-col items-center gap-3 py-6 text-center">
                        <div className="flex size-12 items-center justify-center rounded-full bg-primary/10">
                          <feature.icon className="size-6 text-primary" />
                        </div>
                        <h3 className="font-semibold text-foreground">
                          {feature.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {feature.description}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </main>
    </>
  )
}
