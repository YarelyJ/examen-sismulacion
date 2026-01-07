import { SpamDetector } from "@/components/spam-detector"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Detector de Spam - ML Avanzado",
  description: "Sistema de detección de spam usando Machine Learning con métricas en tiempo real",
}

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <SpamDetector />
    </main>
  )
}
