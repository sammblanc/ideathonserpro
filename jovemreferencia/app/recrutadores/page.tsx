import { Search, Filter, MapPin, Briefcase, Star, TrendingUp, ExternalLink, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Navigation } from "@/components/navigation"
import { areas } from "@/lib/areas"

export default function RecruitersPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">Descubra os Melhores Talentos</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Busque e conecte-se com estudantes talentosos de todas as áreas em todo o Brasil
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-4 border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Filter className="h-5 w-5" />
                  Filtros
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  <Label className="text-sm font-semibold text-foreground">Área de Atuação</Label>
                  <Select defaultValue="all">
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione a área" />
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
                </div>

                <Separator />

                {/* Location Filter */}
                <div className="space-y-3">
                  <Label className="text-sm font-semibold text-foreground">Localização</Label>
                  <Select defaultValue="all">
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione a região" />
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
                </div>

                <Separator />

                {/* Experience Level */}
                <div className="space-y-3">
                  <Label className="text-sm font-semibold text-foreground">Nível de Experiência</Label>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="junior" defaultChecked />
                      <Label htmlFor="junior" className="text-sm font-normal cursor-pointer">
                        Júnior (0-2 anos)
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="mid" />
                      <Label htmlFor="mid" className="text-sm font-normal cursor-pointer">
                        Pleno (2-5 anos)
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="senior" />
                      <Label htmlFor="senior" className="text-sm font-normal cursor-pointer">
                        Sênior (5+ anos)
                      </Label>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-3">
                  <Label className="text-sm font-semibold text-foreground">Habilidades</Label>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="skill1" />
                      <Label htmlFor="skill1" className="text-sm font-normal cursor-pointer">
                        Liderança
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="skill2" />
                      <Label htmlFor="skill2" className="text-sm font-normal cursor-pointer">
                        Gestão de Projetos
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="skill3" />
                      <Label htmlFor="skill3" className="text-sm font-normal cursor-pointer">
                        Comunicação
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="skill4" />
                      <Label htmlFor="skill4" className="text-sm font-normal cursor-pointer">
                        Trabalho em Equipe
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="skill5" />
                      <Label htmlFor="skill5" className="text-sm font-normal cursor-pointer">
                        Resolução de Problemas
                      </Label>
                    </div>
                  </div>
                  <Button variant="link" className="h-auto p-0 text-sm">
                    Mostrar mais habilidades
                  </Button>
                </div>

                <Separator />

                {/* Availability */}
                <div className="space-y-3">
                  <Label className="text-sm font-semibold text-foreground">Disponibilidade</Label>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="immediate" />
                      <Label htmlFor="immediate" className="text-sm font-normal cursor-pointer">
                        Imediata
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="1month" />
                      <Label htmlFor="1month" className="text-sm font-normal cursor-pointer">
                        Em até 1 mês
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="3months" />
                      <Label htmlFor="3months" className="text-sm font-normal cursor-pointer">
                        Em até 3 meses
                      </Label>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Ranking */}
                <div className="space-y-3">
                  <Label className="text-sm font-semibold text-foreground">Ranking</Label>
                  <Select defaultValue="all">
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione o ranking" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todos os Rankings</SelectItem>
                      <SelectItem value="top10">Top 10%</SelectItem>
                      <SelectItem value="top25">Top 25%</SelectItem>
                      <SelectItem value="top50">Top 50%</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button className="w-full">Aplicar Filtros</Button>
              </CardContent>
            </Card>
          </div>

          {/* Results Section */}
          <div className="lg:col-span-3 space-y-6">
            {/* Search Bar */}
            <Card className="border-2">
              <CardContent className="pt-6">
                <div className="flex flex-col md:flex-row gap-3">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Buscar por nome, habilidades ou cargo..." className="pl-10" />
                  </div>
                  <Select defaultValue="relevance">
                    <SelectTrigger className="w-full md:w-48">
                      <SelectValue placeholder="Ordenar por" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="relevance">Mais Relevantes</SelectItem>
                      <SelectItem value="ranking">Maior Ranking</SelectItem>
                      <SelectItem value="projects">Mais Projetos</SelectItem>
                      <SelectItem value="recent">Recentemente Ativos</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Results Count */}
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">Mostrando 247 candidatos</p>
              <Button variant="outline" size="sm">
                Salvar Busca
              </Button>
            </div>

            {/* Candidate Cards */}
            <div className="space-y-4">
              {/* Candidate 1 */}
              <Card className="border-2 hover:border-primary/50 transition-all hover:shadow-lg">
                <CardContent className="pt-6">
                  <div className="flex flex-col md:flex-row gap-6">
                    <Avatar className="h-20 w-20">
                      <AvatarImage src="/diverse-student-profiles.png" alt="João Silva" />
                      <AvatarFallback>JS</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-xl font-bold text-foreground mb-1">João Silva</h3>
                          <p className="text-muted-foreground mb-2">Desenvolvedor Full Stack</p>
                          <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              São Paulo, SP
                            </div>
                            <div className="flex items-center gap-1">
                              <Briefcase className="h-3 w-3" />2 anos de experiência
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-1 text-primary mb-1">
                            <Star className="h-4 w-4 fill-primary" />
                            <span className="font-bold">#12</span>
                          </div>
                          <p className="text-xs text-muted-foreground">Ranking Nacional</p>
                        </div>
                      </div>

                      <p className="text-sm text-foreground leading-relaxed mb-4">
                        Desenvolvedor full-stack apaixonado com expertise em React, Node.js e tecnologias cloud. Forte
                        capacidade de resolução de problemas com histórico de entrega de projetos de alta qualidade.
                      </p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        <Badge variant="secondary">React</Badge>
                        <Badge variant="secondary">Node.js</Badge>
                        <Badge variant="secondary">TypeScript</Badge>
                        <Badge variant="secondary">PostgreSQL</Badge>
                        <Badge variant="secondary">AWS</Badge>
                      </div>

                      <div className="flex items-center gap-3 mb-4">
                        <div className="flex items-center gap-1 text-sm">
                          <TrendingUp className="h-4 w-4 text-success" />
                          <span className="text-muted-foreground">8 projetos concluídos</span>
                        </div>
                        <Separator orientation="vertical" className="h-4" />
                        <div className="text-sm text-muted-foreground">Disponível imediatamente</div>
                      </div>

                      <div className="flex gap-2">
                        <Button size="sm">
                          <ExternalLink className="h-4 w-4 mr-2" />
                          Ver Perfil
                        </Button>
                        <Button size="sm" variant="outline" className="bg-transparent">
                          <Mail className="h-4 w-4 mr-2" />
                          Contatar
                        </Button>
                        <Button size="sm" variant="outline" className="bg-transparent">
                          <Star className="h-4 w-4 mr-2" />
                          Salvar
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Candidate 2 */}
              <Card className="border-2 hover:border-primary/50 transition-all hover:shadow-lg">
                <CardContent className="pt-6">
                  <div className="flex flex-col md:flex-row gap-6">
                    <Avatar className="h-20 w-20">
                      <AvatarImage src="/diverse-student-profiles.png" alt="Maria Santos" />
                      <AvatarFallback>MS</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-xl font-bold text-foreground mb-1">Maria Santos</h3>
                          <p className="text-muted-foreground mb-2">Desenvolvedora Frontend</p>
                          <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              Rio de Janeiro, RJ
                            </div>
                            <div className="flex items-center gap-1">
                              <Briefcase className="h-3 w-3" />
                              1.5 anos de experiência
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-1 text-secondary mb-1">
                            <Star className="h-4 w-4 fill-secondary" />
                            <span className="font-bold">#2</span>
                          </div>
                          <p className="text-xs text-muted-foreground">Ranking Nacional</p>
                        </div>
                      </div>

                      <p className="text-sm text-foreground leading-relaxed mb-4">
                        Desenvolvedora frontend criativa especializada em React e design moderno de UI/UX. Apaixonada
                        por criar interfaces belas e acessíveis.
                      </p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        <Badge variant="secondary">React</Badge>
                        <Badge variant="secondary">TypeScript</Badge>
                        <Badge variant="secondary">Tailwind CSS</Badge>
                        <Badge variant="secondary">Next.js</Badge>
                        <Badge variant="secondary">Figma</Badge>
                      </div>

                      <div className="flex items-center gap-3 mb-4">
                        <div className="flex items-center gap-1 text-sm">
                          <TrendingUp className="h-4 w-4 text-success" />
                          <span className="text-muted-foreground">13 projetos concluídos</span>
                        </div>
                        <Separator orientation="vertical" className="h-4" />
                        <div className="text-sm text-muted-foreground">Disponível em 1 mês</div>
                      </div>

                      <div className="flex gap-2">
                        <Button size="sm">
                          <ExternalLink className="h-4 w-4 mr-2" />
                          Ver Perfil
                        </Button>
                        <Button size="sm" variant="outline" className="bg-transparent">
                          <Mail className="h-4 w-4 mr-2" />
                          Contatar
                        </Button>
                        <Button size="sm" variant="outline" className="bg-transparent">
                          <Star className="h-4 w-4 mr-2" />
                          Salvar
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Candidate 3 */}
              <Card className="border-2 hover:border-primary/50 transition-all hover:shadow-lg">
                <CardContent className="pt-6">
                  <div className="flex flex-col md:flex-row gap-6">
                    <Avatar className="h-20 w-20">
                      <AvatarImage src="/diverse-student-profiles.png" alt="Pedro Lima" />
                      <AvatarFallback>PL</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-xl font-bold text-foreground mb-1">Pedro Lima</h3>
                          <p className="text-muted-foreground mb-2">Desenvolvedor Mobile</p>
                          <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              Belo Horizonte, MG
                            </div>
                            <div className="flex items-center gap-1">
                              <Briefcase className="h-3 w-3" />
                              2.5 anos de experiência
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-1 text-primary mb-1">
                            <Star className="h-4 w-4 fill-primary" />
                            <span className="font-bold">#4</span>
                          </div>
                          <p className="text-xs text-muted-foreground">Ranking Nacional</p>
                        </div>
                      </div>

                      <p className="text-sm text-foreground leading-relaxed mb-4">
                        Desenvolvedor mobile experiente com foco em React Native e aplicações cross-platform. Forte
                        compreensão de padrões de UX mobile e otimização de desempenho.
                      </p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        <Badge variant="secondary">React Native</Badge>
                        <Badge variant="secondary">TypeScript</Badge>
                        <Badge variant="secondary">Firebase</Badge>
                        <Badge variant="secondary">Redux</Badge>
                        <Badge variant="secondary">iOS/Android</Badge>
                      </div>

                      <div className="flex items-center gap-3 mb-4">
                        <div className="flex items-center gap-1 text-sm">
                          <TrendingUp className="h-4 w-4 text-success" />
                          <span className="text-muted-foreground">12 projetos concluídos</span>
                        </div>
                        <Separator orientation="vertical" className="h-4" />
                        <div className="text-sm text-muted-foreground">Disponível imediatamente</div>
                      </div>

                      <div className="flex gap-2">
                        <Button size="sm">
                          <ExternalLink className="h-4 w-4 mr-2" />
                          Ver Perfil
                        </Button>
                        <Button size="sm" variant="outline" className="bg-transparent">
                          <Mail className="h-4 w-4 mr-2" />
                          Contatar
                        </Button>
                        <Button size="sm" variant="outline" className="bg-transparent">
                          <Star className="h-4 w-4 mr-2" />
                          Salvar
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Candidate 4 */}
              <Card className="border-2 hover:border-primary/50 transition-all hover:shadow-lg">
                <CardContent className="pt-6">
                  <div className="flex flex-col md:flex-row gap-6">
                    <Avatar className="h-20 w-20">
                      <AvatarImage src="/diverse-student-profiles.png" alt="Ana Costa" />
                      <AvatarFallback>AC</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-xl font-bold text-foreground mb-1">Ana Costa</h3>
                          <p className="text-muted-foreground mb-2">Desenvolvedora Backend</p>
                          <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              Curitiba, PR
                            </div>
                            <div className="flex items-center gap-1">
                              <Briefcase className="h-3 w-3" />3 anos de experiência
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-1 text-chart-4 mb-1">
                            <Star className="h-4 w-4 fill-chart-4" />
                            <span className="font-bold">#3</span>
                          </div>
                          <p className="text-xs text-muted-foreground">Ranking Nacional</p>
                        </div>
                      </div>

                      <p className="text-sm text-foreground leading-relaxed mb-4">
                        Especialista backend com conhecimento profundo em Node.js, Python e design de banco de dados.
                        Experiência em construção de APIs e arquiteturas de microserviços escaláveis.
                      </p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        <Badge variant="secondary">Node.js</Badge>
                        <Badge variant="secondary">Python</Badge>
                        <Badge variant="secondary">PostgreSQL</Badge>
                        <Badge variant="secondary">Docker</Badge>
                        <Badge variant="secondary">Kubernetes</Badge>
                      </div>

                      <div className="flex items-center gap-3 mb-4">
                        <div className="flex items-center gap-1 text-sm">
                          <TrendingUp className="h-4 w-4 text-success" />
                          <span className="text-muted-foreground">15 projetos concluídos</span>
                        </div>
                        <Separator orientation="vertical" className="h-4" />
                        <div className="text-sm text-muted-foreground">Disponível em 2 semanas</div>
                      </div>

                      <div className="flex gap-2">
                        <Button size="sm">
                          <ExternalLink className="h-4 w-4 mr-2" />
                          Ver Perfil
                        </Button>
                        <Button size="sm" variant="outline" className="bg-transparent">
                          <Mail className="h-4 w-4 mr-2" />
                          Contatar
                        </Button>
                        <Button size="sm" variant="outline" className="bg-transparent">
                          <Star className="h-4 w-4 mr-2" />
                          Salvar
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Candidate 5 */}
              <Card className="border-2 hover:border-primary/50 transition-all hover:shadow-lg">
                <CardContent className="pt-6">
                  <div className="flex flex-col md:flex-row gap-6">
                    <Avatar className="h-20 w-20">
                      <AvatarImage src="/diverse-student-profiles.png" alt="Julia Ferreira" />
                      <AvatarFallback>JF</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-xl font-bold text-foreground mb-1">Julia Ferreira</h3>
                          <p className="text-muted-foreground mb-2">Cientista de Dados</p>
                          <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              Brasília, DF
                            </div>
                            <div className="flex items-center gap-1">
                              <Briefcase className="h-3 w-3" />1 ano de experiência
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-1 text-primary mb-1">
                            <Star className="h-4 w-4 fill-primary" />
                            <span className="font-bold">#5</span>
                          </div>
                          <p className="text-xs text-muted-foreground">Ranking Nacional</p>
                        </div>
                      </div>

                      <p className="text-sm text-foreground leading-relaxed mb-4">
                        Cientista de dados com fortes habilidades analíticas e experiência em machine learning.
                        Proficiente em Python, análise estatística e visualização de dados.
                      </p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        <Badge variant="secondary">Python</Badge>
                        <Badge variant="secondary">TensorFlow</Badge>
                        <Badge variant="secondary">Pandas</Badge>
                        <Badge variant="secondary">SQL</Badge>
                        <Badge variant="secondary">Jupyter</Badge>
                      </div>

                      <div className="flex items-center gap-3 mb-4">
                        <div className="flex items-center gap-1 text-sm">
                          <TrendingUp className="h-4 w-4 text-success" />
                          <span className="text-muted-foreground">11 projetos concluídos</span>
                        </div>
                        <Separator orientation="vertical" className="h-4" />
                        <div className="text-sm text-muted-foreground">Disponível imediatamente</div>
                      </div>

                      <div className="flex gap-2">
                        <Button size="sm">
                          <ExternalLink className="h-4 w-4 mr-2" />
                          Ver Perfil
                        </Button>
                        <Button size="sm" variant="outline" className="bg-transparent">
                          <Mail className="h-4 w-4 mr-2" />
                          Contatar
                        </Button>
                        <Button size="sm" variant="outline" className="bg-transparent">
                          <Star className="h-4 w-4 mr-2" />
                          Salvar
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-center gap-2 pt-4">
              <Button variant="outline" size="sm" disabled>
                Anterior
              </Button>
              <Button variant="outline" size="sm" className="bg-primary text-primary-foreground">
                1
              </Button>
              <Button variant="outline" size="sm" className="bg-transparent">
                2
              </Button>
              <Button variant="outline" size="sm" className="bg-transparent">
                3
              </Button>
              <Button variant="outline" size="sm" className="bg-transparent">
                4
              </Button>
              <Button variant="outline" size="sm" className="bg-transparent">
                Próximo
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
