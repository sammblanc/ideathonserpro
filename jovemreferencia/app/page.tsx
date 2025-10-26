import { ArrowRight, Trophy, Star, Zap, Shield, Target, Sparkles, Brain } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { VocationalWizard } from "@/components/vocational-wizard"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border/40 bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-primary via-secondary to-accent shadow-lg">
                <Zap className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">JovemReferência</h1>
                <p className="text-xs text-muted-foreground">Seu futuro começa aqui</p>
              </div>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <Link
                href="/oportunidades"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Oportunidades
              </Link>
              <Link
                href="/ranking"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Ranking
              </Link>
              <Link
                href="/recrutadores"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Para Empresas
              </Link>
            </nav>
            <div className="flex items-center gap-3">
              <Link href="/entrar">
                <Button variant="ghost" size="sm">
                  Entrar
                </Button>
              </Link>
              <Link href="/cadastro">
                <Button size="sm" className="shadow-lg">
                  Começar Grátis
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/5" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.1),transparent_50%)]" />
        <div className="container mx-auto px-4 py-24 md:py-36 relative">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-6 shadow-md">
              <Star className="h-3 w-3 mr-1 fill-current" />
              Plataforma #1 para Jovens Talentos no Brasil
            </Badge>
            <h2 className="text-5xl md:text-7xl font-bold text-foreground mb-6 text-balance leading-tight">
              Descubra sua{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent">
                vocação profissional
              </span>
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground mb-10 text-pretty leading-relaxed max-w-3xl mx-auto">
              Use nossa IA para descobrir sua carreira ideal e conecte-se com as melhores oportunidades do mercado
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <Link href="/cadastro">
                <Button size="lg" className="w-full sm:w-auto shadow-xl hover:shadow-2xl transition-all">
                  Criar Conta Grátis
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/recrutadores">
                <Button size="lg" variant="outline" className="w-full sm:w-auto bg-card/50 backdrop-blur-sm">
                  Sou Recrutador
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-gradient-to-b from-background to-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-4">
              <Brain className="h-3 w-3 mr-1" />
              Powered by AI
            </Badge>
            <h3 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
              Descubra sua Vocação com IA
            </h3>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
              Responda algumas perguntas e nossa inteligência artificial irá analisar seu perfil para recomendar as
              melhores carreiras para você
            </p>
          </div>
          <VocationalWizard />
        </div>
      </section>

      <section className="border-y border-border/40 bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center group hover:scale-105 transition-transform">
              <div className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary mb-2">
                15K+
              </div>
              <div className="text-sm font-medium text-muted-foreground">Estudantes Ativos</div>
            </div>
            <div className="text-center group hover:scale-105 transition-transform">
              <div className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-secondary to-accent mb-2">
                500+
              </div>
              <div className="text-sm font-medium text-muted-foreground">Empresas Parceiras</div>
            </div>
            <div className="text-center group hover:scale-105 transition-transform">
              <div className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary mb-2">
                2.5K+
              </div>
              <div className="text-sm font-medium text-muted-foreground">Vagas Preenchidas</div>
            </div>
            <div className="text-center group hover:scale-105 transition-transform">
              <div className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent mb-2">
                98%
              </div>
              <div className="text-sm font-medium text-muted-foreground">Satisfação</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h3 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
              Por que escolher a JovemReferência?
            </h3>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
              Uma plataforma completa que conecta jovens talentos com as melhores oportunidades do mercado
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-2 hover:border-primary/50 transition-all hover:shadow-2xl hover:-translate-y-1 group">
              <CardContent className="pt-8 pb-8">
                <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 mb-6 group-hover:scale-110 transition-transform">
                  <Trophy className="h-8 w-8 text-primary" />
                </div>
                <h4 className="text-xl font-bold text-foreground mb-3">Sistema Gamificado</h4>
                <p className="text-muted-foreground leading-relaxed">
                  Ganhe pontos, badges e suba no ranking enquanto desenvolve suas habilidades e completa projetos.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-secondary/50 transition-all hover:shadow-2xl hover:-translate-y-1 group">
              <CardContent className="pt-8 pb-8">
                <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-secondary/20 to-secondary/5 mb-6 group-hover:scale-110 transition-transform">
                  <Shield className="h-8 w-8 text-secondary" />
                </div>
                <h4 className="text-xl font-bold text-foreground mb-3">Perfil Verificado</h4>
                <p className="text-muted-foreground leading-relaxed">
                  Mostre suas habilidades reais através de projetos verificados e conquiste a confiança dos
                  recrutadores.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-accent/50 transition-all hover:shadow-2xl hover:-translate-y-1 group">
              <CardContent className="pt-8 pb-8">
                <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-accent/20 to-accent/5 mb-6 group-hover:scale-110 transition-transform">
                  <Target className="h-8 w-8 text-accent" />
                </div>
                <h4 className="text-xl font-bold text-foreground mb-3">Oportunidades Exclusivas</h4>
                <p className="text-muted-foreground leading-relaxed">
                  Acesse vagas, projetos de EJ e programas de extensão alinhados com seu perfil e objetivos.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-gradient-to-b from-muted/30 to-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h3 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Como funciona?</h3>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
              Em poucos passos você estará conectado às melhores oportunidades
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto">
            <div className="text-center group">
              <div className="flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-primary to-primary/70 text-primary-foreground text-3xl font-bold mx-auto mb-6 shadow-xl group-hover:scale-110 transition-transform">
                1
              </div>
              <h4 className="text-2xl font-bold text-foreground mb-4">Crie seu Perfil</h4>
              <p className="text-muted-foreground leading-relaxed text-lg">
                Cadastre-se gratuitamente e adicione suas habilidades, projetos e experiências.
              </p>
            </div>

            <div className="text-center group">
              <div className="flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-secondary to-secondary/70 text-secondary-foreground text-3xl font-bold mx-auto mb-6 shadow-xl group-hover:scale-110 transition-transform">
                2
              </div>
              <h4 className="text-2xl font-bold text-foreground mb-4">Ganhe Pontos</h4>
              <p className="text-muted-foreground leading-relaxed text-lg">
                Complete projetos, desenvolva habilidades e suba no ranking nacional.
              </p>
            </div>

            <div className="text-center group">
              <div className="flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-accent to-accent/70 text-accent-foreground text-3xl font-bold mx-auto mb-6 shadow-xl group-hover:scale-110 transition-transform">
                3
              </div>
              <h4 className="text-2xl font-bold text-foreground mb-4">Seja Descoberto</h4>
              <p className="text-muted-foreground leading-relaxed text-lg">
                Empresas encontram você através do seu perfil verificado e ranking.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <Card className="border-2 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 shadow-2xl">
            <CardContent className="pt-16 pb-16 text-center">
              <Sparkles className="h-16 w-16 text-primary mx-auto mb-6" />
              <h3 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
                Pronto para impulsionar sua carreira?
              </h3>
              <p className="text-xl text-muted-foreground mb-10 max-w-3xl mx-auto text-pretty leading-relaxed">
                Junte-se a milhares de estudantes que já estão construindo suas carreiras na JovemReferência
              </p>
              <Link href="/cadastro">
                <Button size="lg" className="text-lg px-8 py-6 shadow-xl hover:shadow-2xl transition-all">
                  Começar Agora - É Grátis
                  <ArrowRight className="ml-2 h-6 w-6" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>

      <footer className="border-t border-border/40 bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-primary via-secondary to-accent shadow-lg">
                  <Zap className="h-6 w-6 text-primary-foreground" />
                </div>
                <span className="font-bold text-foreground text-lg">JovemReferência</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Conectando jovens talentos às melhores oportunidades do Brasil.
              </p>
            </div>

            <div>
              <h5 className="font-semibold text-foreground mb-4">Plataforma</h5>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/oportunidades" className="hover:text-foreground transition-colors">
                    Oportunidades
                  </Link>
                </li>
                <li>
                  <Link href="/ranking" className="hover:text-foreground transition-colors">
                    Ranking
                  </Link>
                </li>
                <li>
                  <Link href="/dashboard" className="hover:text-foreground transition-colors">
                    Dashboard
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h5 className="font-semibold text-foreground mb-4">Empresa</h5>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/sobre" className="hover:text-foreground transition-colors">
                    Sobre Nós
                  </Link>
                </li>
                <li>
                  <Link href="/recrutadores" className="hover:text-foreground transition-colors">
                    Para Empresas
                  </Link>
                </li>
                <li>
                  <Link href="/contato" className="hover:text-foreground transition-colors">
                    Contato
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h5 className="font-semibold text-foreground mb-4">Legal</h5>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/privacidade" className="hover:text-foreground transition-colors">
                    Privacidade
                  </Link>
                </li>
                <li>
                  <Link href="/termos" className="hover:text-foreground transition-colors">
                    Termos de Uso
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border/40 pt-8 text-center text-sm text-muted-foreground">
            <p>© 2025 JovemReferência. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
