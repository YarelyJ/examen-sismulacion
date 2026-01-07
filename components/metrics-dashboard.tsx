"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"
import { TrendingUp, Target, Zap, Activity } from "lucide-react"
import { getLatestMetrics, getStatistics } from "@/lib/api"

export function MetricsDashboard() {
  const [metrics, setMetrics] = useState({
    accuracy: 0,
    precision: 0,
    recall: 0,
    f1_score: 0,
  })

  const [stats, setStats] = useState({
    total_analyzed: 0,
    spam_detected: 0,
    legitimate_detected: 0,
    spam_percentage: 0,
  })

  useEffect(() => {
    const loadData = async () => {
      try {
        const [metricsData, statsData] = await Promise.all([getLatestMetrics(), getStatistics()])
        setMetrics(metricsData)
        setStats(statsData)
      } catch (error) {
        console.error("[v0] Error loading metrics:", error)
      }
    }
    loadData()
  }, [])

  const performanceData = [
    { name: "Accuracy", value: metrics.accuracy * 100 },
    { name: "Precision", value: metrics.precision * 100 },
    { name: "Recall", value: metrics.recall * 100 },
    { name: "F1-Score", value: metrics.f1_score * 100 },
  ]

  const distributionData = [
    { name: "Spam", value: stats.spam_detected },
    { name: "Legítimo", value: stats.legitimate_detected },
  ]

  const COLORS = ["hsl(var(--destructive))", "hsl(var(--accent))"]

  return (
    <div className="space-y-6">
      {/* Métricas Principales */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="metric-card">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Analizado</CardTitle>
            <Activity className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold stat-value">{stats.total_analyzed}</div>
            <p className="text-xs text-muted-foreground mt-1">Archivos procesados</p>
          </CardContent>
        </Card>

        <Card className="metric-card">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Accuracy</CardTitle>
            <Target className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold stat-value text-primary">{(metrics.accuracy * 100).toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground mt-1">Precisión del modelo</p>
          </CardContent>
        </Card>

        <Card className="metric-card">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Spam Detectado</CardTitle>
            <TrendingUp className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold stat-value text-destructive">{stats.spam_detected}</div>
            <p className="text-xs text-muted-foreground mt-1">{stats.spam_percentage.toFixed(1)}% del total</p>
          </CardContent>
        </Card>

        <Card className="metric-card">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">F1-Score</CardTitle>
            <Zap className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold stat-value text-accent">{(metrics.f1_score * 100).toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground mt-1">Balance precision/recall</p>
          </CardContent>
        </Card>
      </div>

      {/* Gráficos */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Gráfico de Rendimiento */}
        <Card className="metric-card">
          <CardHeader>
            <CardTitle>Métricas de Rendimiento</CardTitle>
            <CardDescription>Evaluación del modelo en diferentes aspectos</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--popover))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="value" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Gráfico de Distribución */}
        <Card className="metric-card">
          <CardHeader>
            <CardTitle>Distribución de Resultados</CardTitle>
            <CardDescription>Proporción de spam vs correos legítimos</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={distributionData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {distributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--popover))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
