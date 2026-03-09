"use client"

import { useState } from "react"
import { DashboardHeader } from "@/components/dashboard/header"
import { ATSScoreCard } from "@/components/dashboard/ats-score-card"
import { SkillTags } from "@/components/dashboard/skill-tags"
import { SuggestionsList } from "@/components/dashboard/suggestions-list"
import { EmptyState } from "@/components/dashboard/empty-state"
import { ErrorState } from "@/components/dashboard/error-state"
import { ProcessingState } from "@/components/dashboard/processing-state"
import { DashboardSkeleton } from "@/components/dashboard/card-skeleton"
import { Button } from "@/components/ui/button"

// Demo states for showcase
type DemoState = "empty" | "loading" | "processing" | "error" | "data"

const mockData = {
  score: 78,
  detectedSkills: [
    "React",
    "TypeScript",
    "Node.js",
    "Python",
    "SQL",
    "Git",
    "AWS",
    "Docker",
  ],
  missingSkills: ["Kubernetes", "GraphQL", "CI/CD", "Agile"],
  suggestions: [
    {
      id: "1",
      type: "improvement" as const,
      text: "Add quantifiable achievements to your work experience section to demonstrate impact.",
    },
    {
      id: "2",
      type: "warning" as const,
      text: "Your resume is missing keywords related to cloud infrastructure that are commonly required.",
    },
    {
      id: "3",
      type: "tip" as const,
      text: "Consider adding a brief professional summary at the top of your resume.",
    },
    {
      id: "4",
      type: "improvement" as const,
      text: "Include links to your GitHub profile or portfolio to showcase your projects.",
    },
  ],
}

export default function DashboardPage() {
  const [demoState, setDemoState] = useState<DemoState>("data")
  const [processingStep, setProcessingStep] = useState(2)
  const [processingProgress, setProcessingProgress] = useState(65)

  return (
    <>
      <DashboardHeader
        title="Dashboard"
        description="View your resume analysis results"
      />
      <main className="flex-1 overflow-auto">
        <div className="max-w-7xl mx-auto px-6 py-20">
          {/* Demo state switcher - for showcase purposes */}
          <div className="mb-8 flex flex-wrap items-center gap-2 rounded-lg border border-border bg-card p-4">
            <span className="text-sm font-medium text-muted-foreground mr-2">
              Demo States:
            </span>
            {(["empty", "loading", "processing", "error", "data"] as DemoState[]).map(
              (state) => (
                <Button
                  key={state}
                  variant={demoState === state ? "default" : "outline"}
                  size="sm"
                  onClick={() => setDemoState(state)}
                  className="capitalize"
                >
                  {state}
                </Button>
              )
            )}
          </div>

          {/* Empty State */}
          {demoState === "empty" && <EmptyState />}

          {/* Loading State with Skeletons */}
          {demoState === "loading" && <DashboardSkeleton />}

          {/* Processing State */}
          {demoState === "processing" && (
            <div className="max-w-2xl mx-auto">
              <ProcessingState
                currentStep={processingStep}
                progress={processingProgress}
              />
              <div className="mt-6 flex justify-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setProcessingStep(Math.max(1, processingStep - 1))
                    setProcessingProgress(Math.max(0, processingProgress - 33))
                  }}
                >
                  Prev Step
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setProcessingStep(Math.min(3, processingStep + 1))
                    setProcessingProgress(Math.min(100, processingProgress + 33))
                  }}
                >
                  Next Step
                </Button>
              </div>
            </div>
          )}

          {/* Error State */}
          {demoState === "error" && (
            <ErrorState
              title="Upload Failed"
              message="We couldn't process your resume. The file may be corrupted or in an unsupported format."
              onRetry={() => setDemoState("data")}
            />
          )}

          {/* Data State - Main Dashboard */}
          {demoState === "data" && (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              <ATSScoreCard score={mockData.score} />
              <SkillTags
                title="Detected Skills"
                skills={mockData.detectedSkills}
                variant="detected"
              />
              <SkillTags
                title="Missing Skills"
                skills={mockData.missingSkills}
                variant="missing"
              />
              <SuggestionsList
                suggestions={mockData.suggestions}
                className="lg:col-span-3"
              />
            </div>
          )}
        </div>
      </main>
    </>
  )
}
