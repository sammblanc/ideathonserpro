import type { BadgeType } from "@/components/gamification/badge"
import type { OpportunityType } from "@/components/opportunity-card"

export interface Student {
  id: string
  name: string
  course: string
  university: string
  area: string // Added area field
  avatar?: string
  xp: number
  level: number
  rank: number
  rankChange?: number
  badges: StudentBadge[]
  skills: string[]
  projects: Project[]
}

export interface StudentBadge {
  type: BadgeType
  title: string
  description: string
  level?: number
  earnedAt: string
}

export interface Project {
  id: string
  title: string
  description: string
  type: "ej" | "extensao"
  role: string
  startDate: string
  endDate?: string
  achievements: string[]
}

export interface Opportunity {
  id: string
  title: string
  company: string
  type: OpportunityType
  location?: string
  area: string // Added area field
  postedAt: string
  logo?: string
  description: string
}

// Mock current user
export const currentUser: Student = {
  id: "1",
  name: "Ana Silva",
  course: "Engenharia de Software",
  university: "Universidade Federal",
  area: "tecnologia",
  avatar: "/professional-woman-avatar.png",
  xp: 1250,
  level: 5,
  rank: 42,
  rankChange: 3,
  badges: [
    {
      type: "leadership",
      title: "Liderança Nível 2",
      description: "Gerenciou um time de 5+ pessoas",
      level: 2,
      earnedAt: "2024-01-15",
    },
    {
      type: "achievement",
      title: "Projeto Concluído",
      description: "Finalizou 3 projetos com sucesso",
      earnedAt: "2024-02-20",
    },
    {
      type: "skill",
      title: "React Expert",
      description: "Domínio em React e Next.js",
      level: 3,
      earnedAt: "2024-03-10",
    },
  ],
  skills: ["React", "Next.js", "TypeScript", "Gestão Ágil", "Liderança"],
  projects: [
    {
      id: "1",
      title: "Sistema de Gestão Acadêmica",
      description: "Desenvolvimento de plataforma para gestão de cursos",
      type: "ej",
      role: "Tech Lead",
      startDate: "2023-08-01",
      endDate: "2024-01-15",
      achievements: ["Liderou equipe de 6 desenvolvedores", "Entregou 100% das funcionalidades"],
    },
  ],
}

// Mock opportunities
export const opportunities: Opportunity[] = [
  {
    id: "1",
    title: "Desenvolvedor Full Stack Júnior",
    company: "TechCorp",
    type: "vaga",
    location: "São Paulo, SP",
    area: "tecnologia",
    postedAt: "2 dias atrás",
    description: "Buscamos desenvolvedor júnior para atuar em projetos inovadores com React e Node.js",
  },
  {
    id: "2",
    title: "Analista de Marketing Digital",
    company: "Agência Criativa",
    type: "vaga",
    location: "Rio de Janeiro, RJ",
    area: "negocios",
    postedAt: "1 dia atrás",
    description: "Oportunidade para trabalhar com estratégias de marketing digital e redes sociais",
  },
  {
    id: "3",
    title: "Projeto de Automação Industrial",
    company: "Empresa Júnior de Engenharia",
    type: "projeto-ej",
    location: "Remoto",
    area: "engenharia",
    postedAt: "1 semana atrás",
    description: "Desenvolvimento de sistema de automação para indústria local",
  },
  {
    id: "4",
    title: "Designer UX/UI",
    company: "StartupLab",
    type: "vaga",
    location: "São Paulo, SP",
    area: "artes",
    postedAt: "3 dias atrás",
    description: "Procuramos designer para criar experiências digitais incríveis",
  },
  {
    id: "5",
    title: "Extensão: Inclusão Digital",
    company: "Núcleo de Extensão UFMG",
    type: "extensao",
    location: "Belo Horizonte, MG",
    area: "educacao",
    postedAt: "3 dias atrás",
    description: "Projeto de inclusão digital para comunidades carentes",
  },
  {
    id: "6",
    title: "Assistente Jurídico",
    company: "Escritório Advocacia Silva",
    type: "vaga",
    location: "Brasília, DF",
    area: "direito",
    postedAt: "5 dias atrás",
    description: "Oportunidade para atuar em casos de direito civil e trabalhista",
  },
  {
    id: "7",
    title: "Projeto de Saúde Comunitária",
    company: "Núcleo de Extensão USP",
    type: "extensao",
    location: "São Paulo, SP",
    area: "saude",
    postedAt: "4 dias atrás",
    description: "Atendimento e orientação em saúde para comunidades vulneráveis",
  },
  {
    id: "8",
    title: "Jornalista de Conteúdo",
    company: "Portal de Notícias",
    type: "vaga",
    location: "Remoto",
    area: "comunicacao",
    postedAt: "2 dias atrás",
    description: "Produção de conteúdo jornalístico para portal de notícias",
  },
]

// Mock leaderboard
export const leaderboard: Array<
  Pick<Student, "id" | "name" | "avatar" | "xp" | "rank" | "badges" | "area" | "course">
> = [
  {
    id: "2",
    name: "Carlos Mendes",
    course: "Administração",
    area: "negocios",
    avatar: "/professional-man-avatar.png",
    xp: 2850,
    rank: 1,
    badges: [
      { type: "elite", title: "Top 1%", description: "Entre os melhores", earnedAt: "2024-03-01" },
      {
        type: "leadership",
        title: "Liderança Nível 3",
        description: "Líder experiente",
        level: 3,
        earnedAt: "2024-02-15",
      },
      { type: "achievement", title: "10 Projetos", description: "Concluiu 10 projetos", earnedAt: "2024-01-20" },
    ],
  },
  {
    id: "3",
    name: "Beatriz Costa",
    course: "Design Gráfico",
    area: "artes",
    avatar: "/professional-woman-avatar-2.png",
    xp: 2640,
    rank: 2,
    badges: [
      { type: "skill", title: "Design Master", description: "Domínio completo", level: 3, earnedAt: "2024-02-28" },
      { type: "achievement", title: "Mentor", description: "Mentorou 5+ alunos", earnedAt: "2024-02-10" },
    ],
  },
  {
    id: "4",
    name: "Diego Santos",
    course: "Engenharia Civil",
    area: "engenharia",
    avatar: "/professional-man-avatar-2.png",
    xp: 2420,
    rank: 3,
    badges: [
      { type: "project", title: "Inovador", description: "Projeto premiado", earnedAt: "2024-03-05" },
      { type: "streak", title: "30 dias", description: "Ativo por 30 dias", earnedAt: "2024-03-15" },
    ],
  },
  {
    id: "5",
    name: "Fernanda Lima",
    course: "Direito",
    area: "direito",
    avatar: "/professional-woman-avatar-3.jpg",
    xp: 2180,
    rank: 4,
    badges: [
      {
        type: "leadership",
        title: "Liderança Nível 2",
        description: "Líder de equipe",
        level: 2,
        earnedAt: "2024-02-20",
      },
    ],
  },
  {
    id: "6",
    name: "Eduardo Rocha",
    course: "Jornalismo",
    area: "comunicacao",
    avatar: "/professional-man-avatar-3.jpg",
    xp: 1980,
    rank: 5,
    badges: [
      {
        type: "skill",
        title: "Comunicador Expert",
        description: "Comunicação expert",
        level: 2,
        earnedAt: "2024-01-30",
      },
    ],
  },
]
