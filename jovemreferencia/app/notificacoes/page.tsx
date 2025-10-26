import { Check, X, Trophy, Users, Briefcase, MessageSquare, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Navigation } from "@/components/navigation"

export default function NotificationsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-2">Notificações</h2>
            <p className="text-muted-foreground">Fique por dentro de tudo que acontece</p>
          </div>
          <Button variant="outline" size="sm">
            Marcar todas como lidas
          </Button>
        </div>

        <Tabs defaultValue="all" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="all">
              Todas
              <Badge variant="secondary" className="ml-2">
                8
              </Badge>
            </TabsTrigger>
            <TabsTrigger value="opportunities">Oportunidades</TabsTrigger>
            <TabsTrigger value="achievements">Conquistas</TabsTrigger>
            <TabsTrigger value="social">Social</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-3">
            {/* Notification 1 - Unread */}
            <Card className="border-2 border-primary/30 bg-primary/5">
              <CardContent className="pt-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Briefcase className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">Nova vaga compatível com seu perfil</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          A empresa <span className="font-medium text-foreground">TechCorp Brasil</span> publicou uma
                          vaga de Desenvolvedor Full Stack que combina com suas habilidades.
                        </p>
                      </div>
                      <Badge>Nova</Badge>
                    </div>
                    <div className="flex items-center gap-2 mt-3">
                      <Button size="sm">Ver Vaga</Button>
                      <Button size="sm" variant="ghost">
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                    <p className="text-xs text-muted-foreground mt-3">Há 2 horas</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Notification 2 - Unread */}
            <Card className="border-2 border-secondary/30 bg-secondary/5">
              <CardContent className="pt-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
                    <Trophy className="h-6 w-6 text-secondary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">Você subiu no ranking!</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          Parabéns! Você subiu da posição #15 para #12 no ranking nacional. Continue assim!
                        </p>
                      </div>
                      <Badge>Nova</Badge>
                    </div>
                    <div className="flex items-center gap-2 mt-3">
                      <Button size="sm">Ver Ranking</Button>
                      <Button size="sm" variant="ghost">
                        <Check className="h-4 w-4" />
                      </Button>
                    </div>
                    <p className="text-xs text-muted-foreground mt-3">Há 5 horas</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Notification 3 - Unread */}
            <Card className="border-2 border-accent/30 bg-accent/5">
              <CardContent className="pt-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                    <MessageSquare className="h-6 w-6 text-accent" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">Nova mensagem de recrutador</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          <span className="font-medium text-foreground">Maria Silva</span> da StartupXYZ enviou uma
                          mensagem sobre uma oportunidade.
                        </p>
                      </div>
                      <Badge>Nova</Badge>
                    </div>
                    <div className="flex items-center gap-2 mt-3">
                      <Button size="sm">Ver Mensagem</Button>
                      <Button size="sm" variant="ghost">
                        <Check className="h-4 w-4" />
                      </Button>
                    </div>
                    <p className="text-xs text-muted-foreground mt-3">Há 1 dia</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Notification 4 - Read */}
            <Card className="border-2 opacity-70">
              <CardContent className="pt-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center">
                    <Star className="h-6 w-6 text-success" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">Conquista desbloqueada!</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          Você desbloqueou a conquista "Top Performer" por alcançar o top 10% do ranking.
                        </p>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground mt-3">Há 3 dias</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Notification 5 - Read */}
            <Card className="border-2 opacity-70">
              <CardContent className="pt-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">Seu perfil foi visualizado</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          Seu perfil foi visualizado por 15 recrutadores esta semana. Mantenha-o atualizado!
                        </p>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground mt-3">Há 5 dias</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="opportunities">
            <p className="text-center text-muted-foreground py-8">Notificações de oportunidades...</p>
          </TabsContent>

          <TabsContent value="achievements">
            <p className="text-center text-muted-foreground py-8">Notificações de conquistas...</p>
          </TabsContent>

          <TabsContent value="social">
            <p className="text-center text-muted-foreground py-8">Notificações sociais...</p>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
