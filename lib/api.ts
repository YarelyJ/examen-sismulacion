const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api"

export async function uploadEmailFile(file: File) {
  const formData = new FormData()
  formData.append("file", file)

  const response = await fetch(`${API_BASE_URL}/emails/upload/`, {
    method: "POST",
    body: formData,
  })

  if (!response.ok) {
    throw new Error("Error al subir archivo")
  }

  return response.json()
}

export async function getLatestMetrics() {
  const response = await fetch(`${API_BASE_URL}/metrics/latest/`)
  if (!response.ok) {
    throw new Error("Error al obtener métricas")
  }
  return response.json()
}

export async function getStatistics() {
  const response = await fetch(`${API_BASE_URL}/emails/statistics/`)
  if (!response.ok) {
    throw new Error("Error al obtener estadísticas")
  }
  return response.json()
}

export async function getEmailHistory() {
  const response = await fetch(`${API_BASE_URL}/emails/`)
  if (!response.ok) {
    throw new Error("Error al obtener historial")
  }
  return response.json()
}
