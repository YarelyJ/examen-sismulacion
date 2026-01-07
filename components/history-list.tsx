"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { AlertCircle, CheckCircle2, FileText, Clock } from "lucide-react"
import { getEmailHistory } from "@/lib/api"
import { cn } from "@/lib/utils"

interface EmailRecord {
  id: number
  filename: string
  upload_date: string
  is_spam: boolean
  confidence: number
}

export function HistoryList() {
  const [history, setHistory] = useState<EmailRecord[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadHistory = async () => {
      try {
        const data = await getEmailHistory()
        setHistory(data)
      } catch (error) {
        console.error("[v0] Error loading history:", error)
      } finally {
        setLoading(false)
      }
    }
    loadHistory()
  }, [])

  if (loading) {
    return (
      <Card className="metric-card">
        <CardContent className="py-12">
          <p className="text-center text-muted-foreground">Cargando historial...</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="metric-card">
      <CardHeader>
        <CardTitle>Historial de Análisis</CardTitle>
        <CardDescription>Todos los archivos analizados recientemente</CardDescription>
      </CardHeader>
      <CardContent>
        {history.length === 0 ? (
          <div className="py-12 text-center">
            <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-sm text-muted-foreground">No hay registros todavía</p>
          </div>
        ) : (
          <ScrollArea className="h-[600px] pr-4">
            <div className="space-y-3">
              {history.map((record) => (
                <div
                  key={record.id}
                  className={cn(
                    "p-4 rounded-lg border transition-colors hover:bg-muted/50",
                    record.is_spam ? "border-destructive/30 bg-destructive/5" : "border-accent/30 bg-accent/5",
                  )}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3 flex-1 min-w-0">
                      <div
                        className={cn(
                          "w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0",
                          record.is_spam ? "bg-destructive/10" : "bg-accent/10",
                        )}
                      >
                        {record.is_spam ? (
                          <AlertCircle className="w-5 h-5 text-destructive" />
                        ) : (
                          <CheckCircle2 className="w-5 h-5 text-accent" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm truncate">{record.filename}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge
                            variant={record.is_spam ? "destructive" : "default"}
                            className={cn("text-xs", !record.is_spam && "bg-accent hover:bg-accent/90")}
                          >
                            {record.is_spam ? "SPAM" : "LEGÍTIMO"}
                          </Badge>
                          <span className="text-xs text-muted-foreground stat-value">
                            {record.confidence.toFixed(1)}% confianza
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground flex-shrink-0">
                      <Clock className="w-3 h-3" />
                      {new Date(record.upload_date).toLocaleDateString("es-ES", {
                        day: "2-digit",
                        month: "short",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        )}
      </CardContent>
    </Card>
  )
}
