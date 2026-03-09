"use client"

import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Spinner } from "@/components/ui/spinner"
import { FileText, Brain, CheckCircle } from "lucide-react"
import { cn } from "@/lib/utils"

const steps = [
  { id: 1, label: "Parsing resume", icon: FileText },
  { id: 2, label: "Analyzing content", icon: Brain },
  { id: 3, label: "Generating insights", icon: CheckCircle },
]

interface ProcessingStateProps {
  currentStep?: number
  progress?: number
}

export function ProcessingState({ currentStep = 1, progress = 0 }: ProcessingStateProps) {
  const [animatedProgress, setAnimatedProgress] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedProgress(progress), 100)
    return () => clearTimeout(timer)
  }, [progress])

  return (
    <Card className="bg-card border-border">
      <CardContent className="flex flex-col items-center gap-8 py-12">
        <div className="relative">
          <div className="flex size-20 items-center justify-center rounded-full bg-primary/10">
            <Spinner className="size-10 text-primary" />
          </div>
          <div className="absolute -bottom-1 -right-1 flex size-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <span className="text-sm font-bold">{currentStep}</span>
          </div>
        </div>

        <div className="flex flex-col items-center gap-2 text-center">
          <h3 className="text-xl font-semibold text-foreground">
            Analyzing Your Resume
          </h3>
          <p className="text-sm text-muted-foreground">
            Our AI is processing your document. This may take a moment.
          </p>
        </div>

        <div className="w-full max-w-md">
          <Progress value={animatedProgress} className="h-2" />
          <p className="mt-2 text-center text-sm text-muted-foreground">
            {animatedProgress}% complete
          </p>
        </div>

        <div className="flex w-full max-w-md items-center justify-between gap-4">
          {steps.map((step) => {
            const isCompleted = currentStep > step.id
            const isCurrent = currentStep === step.id
            return (
              <div
                key={step.id}
                className={cn(
                  "flex flex-col items-center gap-2 text-center",
                  isCompleted && "text-success",
                  isCurrent && "text-primary",
                  !isCompleted && !isCurrent && "text-muted-foreground"
                )}
              >
                <div
                  className={cn(
                    "flex size-10 items-center justify-center rounded-full border-2 transition-colors",
                    isCompleted && "border-success bg-success/10",
                    isCurrent && "border-primary bg-primary/10",
                    !isCompleted && !isCurrent && "border-muted bg-muted/50"
                  )}
                >
                  <step.icon className="size-5" />
                </div>
                <span className="text-xs font-medium">{step.label}</span>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
