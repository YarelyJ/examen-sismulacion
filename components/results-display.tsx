"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { AlertCircle, CheckCircle2, Activity } from "lucide-react"
import { cn } from "@/lib/utils"

interface AnalysisResult {
  id: number
  filename: string
  is_spam: boolean
  confidence: number
}

export function ResultsDisplay() {
  const [result, setResult] = useState<AnalysisResult | null>(null)

  useEffect(() => {
    const handleAnalysisComplete = (event: CustomEvent<AnalysisResult>) => {
      setResult(event.detail)
    }

    window.addEventListener("analysisComplete", handleAnalysisComplete as EventListener)
    return () => {
      window.removeEventListener("analysisComplete", handleAnalysisComplete as EventListener)
    }
  }, [])

  if (!result) {
    return (
      <Card className="metric-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-muted-foreground" />
            Resultados del Análisis
          </CardTitle>
          <CardDescription>Los resultados aparecerán aquí después del análisis</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mb-4">
              <Activity className="w-10 h-10 text-muted-foreground" />
            </div>
            <p className="text-sm text-muted-foreground">Sube un archivo para ver los resultados</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  const isSpam = result.is_spam
  const confidence = result.confidence

  return (
    <Card className="metric-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-primary" />
          Resultados del Análisis
        </CardTitle>
        <CardDescription>Archivo: {result.filename}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Resultado Principal */}
        <div className="flex items-center justify-center py-8">
          <div className="text-center space-y-4">
            <div
              className={cn(
                "w-24 h-24 rounded-full mx-auto flex items-center justify-center",
                isSpam ? "bg-destructive/10" : "bg-accent/10",
              )}
            >
              {isSpam ? (
                <AlertCircle className="w-12 h-12 text-destructive" />
              ) : (
                <CheckCircle2 className="w-12 h-12 text-accent" />
              )}
            </div>
            <div>
              <Badge
                variant={isSpam ? "destructive" : "default"}
                className={cn("text-lg px-4 py-2", !isSpam && "bg-accent hover:bg-accent/90")}
              >
                {isSpam ? "SPAM DETECTADO" : "CORREO LEGÍTIMO"}
              </Badge>
            </div>
          </div>
        </div>

        {/* Nivel de Confianza */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Nivel de Confianza</span>
            <span className="text-2xl font-bold stat-value">{confidence.toFixed(1)}%</span>
          </div>
          <Progress value={confidence} className="h-3" />
          <p className="text-xs text-muted-foreground">
            {confidence >= 90
              ? "Muy alta confianza en la predicción"
              : confidence >= 70
                ? "Alta confianza en la predicción"
                : confidence >= 50
                  ? "Confianza moderada en la predicción"
                  : "Baja confianza - revisar manualmente"}
          </p>
        </div>

        {/* Detalles Adicionales */}
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">Clasificación</p>
            <p className="text-sm font-medium stat-value">{isSpam ? "Malicioso" : "Seguro"}</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">Precisión</p>
            <p className="text-sm font-medium stat-value">{confidence.toFixed(2)}%</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
