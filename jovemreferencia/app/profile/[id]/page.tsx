import { Trophy, MapPin, Mail, Linkedin, Github, ExternalLink, Calendar, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { Navigation } from "@/components/navigation"

export default function PublicProfilePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Profile Hero Section */}
        <Card className="mb-8 border-2">
          <CardContent className="pt-8">
            <div className="flex flex-col md:flex-row gap-8">
              {/* Avatar and Basic Info */}
              <div className="flex flex-col items-center md:items-start">
                <Avatar className="h-32 w-32 mb-4 border-4 border-primary/20">
                  <AvatarImage src="/diverse-student-profiles.png" alt="João Silva" />
                  <AvatarFallback>JS</AvatarFallback>
                </Avatar>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="bg-transparent">
                    <Mail className="h-4 w-4 mr-2" />
                    Contatar
                  </Button>
                  <Button size="sm">
                    <Star className="h-4 w-4 mr-2" />
                    Salvar
                  </Button>
                </div>
              </div>

              {/* Profile Details */}
              <div className="flex-1">
                <div className="mb-4">
                  <h2 className="text-3xl font-bold text-foreground mb-2">João Silva</h2>
                  <p className="text-xl text-muted-foreground mb-3">Desenvolvedor Full Stack</p>
                  <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      São Paulo, Brasil
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      Disponível para oportunidades
                    </div>
                  </div>
                </div>

                <p className="text-foreground leading-relaxed mb-6">
                  Desenvolvedor full-stack apaixonado com mais de 2 anos de experiência construindo aplicações web
                  modernas. Especializado em React, Node.js e tecnologias cloud. Forte capacidade de resolução de
                  problemas com histórico de entrega de projetos de alta qualidade no prazo. Atualmente buscando
                  oportunidades para trabalhar em produtos inovadores que causem impacto real.
                </p>

                {/* Social Links */}
                <div className="flex flex-wrap gap-3 mb-6">
                  <Button variant="outline" size="sm" className="bg-transparent">
                    <Linkedin className="h-4 w-4 mr-2" />
                    LinkedIn
                  </Button>
                  <Button variant="outline" size="sm" className="bg-transparent">
                    <Github className="h-4 w-4 mr-2" />
                    GitHub
                  </Button>
                  <Button variant="outline" size="sm" className="bg-transparent">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Portfolio
                  </Button>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center p-3 rounded-lg bg-primary/10">
                    <div className="flex items-center justify-center gap-2 mb-1">
                      <Trophy className="h-4 w-4 text-primary" />
                      <span className="text-2xl font-bold text-foreground">2.450</span>
                    </div>
                    <p className="text-xs text-muted-foreground">Pontos Totais</p>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-secondary/10">
                    <div className="flex items-center justify-center gap-2 mb-1">
                      <Star className="h-4 w-4 text-secondary" />
                      <span className="text-2xl font-bold text-foreground">#12</span>
                    </div>
                    <p className="text-xs text-muted-foreground">Ranking Nacional</p>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-accent/10">
                    <div className="flex items-center justify-center gap-2 mb-1">
                      <ExternalLink className="h-4 w-4 text-accent" />
                      <span className="text-2xl font-bold text-foreground">8</span>
                    </div>
                    <p className="text-xs text-muted-foreground">Projetos</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Skills Section */}
        <Card className="mb-8 border-2">
          <CardHeader>
            <CardTitle>Habilidades Técnicas</CardTitle>
            <CardDescription>Níveis de proficiência baseados em trabalhos de projeto e avaliações</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Frontend */}
              <div className="space-y-4">
                <h4 className="font-semibold text-foreground text-sm">Desenvolvimento Frontend</h4>
                <div className="space-y-3">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-foreground">React</span>
                      <span className="text-muted-foreground">90%</span>
                    </div>
                    <Progress value={90} />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-foreground">TypeScript</span>
                      <span className="text-muted-foreground">75%</span>
                    </div>
                    <Progress value={75} />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-foreground">CSS/Tailwind</span>
                      <span className="text-muted-foreground">85%</span>
                    </div>
                    <Progress value={85} />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-foreground">Next.js</span>
                      <span className="text-muted-foreground">70%</span>
                    </div>
                    <Progress value={70} />
                  </div>
                </div>
              </div>

              {/* Backend */}
              <div className="space-y-4">
                <h4 className="font-semibold text-foreground text-sm">Desenvolvimento Backend</h4>
                <div className="space-y-3">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-foreground">Node.js</span>
                      <span className="text-muted-foreground">85%</span>
                    </div>
                    <Progress value={85} />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-foreground">Python</span>
                      <span className="text-muted-foreground">70%</span>
                    </div>
                    <Progress value={70} />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-foreground">PostgreSQL</span>
                      <span className="text-muted-foreground">65%</span>
                    </div>
                    <Progress value={65} />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-foreground">REST APIs</span>
                      <span className="text-muted-foreground">80%</span>
                    </div>
                    <Progress value={80} />
                  </div>
                </div>
              </div>
            </div>

            <Separator className="my-6" />

            {/* Technology Tags */}
            <div>
              <h4 className="font-semibold text-foreground text-sm mb-3">Tecnologias & Ferramentas</h4>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">React</Badge>
                <Badge variant="secondary">Node.js</Badge>
                <Badge variant="secondary">TypeScript</Badge>
                <Badge variant="secondary">Python</Badge>
                <Badge variant="secondary">Next.js</Badge>
                <Badge variant="secondary">PostgreSQL</Badge>
                <Badge variant="secondary">MongoDB</Badge>
                <Badge variant="secondary">Git</Badge>
                <Badge variant="secondary">Docker</Badge>
                <Badge variant="secondary">AWS</Badge>
                <Badge variant="secondary">REST APIs</Badge>
                <Badge variant="secondary">GraphQL</Badge>
                <Badge variant="secondary">Tailwind CSS</Badge>
                <Badge variant="secondary">Redux</Badge>
                <Badge variant="secondary">Jest</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Featured Projects */}
        <Card className="mb-8 border-2">
          <CardHeader>
            <CardTitle>Projetos em Destaque</CardTitle>
            <CardDescription>Showcase de trabalhos concluídos e em andamento</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Project 1 */}
              <div className="border-2 border-border rounded-lg p-5 hover:border-primary/30 transition-all">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="text-lg font-semibold text-foreground mb-1">Plataforma E-commerce</h4>
                    <p className="text-sm text-muted-foreground">Aplicação web full-stack</p>
                  </div>
                  <Badge>Em Andamento</Badge>
                </div>
                <p className="text-sm text-foreground leading-relaxed mb-4">
                  Uma solução de e-commerce abrangente com gerenciamento de estoque em tempo real, processamento seguro
                  de pagamentos com Stripe e um painel administrativo intuitivo. Construído com tecnologias modernas
                  focando em performance e experiência do usuário.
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
                  <Badge variant="outline" className="text-xs">
                    Tailwind CSS
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    Prisma
                  </Badge>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="bg-transparent">
                    <Github className="h-3 w-3 mr-2" />
                    Ver Código
                  </Button>
                  <Button size="sm" variant="outline" className="bg-transparent">
                    <ExternalLink className="h-3 w-3 mr-2" />
                    Demo ao Vivo
                  </Button>
                </div>
              </div>

              {/* Project 2 */}
              <div className="border-2 border-border rounded-lg p-5 hover:border-primary/30 transition-all">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="text-lg font-semibold text-foreground mb-1">Assistente de Chat IA</h4>
                    <p className="text-sm text-muted-foreground">Projeto de machine learning</p>
                  </div>
                  <Badge variant="secondary">Concluído</Badge>
                </div>
                <p className="text-sm text-foreground leading-relaxed mb-4">
                  Um chatbot inteligente aproveitando processamento de linguagem natural para fornecer suporte
                  automatizado ao cliente. Treinado em datasets personalizados e integrado com sistemas de negócios
                  existentes para operação perfeita.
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
                  <Badge variant="outline" className="text-xs">
                    React
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    Docker
                  </Badge>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="bg-transparent">
                    <Github className="h-3 w-3 mr-2" />
                    Ver Código
                  </Button>
                  <Button size="sm" variant="outline" className="bg-transparent">
                    <ExternalLink className="h-3 w-3 mr-2" />
                    Demo ao Vivo
                  </Button>
                </div>
              </div>

              {/* Project 3 */}
              <div className="border-2 border-border rounded-lg p-5 hover:border-primary/30 transition-all">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="text-lg font-semibold text-foreground mb-1">App de Gerenciamento de Tarefas</h4>
                    <p className="text-sm text-muted-foreground">Aplicação mobile</p>
                  </div>
                  <Badge>Em Andamento</Badge>
                </div>
                <p className="text-sm text-foreground leading-relaxed mb-4">
                  Aplicação mobile multiplataforma para colaboração em equipe e gerenciamento de projetos. Recursos
                  incluem atualizações em tempo real, atribuição de tarefas, rastreamento de progresso e ferramentas de
                  comunicação em equipe.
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
                  <Badge variant="outline" className="text-xs">
                    TypeScript
                  </Badge>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="bg-transparent">
                    <Github className="h-3 w-3 mr-2" />
                    Ver Código
                  </Button>
                  <Button size="sm" variant="outline" className="bg-transparent">
                    <ExternalLink className="h-3 w-3 mr-2" />
                    Demo ao Vivo
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Achievements */}
        <Card className="mb-8 border-2">
          <CardHeader>
            <CardTitle>Conquistas & Reconhecimento</CardTitle>
            <CardDescription>Badges e marcos conquistados na plataforma</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 rounded-lg border-2 border-border hover:border-primary/30 transition-all">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-2">
                  <Trophy className="h-6 w-6 text-primary" />
                </div>
                <p className="text-xs font-medium text-foreground">Primeiro Projeto</p>
              </div>
              <div className="text-center p-4 rounded-lg border-2 border-border hover:border-secondary/30 transition-all">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-secondary/10 mb-2">
                  <Star className="h-6 w-6 text-secondary" />
                </div>
                <p className="text-xs font-medium text-foreground">Top Performer</p>
              </div>
              <div className="text-center p-4 rounded-lg border-2 border-border hover:border-success/30 transition-all">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-success/10 mb-2">
                  <Trophy className="h-6 w-6 text-success" />
                </div>
                <p className="text-xs font-medium text-foreground">Mestre em Habilidades</p>
              </div>
              <div className="text-center p-4 rounded-lg border-2 border-border hover:border-chart-4/30 transition-all">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-chart-4/10 mb-2">
                  <Star className="h-6 w-6 text-chart-4" />
                </div>
                <p className="text-xs font-medium text-foreground">Estrela em Ascensão</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Education & Experience */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Education */}
          <Card className="border-2">
            <CardHeader>
              <CardTitle>Educação</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold text-foreground">Ciência da Computação</h4>
                <p className="text-sm text-muted-foreground">Universidade de São Paulo</p>
                <p className="text-xs text-muted-foreground mt-1">2020 - 2024</p>
              </div>
              <Separator />
              <div>
                <h4 className="font-semibold text-foreground">Desenvolvimento Full Stack</h4>
                <p className="text-sm text-muted-foreground">Certificação Online</p>
                <p className="text-xs text-muted-foreground mt-1">2023</p>
              </div>
            </CardContent>
          </Card>

          {/* Experience */}
          <Card className="border-2">
            <CardHeader>
              <CardTitle>Experiência</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold text-foreground">Desenvolvedor Júnior</h4>
                <p className="text-sm text-muted-foreground">Tech Startup Inc.</p>
                <p className="text-xs text-muted-foreground mt-1">2023 - Presente</p>
              </div>
              <Separator />
              <div>
                <h4 className="font-semibold text-foreground">Desenvolvedor Freelancer</h4>
                <p className="text-sm text-muted-foreground">Autônomo</p>
                <p className="text-xs text-muted-foreground mt-1">2022 - 2023</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Contact CTA */}
        <Card className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground border-0 shadow-xl">
          <CardContent className="pt-8 pb-8 text-center">
            <h3 className="text-2xl font-bold mb-2">Interessado em trabalhar juntos?</h3>
            <p className="text-primary-foreground/90 mb-6 leading-relaxed">
              Estou sempre aberto para discutir novas oportunidades e projetos empolgantes.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button size="lg" variant="secondary">
                <Mail className="h-4 w-4 mr-2" />
                Enviar Mensagem
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10"
              >
                <ExternalLink className="h-4 w-4 mr-2" />
                Baixar Currículo
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
