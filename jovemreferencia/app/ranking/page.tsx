import { Navigation } from "@/components/navigation"
import { Trophy, TrendingUp, Crown, Search } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { areas } from "@/lib/areas"

export default function RankingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-4xl font-bold text-foreground mb-3">Ranking Nacional</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Compete com estudantes de todo o Brasil e mostre suas habilidades
          </p>
        </div>

        <Card className="mb-8 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/5 border-2 shadow-xl">
          <CardContent className="pt-12 pb-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {/* 2nd Place */}
              <div className="flex flex-col items-center order-2 md:order-1 group">
                <div className="relative mb-6">
                  <div className="absolute inset-0 bg-secondary/20 rounded-full blur-xl group-hover:blur-2xl transition-all" />
                  <Avatar className="h-28 w-28 border-4 border-secondary shadow-xl relative">
                    <AvatarImage src="/diverse-student-profiles.png" alt="Maria Santos" />
                    <AvatarFallback>MS</AvatarFallback>
                  </Avatar>
                  <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-secondary text-secondary-foreground rounded-full w-12 h-12 flex items-center justify-center font-bold text-lg shadow-lg">
                    2
                  </div>
                </div>
                <h3 className="font-bold text-foreground text-xl mb-1">Maria Santos</h3>
                <p className="text-sm text-muted-foreground mb-3">Desenvolvedora Frontend</p>
                <div className="flex items-center gap-2 text-secondary">
                  <Trophy className="h-5 w-5" />
                  <span className="font-bold text-lg">2.680 pts</span>
                </div>
              </div>

              {/* 1st Place */}
              <div className="flex flex-col items-center order-1 md:order-2 group">
                <Crown className="h-10 w-10 text-primary mb-3 animate-bounce" />
                <div className="relative mb-6">
                  <div className="absolute inset-0 bg-primary/30 rounded-full blur-2xl group-hover:blur-3xl transition-all" />
                  <Avatar className="h-36 w-36 border-4 border-primary shadow-2xl relative">
                    <AvatarImage src="/diverse-student-profiles.png" alt="Carlos Oliveira" />
                    <AvatarFallback>CO</AvatarFallback>
                  </Avatar>
                  <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground rounded-full w-14 h-14 flex items-center justify-center font-bold text-xl shadow-xl">
                    1
                  </div>
                </div>
                <h3 className="font-bold text-foreground text-2xl mb-1">Carlos Oliveira</h3>
                <p className="text-sm text-muted-foreground mb-3">Desenvolvedor Full Stack</p>
                <div className="flex items-center gap-2 text-primary">
                  <Trophy className="h-6 w-6" />
                  <span className="font-bold text-2xl">3.120 pts</span>
                </div>
              </div>

              {/* 3rd Place */}
              <div className="flex flex-col items-center order-3 group">
                <div className="relative mb-6">
                  <div className="absolute inset-0 bg-accent/20 rounded-full blur-xl group-hover:blur-2xl transition-all" />
                  <Avatar className="h-28 w-28 border-4 border-accent shadow-xl relative">
                    <AvatarImage src="/diverse-student-profiles.png" alt="Ana Costa" />
                    <AvatarFallback>AC</AvatarFallback>
                  </Avatar>
                  <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground rounded-full w-12 h-12 flex items-center justify-center font-bold text-lg shadow-lg">
                    3
                  </div>
                </div>
                <h3 className="font-bold text-foreground text-xl mb-1">Ana Costa</h3>
                <p className="text-sm text-muted-foreground mb-3">Desenvolvedora Backend</p>
                <div className="flex items-center gap-2 text-accent">
                  <Trophy className="h-5 w-5" />
                  <span className="font-bold text-lg">2.590 pts</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-6 border-2 shadow-lg">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Buscar estudantes..." className="pl-10" />
              </div>
              <Select defaultValue="all">
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Área" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas as Áreas</SelectItem>
                  {areas.map((area) => {
                    const Icon = area.icon
                    return (
                      <SelectItem key={area.id} value={area.id}>
                        <div className="flex items-center gap-2">
                          <Icon className={`h-4 w-4 ${area.color}`} />
                          <span>{area.name}</span>
                        </div>
                      </SelectItem>
                    )
                  })}
                </SelectContent>
              </Select>
              <Select defaultValue="all">
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Região" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas as Regiões</SelectItem>
                  <SelectItem value="southeast">Sudeste</SelectItem>
                  <SelectItem value="south">Sul</SelectItem>
                  <SelectItem value="northeast">Nordeste</SelectItem>
                  <SelectItem value="north">Norte</SelectItem>
                  <SelectItem value="midwest">Centro-Oeste</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="all-time">
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Período" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all-time">Todo o Período</SelectItem>
                  <SelectItem value="this-month">Este Mês</SelectItem>
                  <SelectItem value="this-week">Esta Semana</SelectItem>
                  <SelectItem value="today">Hoje</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="overall" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 h-auto p-1">
            <TabsTrigger
              value="overall"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              Geral
            </TabsTrigger>
            <TabsTrigger
              value="projects"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              Projetos
            </TabsTrigger>
            <TabsTrigger
              value="skills"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              Habilidades
            </TabsTrigger>
            <TabsTrigger
              value="activity"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              Atividade
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overall" className="space-y-4">
            <Card className="border-2 border-primary shadow-xl bg-gradient-to-r from-primary/5 to-secondary/5">
              <CardContent className="pt-6 pb-6">
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-14 h-14 rounded-full bg-primary text-primary-foreground font-bold text-xl shadow-lg">
                    12
                  </div>
                  <Avatar className="h-14 w-14 border-2 border-primary">
                    <AvatarImage src="/student-avatar.png" alt="Você" />
                    <AvatarFallback>JS</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-bold text-foreground text-lg">João Silva</h4>
                      <Badge variant="default" className="bg-primary">
                        Você
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">Desenvolvedor Full Stack</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2 justify-end mb-1">
                      <Trophy className="h-5 w-5 text-primary" />
                      <span className="font-bold text-foreground text-lg">2.450 pts</span>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-success font-medium">
                      <TrendingUp className="h-4 w-4" />
                      <span>+120 esta semana</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl">Melhores Estudantes</CardTitle>
                <CardDescription className="text-base">Ranking nacional baseado no desempenho geral</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {/* Rank 4 */}
                  <div className="flex items-center gap-4 p-4 rounded-lg hover:bg-muted/50 transition-all hover:shadow-md">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-muted text-foreground font-bold text-lg">
                      4
                    </div>
                    <Avatar className="h-12 w-12">
                      <AvatarImage src="/diverse-student-profiles.png" alt="Pedro Lima" />
                      <AvatarFallback>PL</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground">Pedro Lima</h4>
                      <p className="text-sm text-muted-foreground">Desenvolvedor Mobile</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-2 justify-end">
                        <Trophy className="h-4 w-4 text-muted-foreground" />
                        <span className="font-bold text-foreground">2.480 pts</span>
                      </div>
                    </div>
                  </div>

                  {/* Rank 5 */}
                  <div className="flex items-center gap-4 p-4 rounded-lg hover:bg-muted/50 transition-all hover:shadow-md">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-muted text-foreground font-bold text-lg">
                      5
                    </div>
                    <Avatar className="h-12 w-12">
                      <AvatarImage src="/diverse-student-profiles.png" alt="Julia Ferreira" />
                      <AvatarFallback>JF</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground">Julia Ferreira</h4>
                      <p className="text-sm text-muted-foreground">Cientista de Dados</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-2 justify-end">
                        <Trophy className="h-4 w-4 text-muted-foreground" />
                        <span className="font-bold text-foreground">2.470 pts</span>
                      </div>
                    </div>
                  </div>

                  {/* Rank 6 */}
                  <div className="flex items-center gap-4 p-4 rounded-lg hover:bg-muted/50 transition-all hover:shadow-md">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-muted text-foreground font-bold text-lg">
                      6
                    </div>
                    <Avatar className="h-12 w-12">
                      <AvatarImage src="/diverse-student-profiles.png" alt="Lucas Almeida" />
                      <AvatarFallback>LA</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground">Lucas Almeida</h4>
                      <p className="text-sm text-muted-foreground">Engenheiro DevOps</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-2 justify-end">
                        <Trophy className="h-4 w-4 text-muted-foreground" />
                        <span className="font-bold text-foreground">2.460 pts</span>
                      </div>
                    </div>
                  </div>

                  {/* Rank 7 */}
                  <div className="flex items-center gap-4 p-4 rounded-lg hover:bg-muted/50 transition-all hover:shadow-md">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-muted text-foreground font-bold text-lg">
                      7
                    </div>
                    <Avatar className="h-12 w-12">
                      <AvatarImage src="/diverse-student-profiles.png" alt="Beatriz Silva" />
                      <AvatarFallback>BS</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground">Beatriz Silva</h4>
                      <p className="text-sm text-muted-foreground">Designer UI/UX</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-2 justify-end">
                        <Trophy className="h-4 w-4 text-muted-foreground" />
                        <span className="font-bold text-foreground">2.455 pts</span>
                      </div>
                    </div>
                  </div>

                  {/* Rank 8 */}
                  <div className="flex items-center gap-4 p-4 rounded-lg hover:bg-muted/50 transition-all hover:shadow-md">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-muted text-foreground font-bold text-lg">
                      8
                    </div>
                    <Avatar className="h-12 w-12">
                      <AvatarImage src="/diverse-student-profiles.png" alt="Rafael Costa" />
                      <AvatarFallback>RC</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground">Rafael Costa</h4>
                      <p className="text-sm text-muted-foreground">Desenvolvedor Backend</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-2 justify-end">
                        <Trophy className="h-4 w-4 text-muted-foreground" />
                        <span className="font-bold text-foreground">2.452 pts</span>
                      </div>
                    </div>
                  </div>

                  {/* Rank 9 */}
                  <div className="flex items-center gap-4 p-4 rounded-lg hover:bg-muted/50 transition-all hover:shadow-md">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-muted text-foreground font-bold text-lg">
                      9
                    </div>
                    <Avatar className="h-12 w-12">
                      <AvatarImage src="/diverse-student-profiles.png" alt="Camila Souza" />
                      <AvatarFallback>CS</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground">Camila Souza</h4>
                      <p className="text-sm text-muted-foreground">Desenvolvedora Frontend</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-2 justify-end">
                        <Trophy className="h-4 w-4 text-muted-foreground" />
                        <span className="font-bold text-foreground">2.451 pts</span>
                      </div>
                    </div>
                  </div>

                  {/* Rank 10 */}
                  <div className="flex items-center gap-4 p-4 rounded-lg hover:bg-muted/50 transition-all hover:shadow-md">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-muted text-foreground font-bold text-lg">
                      10
                    </div>
                    <Avatar className="h-12 w-12">
                      <AvatarImage src="/diverse-student-profiles.png" alt="Gabriel Rocha" />
                      <AvatarFallback>GR</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground">Gabriel Rocha</h4>
                      <p className="text-sm text-muted-foreground">Desenvolvedor Full Stack</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-2 justify-end">
                        <Trophy className="h-4 w-4 text-muted-foreground" />
                        <span className="font-bold text-foreground">2.450 pts</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="projects" className="space-y-4">
            <Card className="border-2 shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl">Maiores Contribuidores</CardTitle>
                <CardDescription className="text-base">
                  Classificados por número e qualidade de projetos concluídos
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { rank: 1, name: "Ana Costa", role: "Desenvolvedora Full Stack", projects: 15, avatar: "AC" },
                    { rank: 2, name: "Carlos Oliveira", role: "Desenvolvedor Backend", projects: 14, avatar: "CO" },
                    { rank: 3, name: "Maria Santos", role: "Desenvolvedora Frontend", projects: 13, avatar: "MS" },
                    { rank: 4, name: "Pedro Lima", role: "Desenvolvedor Mobile", projects: 12, avatar: "PL" },
                    { rank: 5, name: "Julia Ferreira", role: "Cientista de Dados", projects: 11, avatar: "JF" },
                  ].map((student) => (
                    <div
                      key={student.rank}
                      className="flex items-center gap-4 p-4 rounded-lg hover:bg-muted/50 transition-all hover:shadow-md"
                    >
                      <div className="flex items-center justify-center w-12 h-12 rounded-full bg-muted text-foreground font-bold text-lg">
                        {student.rank}
                      </div>
                      <Avatar className="h-12 w-12">
                        <AvatarImage src="/diverse-student-profiles.png" alt={student.name} />
                        <AvatarFallback>{student.avatar}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <h4 className="font-semibold text-foreground">{student.name}</h4>
                        <p className="text-sm text-muted-foreground">{student.role}</p>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-foreground">{student.projects} projetos</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="skills" className="space-y-4">
            <Card className="border-2 shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl">Estudantes Mais Habilidosos</CardTitle>
                <CardDescription className="text-base">
                  Classificados por domínio e diversidade de habilidades
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { rank: 1, name: "Maria Santos", role: "Especialista Frontend", skills: 18, avatar: "MS" },
                    { rank: 2, name: "Lucas Almeida", role: "Engenheiro DevOps", skills: 16, avatar: "LA" },
                    { rank: 3, name: "Julia Ferreira", role: "Cientista de Dados", skills: 15, avatar: "JF" },
                    { rank: 4, name: "Carlos Oliveira", role: "Desenvolvedor Full Stack", skills: 14, avatar: "CO" },
                    { rank: 5, name: "Pedro Lima", role: "Desenvolvedor Mobile", skills: 13, avatar: "PL" },
                  ].map((student) => (
                    <div
                      key={student.rank}
                      className="flex items-center gap-4 p-4 rounded-lg hover:bg-muted/50 transition-all hover:shadow-md"
                    >
                      <div className="flex items-center justify-center w-12 h-12 rounded-full bg-muted text-foreground font-bold text-lg">
                        {student.rank}
                      </div>
                      <Avatar className="h-12 w-12">
                        <AvatarImage src="/diverse-student-profiles.png" alt={student.name} />
                        <AvatarFallback>{student.avatar}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <h4 className="font-semibold text-foreground">{student.name}</h4>
                        <p className="text-sm text-muted-foreground">{student.role}</p>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-foreground">{student.skills} habilidades</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="activity" className="space-y-4">
            <Card className="border-2 shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl">Estudantes Mais Ativos</CardTitle>
                <CardDescription className="text-base">
                  Classificados por atividade recente e engajamento
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { rank: 1, name: "Pedro Lima", role: "Desenvolvedor Mobile", activity: "95%", avatar: "PL" },
                    { rank: 2, name: "Camila Souza", role: "Desenvolvedora Frontend", activity: "92%", avatar: "CS" },
                    { rank: 3, name: "Rafael Costa", role: "Desenvolvedor Backend", activity: "89%", avatar: "RC" },
                    { rank: 4, name: "Beatriz Silva", role: "Designer UI/UX", activity: "87%", avatar: "BS" },
                    { rank: 5, name: "Gabriel Rocha", role: "Desenvolvedor Full Stack", activity: "85%", avatar: "GR" },
                  ].map((student) => (
                    <div
                      key={student.rank}
                      className="flex items-center gap-4 p-4 rounded-lg hover:bg-muted/50 transition-all hover:shadow-md"
                    >
                      <div className="flex items-center justify-center w-12 h-12 rounded-full bg-muted text-foreground font-bold text-lg">
                        {student.rank}
                      </div>
                      <Avatar className="h-12 w-12">
                        <AvatarImage src="/diverse-student-profiles.png" alt={student.name} />
                        <AvatarFallback>{student.avatar}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <h4 className="font-semibold text-foreground">{student.name}</h4>
                        <p className="text-sm text-muted-foreground">{student.role}</p>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-success">{student.activity} ativo</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
