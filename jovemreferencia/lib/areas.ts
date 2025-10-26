import {
  Code,
  Briefcase,
  Heart,
  Wrench,
  Palette,
  Scale,
  GraduationCap,
  Megaphone,
  Building2,
  Leaf,
  Users,
  Calculator,
} from "lucide-react"

export interface Area {
  id: string
  name: string
  icon: any
  color: string
  description: string
  examples: string[]
}

export const areas: Area[] = [
  {
    id: "tecnologia",
    name: "Tecnologia",
    icon: Code,
    color: "text-blue-500",
    description: "Desenvolvimento, programação e inovação digital",
    examples: ["Desenvolvimento Web", "Ciência de Dados", "Segurança da Informação", "DevOps"],
  },
  {
    id: "negocios",
    name: "Negócios",
    icon: Briefcase,
    color: "text-purple-500",
    description: "Gestão, empreendedorismo e estratégia empresarial",
    examples: ["Administração", "Marketing", "Finanças", "Recursos Humanos"],
  },
  {
    id: "saude",
    name: "Saúde",
    icon: Heart,
    color: "text-red-500",
    description: "Cuidado, bem-estar e ciências médicas",
    examples: ["Enfermagem", "Fisioterapia", "Nutrição", "Psicologia"],
  },
  {
    id: "engenharia",
    name: "Engenharia",
    icon: Wrench,
    color: "text-orange-500",
    description: "Projetos, construção e soluções técnicas",
    examples: ["Civil", "Mecânica", "Elétrica", "Produção"],
  },
  {
    id: "artes",
    name: "Artes e Design",
    icon: Palette,
    color: "text-pink-500",
    description: "Criatividade, expressão visual e cultural",
    examples: ["Design Gráfico", "Arquitetura", "Publicidade", "Fotografia"],
  },
  {
    id: "direito",
    name: "Direito",
    icon: Scale,
    color: "text-amber-500",
    description: "Justiça, legislação e advocacia",
    examples: ["Direito Civil", "Direito Trabalhista", "Direito Penal", "Consultoria Jurídica"],
  },
  {
    id: "educacao",
    name: "Educação",
    icon: GraduationCap,
    color: "text-green-500",
    description: "Ensino, formação e desenvolvimento humano",
    examples: ["Pedagogia", "Licenciaturas", "Educação Especial", "Gestão Escolar"],
  },
  {
    id: "comunicacao",
    name: "Comunicação",
    icon: Megaphone,
    color: "text-cyan-500",
    description: "Mídia, jornalismo e relações públicas",
    examples: ["Jornalismo", "Relações Públicas", "Produção Audiovisual", "Social Media"],
  },
  {
    id: "arquitetura",
    name: "Arquitetura e Urbanismo",
    icon: Building2,
    color: "text-indigo-500",
    description: "Planejamento urbano e projetos arquitetônicos",
    examples: ["Projetos Residenciais", "Urbanismo", "Paisagismo", "Interiores"],
  },
  {
    id: "ambiental",
    name: "Meio Ambiente",
    icon: Leaf,
    color: "text-emerald-500",
    description: "Sustentabilidade e preservação ambiental",
    examples: ["Gestão Ambiental", "Biologia", "Agronomia", "Ecologia"],
  },
  {
    id: "social",
    name: "Ciências Sociais",
    icon: Users,
    color: "text-violet-500",
    description: "Sociedade, comportamento e relações humanas",
    examples: ["Sociologia", "Serviço Social", "Antropologia", "Ciência Política"],
  },
  {
    id: "exatas",
    name: "Ciências Exatas",
    icon: Calculator,
    color: "text-teal-500",
    description: "Matemática, física e ciências quantitativas",
    examples: ["Matemática", "Física", "Química", "Estatística"],
  },
]

export function getAreaById(id: string): Area | undefined {
  return areas.find((area) => area.id === id)
}

export function getAreaColor(areaId: string): string {
  const area = getAreaById(areaId)
  return area?.color || "text-gray-500"
}
