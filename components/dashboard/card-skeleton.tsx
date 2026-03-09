import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"

interface CardSkeletonProps {
  className?: string
  variant?: "default" | "score" | "tags" | "list"
}

export function CardSkeleton({ className, variant = "default" }: CardSkeletonProps) {
  return (
    <Card className={cn("bg-card border-border", className)}>
      <CardHeader>
        <Skeleton className="h-6 w-32" />
      </CardHeader>
      <CardContent>
        {variant === "score" && (
          <div className="flex flex-col items-center gap-4">
            <Skeleton className="size-32 rounded-full" />
            <div className="flex flex-col items-center gap-2">
              <Skeleton className="h-6 w-24" />
              <Skeleton className="h-4 w-40" />
            </div>
          </div>
        )}
        {variant === "tags" && (
          <div className="flex flex-wrap gap-2">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-7 w-20 rounded-full" />
            ))}
          </div>
        )}
        {variant === "list" && (
          <div className="flex flex-col gap-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-16 w-full rounded-lg" />
            ))}
          </div>
        )}
        {variant === "default" && (
          <div className="flex flex-col gap-3">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export function DashboardSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      <CardSkeleton variant="score" />
      <CardSkeleton variant="tags" />
      <CardSkeleton variant="tags" />
      <CardSkeleton variant="list" className="lg:col-span-3" />
    </div>
  )
}
