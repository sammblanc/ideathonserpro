import { Search, Filter, MapPin, Clock, Briefcase, Building2, GraduationCap, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Navigation } from "@/components/navigation"
import { areas } from "@/lib/areas"

export default function OpportunitiesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">Oportunidades</h2>
          <p className="text-lg text-muted-foreground">
            Descubra vagas, projetos de EJ e programas de extensão perfeitos para você
          </p>
        </div>

        {/* Search and Filters */}
        <Card className="mb-6 border-2">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Buscar por título, empresa ou habilidade..." className="pl-10" />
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
                  <SelectValue placeholder="Localização" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas as Regiões</SelectItem>
                  <SelectItem value="sp">São Paulo</SelectItem>
                  <SelectItem value="rj">Rio de Janeiro</SelectItem>
                  <SelectItem value="mg">Minas Gerais</SelectItem>
                  <SelectItem value="remote">Remoto</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" className="gap-2 bg-transparent">
                <Filter className="h-4 w-4" />
                Filtros
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Tabs for Different Opportunity Types */}
        <Tabs defaultValue="all" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="all">Todas</TabsTrigger>
            <TabsTrigger value="jobs">Vagas</TabsTrigger>
            <TabsTrigger value="ej">Projetos EJ</TabsTrigger>
            <TabsTrigger value="extension">Extensão</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-muted-foreground">Mostrando 247 oportunidades</p>
              <Select defaultValue="recent">
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Ordenar por" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="recent">Mais Recentes</SelectItem>
                  <SelectItem value="relevant">Mais Relevantes</SelectItem>
                  <SelectItem value="salary">Maior Salário</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {/* Job Opportunity 1 */}
              <Card className="border-2 hover:border-primary/50 transition-all hover:shadow-lg">
                <CardContent className="pt-6">
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="flex items-center justify-center w-16 h-16 rounded-xl bg-primary/10 flex-shrink-0">
                      <Building2 className="h-8 w-8 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-xl font-bold text-foreground mb-1">Desenvolvedor Full Stack Júnior</h3>
                          <p className="text-muted-foreground mb-2">TechCorp Brasil</p>
                          <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <MapPin className="h-4 w-4" />
                              São Paulo, SP
                            </div>
                            <div className="flex items-center gap-1">
                              <Briefcase className="h-4 w-4" />
                              CLT - Júnior
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              Publicado há 2 dias
                            </div>
                          </div>
                        </div>
                        <Badge className="bg-primary text-primary-foreground">Vaga</Badge>
                      </div>

                      <p className="text-sm text-foreground leading-relaxed mb-4">
                        Buscamos desenvolvedor júnior para atuar em projetos inovadores com React e Node.js. Oferecemos
                        ambiente colaborativo, mentorias e oportunidades de crescimento.
                      </p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        <Badge variant="secondary">React</Badge>
                        <Badge variant="secondary">Node.js</Badge>
                        <Badge variant="secondary">TypeScript</Badge>
                        <Badge variant="secondary">PostgreSQL</Badge>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="text-sm">
                          <span className="font-bold text-foreground">R$ 4.000 - R$ 6.000</span>
                          <span className="text-muted-foreground"> /mês</span>
                        </div>
                        <Button>Ver Detalhes</Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* EJ Project Opportunity */}
              <Card className="border-2 hover:border-secondary/50 transition-all hover:shadow-lg">
                <CardContent className="pt-6">
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="flex items-center justify-center w-16 h-16 rounded-xl bg-secondary/10 flex-shrink-0">
                      <Users className="h-8 w-8 text-secondary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-xl font-bold text-foreground mb-1">Sistema de Automação Industrial</h3>
                          <p className="text-muted-foreground mb-2">Empresa Júnior de Engenharia - UFMG</p>
                          <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <MapPin className="h-4 w-4" />
                              Belo Horizonte, MG
                            </div>
                            <div className="flex items-center gap-1">
                              <Users className="h-4 w-4" />
                              4-6 membros
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              Publicado há 1 semana
                            </div>
                          </div>
                        </div>
                        <Badge className="bg-secondary text-secondary-foreground">Projeto EJ</Badge>
                      </div>

                      <p className="text-sm text-foreground leading-relaxed mb-4">
                        Desenvolvimento de sistema de automação para indústria local. Projeto real com impacto direto no
                        cliente e oportunidade de aprendizado em IoT e sistemas embarcados.
                      </p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        <Badge variant="secondary">Python</Badge>
                        <Badge variant="secondary">IoT</Badge>
                        <Badge variant="secondary">Arduino</Badge>
                        <Badge variant="secondary">React</Badge>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="text-sm">
                          <span className="font-bold text-foreground">6 meses</span>
                          <span className="text-muted-foreground"> de duração</span>
                        </div>
                        <Button>Ver Detalhes</Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Extension Project */}
              <Card className="border-2 hover:border-accent/50 transition-all hover:shadow-lg">
                <CardContent className="pt-6">
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="flex items-center justify-center w-16 h-16 rounded-xl bg-accent/10 flex-shrink-0">
                      <GraduationCap className="h-8 w-8 text-accent" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-xl font-bold text-foreground mb-1">Inclusão Digital para Comunidades</h3>
                          <p className="text-muted-foreground mb-2">Núcleo de Extensão - UFMG</p>
                          <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <MapPin className="h-4 w-4" />
                              Belo Horizonte, MG
                            </div>
                            <div className="flex items-center gap-1">
                              <Users className="h-4 w-4" />
                              Voluntário
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              Publicado há 3 dias
                            </div>
                          </div>
                        </div>
                        <Badge className="bg-accent text-accent-foreground">Extensão</Badge>
                      </div>

                      <p className="text-sm text-foreground leading-relaxed mb-4">
                        Projeto de inclusão digital para comunidades carentes. Ensine programação básica e ajude a
                        transformar vidas através da tecnologia. Certificado de horas complementares.
                      </p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        <Badge variant="secondary">Ensino</Badge>
                        <Badge variant="secondary">HTML/CSS</Badge>
                        <Badge variant="secondary">JavaScript</Badge>
                        <Badge variant="secondary">Impacto Social</Badge>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="text-sm">
                          <span className="font-bold text-foreground">40 horas</span>
                          <span className="text-muted-foreground"> complementares</span>
                        </div>
                        <Button>Ver Detalhes</Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Job Opportunity 2 */}
              <Card className="border-2 hover:border-primary/50 transition-all hover:shadow-lg">
                <CardContent className="pt-6">
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="flex items-center justify-center w-16 h-16 rounded-xl bg-primary/10 flex-shrink-0">
                      <Building2 className="h-8 w-8 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-xl font-bold text-foreground mb-1">Estágio em Data Science</h3>
                          <p className="text-muted-foreground mb-2">DataLab Analytics</p>
                          <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <MapPin className="h-4 w-4" />
                              Rio de Janeiro, RJ
                            </div>
                            <div className="flex items-center gap-1">
                              <Briefcase className="h-4 w-4" />
                              Estágio
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              Publicado há 5 dias
                            </div>
                          </div>
                        </div>
                        <Badge className="bg-primary text-primary-foreground">Vaga</Badge>
                      </div>

                      <p className="text-sm text-foreground leading-relaxed mb-4">
                        Oportunidade para trabalhar com análise de dados e machine learning em projetos reais. Ambiente
                        de aprendizado com profissionais experientes.
                      </p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        <Badge variant="secondary">Python</Badge>
                        <Badge variant="secondary">Pandas</Badge>
                        <Badge variant="secondary">Machine Learning</Badge>
                        <Badge variant="secondary">SQL</Badge>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="text-sm">
                          <span className="font-bold text-foreground">R$ 1.800 - R$ 2.500</span>
                          <span className="text-muted-foreground"> /mês</span>
                        </div>
                        <Button>Ver Detalhes</Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Remote Job */}
              <Card className="border-2 hover:border-primary/50 transition-all hover:shadow-lg">
                <CardContent className="pt-6">
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="flex items-center justify-center w-16 h-16 rounded-xl bg-primary/10 flex-shrink-0">
                      <Building2 className="h-8 w-8 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-xl font-bold text-foreground mb-1">Desenvolvedor Frontend React</h3>
                          <p className="text-muted-foreground mb-2">StartupXYZ</p>
                          <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <MapPin className="h-4 w-4" />
                              Remoto
                            </div>
                            <div className="flex items-center gap-1">
                              <Briefcase className="h-4 w-4" />
                              PJ - Pleno
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              Publicado há 1 dia
                            </div>
                          </div>
                        </div>
                        <Badge className="bg-primary text-primary-foreground">Vaga</Badge>
                      </div>

                      <p className="text-sm text-foreground leading-relaxed mb-4">
                        Trabalhe remotamente em uma startup em crescimento. Buscamos desenvolvedor frontend apaixonado
                        por criar interfaces incríveis e performáticas.
                      </p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        <Badge variant="secondary">React</Badge>
                        <Badge variant="secondary">Next.js</Badge>
                        <Badge variant="secondary">TypeScript</Badge>
                        <Badge variant="secondary">Tailwind CSS</Badge>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="text-sm">
                          <span className="font-bold text-foreground">R$ 6.000 - R$ 9.000</span>
                          <span className="text-muted-foreground"> /mês</span>
                        </div>
                        <Button>Ver Detalhes</Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-center gap-2 pt-6">
              <Button variant="outline" size="sm" disabled>
                Anterior
              </Button>
              <Button variant="outline" size="sm" className="bg-primary text-primary-foreground">
                1
              </Button>
              <Button variant="outline" size="sm">
                2
              </Button>
              <Button variant="outline" size="sm">
                3
              </Button>
              <Button variant="outline" size="sm">
                4
              </Button>
              <Button variant="outline" size="sm">
                Próximo
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="jobs">
            <p className="text-center text-muted-foreground py-8">Filtrado apenas vagas de emprego...</p>
          </TabsContent>

          <TabsContent value="ej">
            <p className="text-center text-muted-foreground py-8">Filtrado apenas projetos de Empresa Júnior...</p>
          </TabsContent>

          <TabsContent value="extension">
            <p className="text-center text-muted-foreground py-8">Filtrado apenas projetos de extensão...</p>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
