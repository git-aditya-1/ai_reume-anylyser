"use client"

import { useState } from "react"
import { DashboardHeader } from "@/components/dashboard/header"
import { EmptyState } from "@/components/dashboard/empty-state"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FileText, Calendar, TrendingUp, Eye } from "lucide-react"

const mockHistory = [
  {
    id: "1",
    filename: "john_doe_resume_v3.pdf",
    date: "2026-03-08",
    score: 85,
    status: "completed",
  },
  {
    id: "2",
    filename: "john_doe_resume_v2.pdf",
    date: "2026-03-01",
    score: 72,
    status: "completed",
  },
  {
    id: "3",
    filename: "john_doe_resume.pdf",
    date: "2026-02-20",
    score: 58,
    status: "completed",
  },
]

export default function HistoryPage() {
  const [showEmpty, setShowEmpty] = useState(false)

  const getScoreColor = (score: number) => {
    if (score >= 80) return "bg-success/20 text-success border-success/30"
    if (score >= 60) return "bg-warning/20 text-warning border-warning/30"
    return "bg-destructive/20 text-destructive border-destructive/30"
  }

  return (
    <>
      <DashboardHeader
        title="Analysis History"
        description="View your past resume analyses"
      />
      <main className="flex-1 overflow-auto">
        <div className="max-w-7xl mx-auto px-6 py-20">
          {/* Demo toggle */}
          <div className="mb-8 flex items-center gap-2">
            <Button
              variant={!showEmpty ? "default" : "outline"}
              size="sm"
              onClick={() => setShowEmpty(false)}
            >
              With Data
            </Button>
            <Button
              variant={showEmpty ? "default" : "outline"}
              size="sm"
              onClick={() => setShowEmpty(true)}
            >
              Empty State
            </Button>
          </div>

          {showEmpty ? (
            <EmptyState />
          ) : (
            <div className="flex flex-col gap-4">
              {mockHistory.map((item) => (
                <Card key={item.id} className="bg-card border-border">
                  <CardContent className="flex items-center gap-4 py-4">
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <FileText className="size-6 text-primary" />
                    </div>
                    <div className="flex flex-1 flex-col gap-1">
                      <p className="font-medium text-foreground">
                        {item.filename}
                      </p>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="size-4" />
                          {new Date(item.date).toLocaleDateString()}
                        </span>
                        <span className="flex items-center gap-1">
                          <TrendingUp className="size-4" />
                          ATS Score
                        </span>
                      </div>
                    </div>
                    <Badge className={getScoreColor(item.score)}>
                      {item.score}/100
                    </Badge>
                    <Button variant="ghost" size="sm" className="gap-2">
                      <Eye className="size-4" />
                      View
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  )
}
