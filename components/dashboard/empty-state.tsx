import Link from "next/link"
import { FileText, Upload } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
} from "@/components/ui/empty"

export function EmptyState() {
  return (
    <Empty className="min-h-[400px] border border-dashed border-border bg-card/50">
      <EmptyHeader>
        <EmptyMedia variant="icon" className="bg-muted">
          <FileText className="size-6 text-muted-foreground" />
        </EmptyMedia>
        <EmptyTitle className="text-foreground">
          No Resume Analysis Yet
        </EmptyTitle>
        <EmptyDescription>
          Upload your resume to get an AI-powered ATS score, skill detection, and
          personalized improvement suggestions.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button asChild>
          <Link href="/dashboard/upload" className="gap-2">
            <Upload className="size-4" />
            Upload Your Resume
          </Link>
        </Button>
      </EmptyContent>
    </Empty>
  )
}
