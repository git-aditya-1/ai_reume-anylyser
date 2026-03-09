import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface SkillTagsProps {
  title: string
  skills: string[]
  variant: "detected" | "missing"
  className?: string
}

export function SkillTags({ title, skills, variant, className }: SkillTagsProps) {
  return (
    <Card className={cn("bg-card border-border", className)}>
      <CardHeader>
        <CardTitle className="text-foreground">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <Badge
              key={skill}
              className={cn(
                "px-3 py-1 text-sm",
                variant === "detected"
                  ? "bg-success/20 text-success border-success/30 hover:bg-success/30"
                  : "bg-warning/20 text-warning border-warning/30 hover:bg-warning/30"
              )}
            >
              {skill}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
