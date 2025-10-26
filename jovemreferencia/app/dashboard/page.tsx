import { Trophy, Target, TrendingUp, Award, Plus, Edit, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Navigation } from "@/components/navigation"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        {/* Profile Header */}
        <div className="mb-8">
          <Card className="border-2">
            <CardContent className="pt-8 pb-8">
              <div className="flex flex-col md:flex-row gap-6">
                <Avatar className="h-28 w-28 border-4 border-primary/20">
                  <AvatarImage src="/diverse-student-profiles.png" alt="João Silva" />
                  <AvatarFallback>JS</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h2 className="text-3xl font-bold text-foreground mb-1">João Silva</h2>
                      <p className="text-lg text-muted-foreground">Desenvolvedor Full Stack</p>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="gap-2 bg-transparent">
                        <Eye className="h-4 w-4" />
                        Ver Perfil Público
                      </Button>
                      <Button size="sm" className="gap-2">
                        <Edit className="h-4 w-4" />
                        Editar Perfil
                      </Button>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <Badge variant="secondary" className="text-sm">
                      React
                    </Badge>
                    <Badge variant="secondary" className="text-sm">
                      Node.js
                    </Badge>
                    <Badge variant="secondary" className="text-sm">
                      TypeScript
                    </Badge>
                    <Badge variant="secondary" className="text-sm">
                      Python
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Desenvolvedor apaixonado por criar aplicações web inovadoras e resolver problemas complexos.
                    Atualmente aprendendo IA/ML e tecnologias cloud.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="border-2 hover:border-primary/50 transition-all">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Pontos Totais</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10">
                  <Trophy className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <span className="text-3xl font-bold text-foreground">2.450</span>
                  <p className="text-xs text-success mt-1">+120 esta semana</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-secondary/50 transition-all">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Posição no Ranking</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-secondary/10">
                  <Award className="h-6 w-6 text-secondary" />
                </div>
                <div>
                  <span className="text-3xl font-bold text-foreground">#12</span>
                  <p className="text-xs text-muted-foreground mt-1">Top 5% nacional</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-accent/50 transition-all">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Projetos</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-accent/10">
                  <Target className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <span className="text-3xl font-bold text-foreground">8</span>
                  <p className="text-xs text-muted-foreground mt-1">3 em andamento</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-chart-4/50 transition-all">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Visualizações</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-chart-4/10">
                  <TrendingUp className="h-6 w-6 text-chart-4" />
                </div>
                <div>
                  <span className="text-3xl font-bold text-foreground">342</span>
                  <p className="text-xs text-success mt-1">+28 este mês</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="projects" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="projects">Projetos</TabsTrigger>
            <TabsTrigger value="skills">Habilidades</TabsTrigger>
            <TabsTrigger value="achievements">Conquistas</TabsTrigger>
            <TabsTrigger value="activity">Atividade</TabsTrigger>
          </TabsList>

          <TabsContent value="projects" className="space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-semibold text-foreground">Meus Projetos</h3>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Adicionar Projeto
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Project Card 1 */}
              <Card className="border-2 hover:border-primary/30 transition-all">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">Plataforma E-commerce</CardTitle>
                      <CardDescription>Aplicação web full-stack</CardDescription>
                    </div>
                    <Badge>Em Andamento</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                    Plataforma moderna de e-commerce construída com Next.js, com gerenciamento de estoque em tempo real
                    e integração de pagamentos.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <Badge variant="outline" className="text-xs">
                      Next.js
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      PostgreSQL
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      Stripe
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Progresso</span>
                      <span className="font-medium text-foreground">65%</span>
                    </div>
                    <Progress value={65} className="h-2" />
                  </div>
                  <div className="flex gap-2 mt-4">
                    <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                      Ver Detalhes
                    </Button>
                    <Button size="sm" className="flex-1">
                      Continuar
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Project Card 2 */}
              <Card className="border-2 hover:border-primary/30 transition-all">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">Assistente de Chat IA</CardTitle>
                      <CardDescription>Projeto de machine learning</CardDescription>
                    </div>
                    <Badge variant="secondary">Concluído</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                    Chatbot inteligente usando processamento de linguagem natural para fornecer suporte ao cliente e
                    responder perguntas.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <Badge variant="outline" className="text-xs">
                      Python
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      TensorFlow
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      FastAPI
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Progresso</span>
                      <span className="font-medium text-foreground">100%</span>
                    </div>
                    <Progress value={100} className="h-2" />
                  </div>
                  <div className="flex gap-2 mt-4">
                    <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                      Ver Detalhes
                    </Button>
                    <Button size="sm" className="flex-1">
                      Compartilhar
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Project Card 3 */}
              <Card className="border-2 hover:border-primary/30 transition-all">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">App de Gerenciamento de Tarefas</CardTitle>
                      <CardDescription>Aplicação mobile</CardDescription>
                    </div>
                    <Badge>Em Andamento</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                    App mobile multiplataforma para colaboração em equipe e gerenciamento de projetos com atualizações
                    em tempo real.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <Badge variant="outline" className="text-xs">
                      React Native
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      Firebase
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      Redux
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Progresso</span>
                      <span className="font-medium text-foreground">40%</span>
                    </div>
                    <Progress value={40} className="h-2" />
                  </div>
                  <div className="flex gap-2 mt-4">
                    <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                      Ver Detalhes
                    </Button>
                    <Button size="sm" className="flex-1">
                      Continuar
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Project Card 4 */}
              <Card className="border-2 hover:border-primary/30 transition-all">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">Site Portfolio</CardTitle>
                      <CardDescription>Projeto pessoal</CardDescription>
                    </div>
                    <Badge variant="secondary">Concluído</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                    Site portfolio responsivo apresentando meus projetos e habilidades com animações e interações
                    modernas.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <Badge variant="outline" className="text-xs">
                      React
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      Tailwind
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      Framer Motion
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Progresso</span>
                      <span className="font-medium text-foreground">100%</span>
                    </div>
                    <Progress value={100} className="h-2" />
                  </div>
                  <div className="flex gap-2 mt-4">
                    <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                      Ver Detalhes
                    </Button>
                    <Button size="sm" className="flex-1">
                      Compartilhar
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="skills" className="space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-semibold text-foreground">Habilidades & Expertise</h3>
              <Button variant="outline" className="gap-2 bg-transparent">
                <Plus className="h-4 w-4" />
                Adicionar Habilidade
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Frontend Skills */}
              <Card className="border-2">
                <CardHeader>
                  <CardTitle>Desenvolvimento Frontend</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { name: "React", level: "Avançado", value: 90 },
                    { name: "TypeScript", level: "Intermediário", value: 75 },
                    { name: "CSS/Tailwind", level: "Avançado", value: 85 },
                    { name: "Next.js", level: "Intermediário", value: 70 },
                  ].map((skill) => (
                    <div key={skill.name} className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium text-foreground">{skill.name}</span>
                        <span className="text-muted-foreground">{skill.level}</span>
                      </div>
                      <Progress value={skill.value} className="h-2" />
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Backend Skills */}
              <Card className="border-2">
                <CardHeader>
                  <CardTitle>Desenvolvimento Backend</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { name: "Node.js", level: "Avançado", value: 85 },
                    { name: "Python", level: "Intermediário", value: 70 },
                    { name: "PostgreSQL", level: "Intermediário", value: 65 },
                    { name: "REST APIs", level: "Avançado", value: 80 },
                  ].map((skill) => (
                    <div key={skill.name} className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium text-foreground">{skill.name}</span>
                        <span className="text-muted-foreground">{skill.level}</span>
                      </div>
                      <Progress value={skill.value} className="h-2" />
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Tools & Technologies */}
              <Card className="border-2">
                <CardHeader>
                  <CardTitle>Ferramentas & Tecnologias</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-foreground">Git/GitHub</span>
                      <span className="text-muted-foreground">Avançado</span>
                    </div>
                    <Progress value={90} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-foreground">Docker</span>
                      <span className="text-muted-foreground">Iniciante</span>
                    </div>
                    <Progress value={40} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-foreground">AWS</span>
                      <span className="text-muted-foreground">Iniciante</span>
                    </div>
                    <Progress value={35} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-foreground">CI/CD</span>
                      <span className="text-muted-foreground">Intermediário</span>
                    </div>
                    <Progress value={60} className="h-2" />
                  </div>
                </CardContent>
              </Card>

              {/* Soft Skills */}
              <Card className="border-2">
                <CardHeader>
                  <CardTitle>Habilidades Interpessoais</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-foreground">Resolução de Problemas</span>
                      <span className="text-muted-foreground">Avançado</span>
                    </div>
                    <Progress value={88} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-foreground">Colaboração em Equipe</span>
                      <span className="text-muted-foreground">Avançado</span>
                    </div>
                    <Progress value={85} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-foreground">Comunicação</span>
                      <span className="text-muted-foreground">Intermediário</span>
                    </div>
                    <Progress value={75} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-foreground">Gestão de Tempo</span>
                      <span className="text-muted-foreground">Avançado</span>
                    </div>
                    <Progress value={80} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="achievements" className="space-y-4">
            <h3 className="text-2xl font-semibold text-foreground mb-4">Conquistas & Badges</h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  icon: Trophy,
                  title: "Primeiro Projeto",
                  desc: "Completou seu primeiro projeto",
                  unlocked: true,
                  color: "primary",
                },
                {
                  icon: Award,
                  title: "Top Performer",
                  desc: "Alcançou top 10% no ranking",
                  unlocked: true,
                  color: "secondary",
                },
                {
                  icon: Target,
                  title: "Mestre em Habilidades",
                  desc: "Dominou 5 habilidades técnicas",
                  unlocked: true,
                  color: "success",
                },
                {
                  icon: TrendingUp,
                  title: "Estrela em Ascensão",
                  desc: "100+ visualizações em um mês",
                  unlocked: true,
                  color: "chart-4",
                },
                {
                  icon: Trophy,
                  title: "Maratona de Projetos",
                  desc: "Complete 10 projetos",
                  unlocked: false,
                  color: "muted",
                },
                { icon: Award, title: "Campeão", desc: "Alcance a posição #1", unlocked: false, color: "muted" },
              ].map((achievement, i) => {
                const Icon = achievement.icon
                return (
                  <Card key={i} className={`text-center border-2 ${!achievement.unlocked && "opacity-60"}`}>
                    <CardContent className="pt-8 pb-8">
                      <div
                        className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-${achievement.color}/10 mb-4`}
                      >
                        <Icon className={`h-8 w-8 text-${achievement.color}`} />
                      </div>
                      <h4 className="font-semibold text-foreground mb-2">{achievement.title}</h4>
                      <p className="text-sm text-muted-foreground">{achievement.desc}</p>
                      <Badge variant={achievement.unlocked ? "secondary" : "outline"} className="mt-3">
                        {achievement.unlocked ? "Desbloqueado" : "Bloqueado"}
                      </Badge>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>

          <TabsContent value="activity" className="space-y-4">
            <h3 className="text-2xl font-semibold text-foreground mb-4">Atividade Recente</h3>

            <Card className="border-2">
              <CardContent className="pt-6">
                <div className="space-y-6">
                  {[
                    {
                      icon: Trophy,
                      title: "Ganhou 50 pontos",
                      desc: 'Completou projeto "Assistente de Chat IA"',
                      time: "2 horas atrás",
                      color: "primary",
                    },
                    {
                      icon: Target,
                      title: "Iniciou novo projeto",
                      desc: "App de Gerenciamento de Tarefas",
                      time: "1 dia atrás",
                      color: "secondary",
                    },
                    {
                      icon: Award,
                      title: "Desbloqueou conquista",
                      desc: "Badge Top Performer conquistado",
                      time: "3 dias atrás",
                      color: "success",
                    },
                    {
                      icon: TrendingUp,
                      title: "Nível de habilidade aumentou",
                      desc: "React: Intermediário → Avançado",
                      time: "5 dias atrás",
                      color: "chart-4",
                    },
                    {
                      icon: Trophy,
                      title: "Ranking melhorou",
                      desc: "Subiu da posição #15 para #12",
                      time: "1 semana atrás",
                      color: "primary",
                    },
                  ].map((activity, i) => {
                    const Icon = activity.icon
                    return (
                      <div key={i} className="flex gap-4">
                        <div
                          className={`flex-shrink-0 w-12 h-12 rounded-xl bg-${activity.color}/10 flex items-center justify-center`}
                        >
                          <Icon className={`h-6 w-6 text-${activity.color}`} />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-foreground">{activity.title}</p>
                          <p className="text-sm text-muted-foreground">{activity.desc}</p>
                          <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
