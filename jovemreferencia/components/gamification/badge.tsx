import { cn } from "@/lib/utils"
import { Award, Star, Trophy, Zap, Target, Crown } from "lucide-react"

export type BadgeType = "leadership" | "achievement" | "skill" | "project" | "streak" | "elite"

interface BadgeProps {
  type: BadgeType
  title: string
  description?: string
  level?: number
  size?: "sm" | "md" | "lg"
  className?: string
  showTooltip?: boolean
}

const badgeIcons = {
  leadership: Crown,
  achievement: Trophy,
  skill: Star,
  project: Target,
  streak: Zap,
  elite: Award,
}

const badgeColors = {
  leadership: "from-purple-500 to-pink-500",
  achievement: "from-yellow-500 to-orange-500",
  skill: "from-blue-500 to-cyan-500",
  project: "from-green-500 to-emerald-500",
  streak: "from-orange-500 to-red-500",
  elite: "from-indigo-500 to-purple-500",
}

export function Badge({ type, title, description, level, size = "md", className, showTooltip = true }: BadgeProps) {
  const Icon = badgeIcons[type]
  const colorClass = badgeColors[type]

  const sizeClasses = {
    sm: "h-10 w-10",
    md: "h-16 w-16",
    lg: "h-24 w-24",
  }

  const iconSizes = {
    sm: 16,
    md: 24,
    lg: 32,
  }

  return (
    <div className={cn("group relative", className)}>
      <div
        className={cn(
          "flex items-center justify-center rounded-full bg-gradient-to-br shadow-lg transition-transform hover:scale-110",
          colorClass,
          sizeClasses[size],
        )}
      >
        <Icon className="text-white" size={iconSizes[size]} />
        {level && (
          <div className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-background text-xs font-bold text-foreground ring-2 ring-background">
            {level}
          </div>
        )}
      </div>

      {showTooltip && (
        <div className="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 opacity-0 transition-opacity group-hover:opacity-100">
          <div className="rounded-lg bg-popover px-3 py-2 text-sm text-popover-foreground shadow-lg">
            <p className="font-semibold">{title}</p>
            {description && <p className="mt-1 text-xs text-muted-foreground">{description}</p>}
          </div>
        </div>
      )}
    </div>
  )
}
