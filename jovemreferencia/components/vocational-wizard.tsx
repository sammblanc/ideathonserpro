"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Brain, Sparkles, ArrowRight, ArrowLeft, CheckCircle2, Loader2, Lightbulb } from "lucide-react"
import { areas } from "@/lib/areas"

type Step = {
  id: number
  title: string
  description: string
  question: string
  options?: { value: string; label: string; icon?: any }[]
  type: "radio" | "textarea" | "area-select"
}

const steps: Step[] = [
  {
    id: 1,
    title: "Área de Interesse",
    description: "Qual área profissional te atrai mais?",
    question: "Selecione a área que mais combina com você:",
    type: "area-select",
  },
  {
    id: 2,
    title: "Personalidade",
    description: "Vamos entender como você trabalha melhor",
    question: "Como você prefere trabalhar?",
    type: "radio",
    options: [
      { value: "team", label: "Em equipe, colaborando com outras pessoas" },
      { value: "independent", label: "De forma independente, com autonomia" },
      { value: "hybrid", label: "Alternando entre trabalho em equipe e individual" },
    ],
  },
  {
    id: 3,
    title: "Motivações",
    description: "O que mais te motiva profissionalmente?",
    question: "Qual aspecto é mais importante para você?",
    type: "radio",
    options: [
      { value: "impact", label: "Causar impacto positivo na sociedade" },
      { value: "innovation", label: "Inovar e criar coisas novas" },
      { value: "stability", label: "Ter estabilidade e crescimento constante" },
      { value: "creativity", label: "Expressar criatividade e originalidade" },
    ],
  },
  {
    id: 4,
    title: "Habilidades",
    description: "Vamos conhecer seus pontos fortes",
    question: "Descreva suas principais habilidades e experiências (projetos, cursos, trabalhos, etc.)",
    type: "textarea",
  },
  {
    id: 5,
    title: "Objetivos",
    description: "Onde você quer chegar?",
    question: "Quais são seus objetivos profissionais para os próximos 2-3 anos?",
    type: "textarea",
  },
]

export function VocationalWizard() {
  const [currentStep, setCurrentStep] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [results, setResults] = useState<any>(null)

  const progress = ((currentStep + 1) / steps.length) * 100

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      analyzeResults()
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const analyzeResults = async () => {
    setIsAnalyzing(true)
    await new Promise((resolve) => setTimeout(resolve, 3000))

    const selectedArea = areas.find((a) => a.id === answers[1])
    const areaName = selectedArea?.name || "sua área"

    const mockResults = {
      topCareers: [
        {
          title: selectedArea?.examples[0] || "Carreira Principal",
          match: 92,
          description: `Excelente oportunidade na área de ${areaName}`,
          skills: selectedArea?.examples.slice(0, 4) || ["Habilidade 1", "Habilidade 2"],
          salary: "R$ 3.000 - R$ 12.000",
        },
        {
          title: selectedArea?.examples[1] || "Carreira Alternativa",
          match: 85,
          description: `Ótima opção para crescer em ${areaName}`,
          skills: selectedArea?.examples.slice(1, 5) || ["Habilidade 3", "Habilidade 4"],
          salary: "R$ 2.800 - R$ 10.000",
        },
        {
          title: selectedArea?.examples[2] || "Carreira Emergente",
          match: 78,
          description: `Área em crescimento dentro de ${areaName}`,
          skills: selectedArea?.examples.slice(2, 6) || ["Habilidade 5", "Habilidade 6"],
          salary: "R$ 3.200 - R$ 11.000",
        },
      ],
      insights: [
        `Você demonstra forte aptidão para a área de ${areaName}`,
        "Seu perfil indica boa capacidade de adaptação e aprendizado",
        "Recomendamos focar em projetos práticos para desenvolver seu portfólio",
        "Considere participar de empresas juniores ou projetos de extensão",
      ],
    }

    setResults(mockResults)
    setIsAnalyzing(false)
  }

  const currentStepData = steps[currentStep]
  const canProceed = answers[currentStepData.id]

  if (results) {
    return (
      <Card className="max-w-4xl mx-auto border-2 shadow-2xl">
        <CardHeader className="text-center pb-8">
          <div className="flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary mx-auto mb-4">
            <CheckCircle2 className="h-8 w-8 text-primary-foreground" />
          </div>
          <CardTitle className="text-3xl mb-2">Análise Concluída!</CardTitle>
          <CardDescription className="text-lg">Aqui estão as carreiras mais compatíveis com seu perfil</CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="space-y-4">
            {results.topCareers.map((career: any, index: number) => (
              <Card key={index} className="border-2 hover:border-primary/50 transition-all hover:shadow-lg">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="text-xl font-bold text-foreground">{career.title}</h4>
                        <Badge variant="secondary" className="text-sm">
                          {career.match}% compatível
                        </Badge>
                      </div>
                      <p className="text-muted-foreground mb-3">{career.description}</p>
                      <div className="flex flex-wrap gap-2 mb-3">
                        {career.skills.map((skill: string) => (
                          <Badge key={skill} variant="outline">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                      <p className="text-sm font-medium text-foreground">Faixa salarial: {career.salary}</p>
                    </div>
                  </div>
                  <Progress value={career.match} className="h-2" />
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="bg-muted/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-primary" />
                Insights da IA
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {results.insights.map((insight: string, index: number) => (
                  <li key={index} className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{insight}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button size="lg" className="flex-1" asChild>
              <a href="/cadastro">
                Criar Conta e Ver Oportunidades
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="flex-1 bg-transparent"
              onClick={() => {
                setResults(null)
                setCurrentStep(0)
                setAnswers({})
              }}
            >
              Refazer Teste
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (isAnalyzing) {
    return (
      <Card className="max-w-2xl mx-auto border-2 shadow-2xl">
        <CardContent className="pt-16 pb-16 text-center">
          <div className="flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-primary to-secondary mx-auto mb-6 animate-pulse">
            <Brain className="h-10 w-10 text-primary-foreground" />
          </div>
          <h3 className="text-2xl font-bold text-foreground mb-4">Analisando seu perfil...</h3>
          <p className="text-muted-foreground mb-6">
            Nossa IA está processando suas respostas para encontrar as melhores carreiras para você
          </p>
          <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto" />
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="max-w-2xl mx-auto border-2 shadow-2xl">
      <CardHeader>
        <div className="flex items-center justify-between mb-4">
          <Badge variant="secondary">
            Passo {currentStep + 1} de {steps.length}
          </Badge>
          <span className="text-sm text-muted-foreground">{Math.round(progress)}% completo</span>
        </div>
        <Progress value={progress} className="mb-6" />
        <CardTitle className="text-2xl">{currentStepData.title}</CardTitle>
        <CardDescription className="text-base">{currentStepData.description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <Label className="text-lg font-medium">{currentStepData.question}</Label>

          {currentStepData.type === "area-select" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {areas.map((area) => {
                const Icon = area.icon
                const isSelected = answers[currentStepData.id] === area.id
                return (
                  <button
                    key={area.id}
                    onClick={() => setAnswers({ ...answers, [currentStepData.id]: area.id })}
                    className={`flex items-start gap-3 p-4 border-2 rounded-lg transition-all text-left hover:border-primary/50 ${
                      isSelected ? "border-primary bg-primary/5" : "border-border"
                    }`}
                  >
                    <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 flex-shrink-0">
                      <Icon className={`h-5 w-5 ${area.color}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-foreground mb-1">{area.name}</h4>
                      <p className="text-xs text-muted-foreground line-clamp-2">{area.description}</p>
                    </div>
                  </button>
                )
              })}
            </div>
          )}

          {currentStepData.type === "radio" && currentStepData.options && (
            <RadioGroup
              value={answers[currentStepData.id] || ""}
              onValueChange={(value) => setAnswers({ ...answers, [currentStepData.id]: value })}
              className="space-y-3"
            >
              {currentStepData.options.map((option) => (
                <div
                  key={option.value}
                  className="flex items-center space-x-3 border-2 rounded-lg p-4 hover:border-primary/50 transition-all cursor-pointer"
                >
                  <RadioGroupItem value={option.value} id={option.value} />
                  <Label htmlFor={option.value} className="cursor-pointer flex-1">
                    <span className="text-base">{option.label}</span>
                  </Label>
                </div>
              ))}
            </RadioGroup>
          )}

          {currentStepData.type === "textarea" && (
            <Textarea
              placeholder="Digite sua resposta aqui..."
              value={answers[currentStepData.id] || ""}
              onChange={(e) => setAnswers({ ...answers, [currentStepData.id]: e.target.value })}
              className="min-h-32 text-base"
            />
          )}
        </div>

        <div className="flex gap-3 pt-4">
          {currentStep > 0 && (
            <Button variant="outline" onClick={handleBack} className="flex-1 bg-transparent">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Voltar
            </Button>
          )}
          <Button onClick={handleNext} disabled={!canProceed} className="flex-1">
            {currentStep === steps.length - 1 ? (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                Analisar Perfil
              </>
            ) : (
              <>
                Próximo
                <ArrowRight className="ml-2 h-4 w-4" />
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
