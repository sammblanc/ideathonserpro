import { cn } from "@/lib/utils"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"

interface RankBadgeProps {
  rank: number
  total: number
  change?: number
  className?: string
}

export function RankBadge({ rank, total, change, className }: RankBadgeProps) {
  const percentage = ((total - rank + 1) / total) * 100

  let rankColor = "text-muted-foreground"
  if (percentage >= 90) rankColor = "text-yellow-500"
  else if (percentage >= 75) rankColor = "text-purple-500"
  else if (percentage >= 50) rankColor = "text-blue-500"

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="flex items-baseline gap-1">
        <span className={cn("text-2xl font-bold", rankColor)}>#{rank}</span>
        <span className="text-sm text-muted-foreground">de {total}</span>
      </div>

      {change !== undefined && change !== 0 && (
        <div
          className={cn(
            "flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium",
            change > 0
              ? "bg-success/10 text-success"
              : change < 0
                ? "bg-destructive/10 text-destructive"
                : "bg-muted text-muted-foreground",
          )}
        >
          {change > 0 ? <TrendingUp size={12} /> : change < 0 ? <TrendingDown size={12} /> : <Minus size={12} />}
          {Math.abs(change)}
        </div>
      )}
    </div>
  )
}
