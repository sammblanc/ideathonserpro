import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Building2, MapPin, Clock } from "lucide-react"
import { cn } from "@/lib/utils"

export type OpportunityType = "vaga" | "projeto-ej" | "extensao"

interface OpportunityCardProps {
  id: string
  title: string
  company: string
  type: OpportunityType
  location?: string
  postedAt: string
  logo?: string
  description?: string
  className?: string
}

const typeConfig = {
  vaga: {
    label: "VAGA",
    color: "bg-primary text-primary-foreground",
  },
  "projeto-ej": {
    label: "PROJETO EJ",
    color: "bg-secondary text-secondary-foreground",
  },
  extensao: {
    label: "EXTENSÃO",
    color: "bg-accent text-accent-foreground",
  },
}

export function OpportunityCard({
  title,
  company,
  type,
  location,
  postedAt,
  logo,
  description,
  className,
}: OpportunityCardProps) {
  const config = typeConfig[type]

  return (
    <Card className={cn("transition-shadow hover:shadow-lg", className)}>
      <CardHeader className="flex flex-row items-start gap-4 space-y-0">
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
          {logo ? (
            <img src={logo || "/placeholder.svg"} alt={company} className="h-8 w-8 object-contain" />
          ) : (
            <Building2 className="h-6 w-6 text-muted-foreground" />
          )}
        </div>
        <div className="flex-1 space-y-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-semibold leading-tight text-balance">{title}</h3>
            <Badge className={cn("shrink-0", config.color)}>{config.label}</Badge>
          </div>
          <p className="text-sm text-muted-foreground">{company}</p>
        </div>
      </CardHeader>

      {description && (
        <CardContent>
          <p className="text-sm text-muted-foreground line-clamp-2">{description}</p>
        </CardContent>
      )}

      <CardFooter className="flex items-center justify-between">
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          {location && (
            <div className="flex items-center gap-1">
              <MapPin size={14} />
              <span>{location}</span>
            </div>
          )}
          <div className="flex items-center gap-1">
            <Clock size={14} />
            <span>{postedAt}</span>
          </div>
        </div>
        <Button size="sm">Ver Detalhes</Button>
      </CardFooter>
    </Card>
  )
}
