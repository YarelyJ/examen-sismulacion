"use client"

import { useState, useCallback } from "react"
import { useDropzone } from "react-dropzone"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Upload, FileText, Loader2, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { uploadEmailFile } from "@/lib/api"
import { useToast } from "@/hooks/use-toast"

export function FileUploadZone() {
  const [file, setFile] = useState<File | null>(null)
  const [uploading, setUploading] = useState(false)
  const { toast } = useToast()

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setFile(acceptedFiles[0])
    }
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "text/plain": [".txt"],
      "message/rfc822": [".eml"],
    },
    maxFiles: 1,
    multiple: false,
  })

  const handleUpload = async () => {
    if (!file) return

    setUploading(true)
    try {
      const result = await uploadEmailFile(file)

      toast({
        title: "Análisis completado",
        description: `El archivo ha sido analizado: ${result.is_spam ? "SPAM" : "LEGÍTIMO"}`,
        variant: result.is_spam ? "destructive" : "default",
      })

      // Trigger refresh of results
      window.dispatchEvent(new CustomEvent("analysisComplete", { detail: result }))
      setFile(null)
    } catch (error) {
      toast({
        title: "Error",
        description: "No se pudo procesar el archivo. Intenta nuevamente.",
        variant: "destructive",
      })
    } finally {
      setUploading(false)
    }
  }

  const removeFile = () => {
    setFile(null)
  }

  return (
    <Card className="metric-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Upload className="w-5 h-5 text-primary" />
          Subir Archivo
        </CardTitle>
        <CardDescription>Arrastra un archivo de correo o haz clic para seleccionar</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {!file ? (
          <div
            {...getRootProps()}
            className={cn(
              "border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors",
              "hover:border-primary/50 hover:bg-primary/5",
              isDragActive && "border-primary bg-primary/10",
            )}
          >
            <input {...getInputProps()} />
            <div className="flex flex-col items-center gap-3">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <FileText className="w-8 h-8 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium">
                  {isDragActive ? "Suelta el archivo aquí" : "Arrastra un archivo aquí"}
                </p>
                <p className="text-xs text-muted-foreground mt-1">o haz clic para seleccionar (.txt, .eml)</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-4 rounded-lg bg-secondary border border-border">
              <FileText className="w-8 h-8 text-primary flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{file.name}</p>
                <p className="text-xs text-muted-foreground">{(file.size / 1024).toFixed(2)} KB</p>
              </div>
              <Button variant="ghost" size="icon" onClick={removeFile} disabled={uploading}>
                <X className="w-4 h-4" />
              </Button>
            </div>

            <Button onClick={handleUpload} disabled={uploading} className="w-full" size="lg">
              {uploading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Analizando...
                </>
              ) : (
                <>
                  <Upload className="w-4 h-4 mr-2" />
                  Analizar Archivo
                </>
              )}
            </Button>
          </div>
        )}

        <div className="pt-4 border-t border-border">
          <p className="text-xs text-muted-foreground">
            <span className="font-medium text-foreground">Formatos soportados:</span> .txt, .eml
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            <span className="font-medium text-foreground">Tamaño máximo:</span> 10 MB
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
