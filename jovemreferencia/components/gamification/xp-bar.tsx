import { cn } from "@/lib/utils"

interface XPBarProps {
  current: number
  max: number
  level?: number
  className?: string
  showLabel?: boolean
}

export function XPBar({ current, max, level, className, showLabel = true }: XPBarProps) {
  const percentage = Math.min((current / max) * 100, 100)

  return (
    <div className={cn("space-y-2", className)}>
      {showLabel && (
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium text-foreground">{level ? `Nível ${level}` : "XP"}</span>
          <span className="text-muted-foreground">
            {current.toLocaleString()} / {max.toLocaleString()} XP
          </span>
        </div>
      )}
      <div className="relative h-3 w-full overflow-hidden rounded-full bg-muted">
        <div
          className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
      </div>
    </div>
  )
}
