"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { FileUploadZone } from "@/components/file-upload-zone"
import { ResultsDisplay } from "@/components/results-display"
import { MetricsDashboard } from "@/components/metrics-dashboard"
import { HistoryList } from "@/components/history-list"
import { Shield, BarChart3, History, Info } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export function SpamDetector() {
  const [activeTab, setActiveTab] = useState("detector")

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 border border-primary/20">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-foreground">Detector de Spam ML</h1>
                <p className="text-sm text-muted-foreground">Análisis inteligente de correos electrónicos</p>
              </div>
            </div>
            <Badge variant="secondary" className="gap-2">
              <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              Sistema Activo
            </Badge>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-3 h-12 bg-secondary/50">
            <TabsTrigger
              value="detector"
              className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              <Shield className="w-4 h-4" />
              Detector
            </TabsTrigger>
            <TabsTrigger
              value="metrics"
              className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              <BarChart3 className="w-4 h-4" />
              Métricas
            </TabsTrigger>
            <TabsTrigger
              value="history"
              className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              <History className="w-4 h-4" />
              Historial
            </TabsTrigger>
          </TabsList>

          <TabsContent value="detector" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              <FileUploadZone />
              <ResultsDisplay />
            </div>
          </TabsContent>

          <TabsContent value="metrics">
            <MetricsDashboard />
          </TabsContent>

          <TabsContent value="history">
            <HistoryList />
          </TabsContent>
        </Tabs>
      </div>

      {/* Footer Info */}
      <footer className="border-t border-border mt-16 py-8">
        <div className="container mx-auto px-4">
          <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/50 max-w-4xl mx-auto">
            <Info className="w-5 h-5 text-muted-foreground mt-0.5 flex-shrink-0" />
            <div className="text-sm text-muted-foreground space-y-1">
              <p className="font-medium text-foreground">Acerca del Sistema</p>
              <p>
                Este detector utiliza algoritmos de Machine Learning entrenados con el dataset NSL-KDD para identificar
                correos spam con alta precisión. Sube archivos de correo en formato .txt o .eml para análisis
                instantáneo.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
