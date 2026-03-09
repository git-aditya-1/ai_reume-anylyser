import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, AlertCircle, Lightbulb } from "lucide-react"
import { cn } from "@/lib/utils"

interface Suggestion {
  id: string
  type: "improvement" | "warning" | "tip"
  text: string
}

interface SuggestionsListProps {
  suggestions: Suggestion[]
  className?: string
}

export function SuggestionsList({ suggestions, className }: SuggestionsListProps) {
  const getIcon = (type: Suggestion["type"]) => {
    switch (type) {
      case "improvement":
        return <CheckCircle className="size-5 text-success" />
      case "warning":
        return <AlertCircle className="size-5 text-warning" />
      case "tip":
        return <Lightbulb className="size-5 text-secondary" />
    }
  }

  return (
    <Card className={cn("bg-card border-border", className)}>
      <CardHeader>
        <CardTitle className="text-foreground">AI Suggestions</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="flex flex-col gap-3">
          {suggestions.map((suggestion) => (
            <li
              key={suggestion.id}
              className="flex items-start gap-3 rounded-lg bg-muted/50 p-3"
            >
              {getIcon(suggestion.type)}
              <span className="text-sm text-foreground">{suggestion.text}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
