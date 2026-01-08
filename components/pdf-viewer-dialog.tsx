"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Printer, Download } from "lucide-react"
import { useEffect, useRef, useState } from "react"

interface PdfViewerDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  pdfUrl: string
  title: string
}

export function PdfViewerDialog({ open, onOpenChange, pdfUrl, title }: PdfViewerDialogProps) {
  const [htmlContent, setHtmlContent] = useState("")
  const iframeRef = useRef<HTMLIFrameElement>(null)

  useEffect(() => {
    if (open && pdfUrl) {
      fetch(pdfUrl)
        .then((res) => res.text())
        .then((html) => setHtmlContent(html))
        .catch((err) => console.error("Error loading receipt:", err))
    }
  }, [open, pdfUrl])

  const handlePrint = () => {
    if (iframeRef.current?.contentWindow) {
      try {
        iframeRef.current.contentWindow.focus()
        iframeRef.current.contentWindow.print()
      } catch (error) {
        console.error("Error printing:", error)
        window.print()
      }
    }
  }

  const handleDownload = () => {
    const blob = new Blob([htmlContent], { type: "text/html" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${title}.html`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl h-[90vh] flex flex-col">
        <DialogHeader className="flex-row items-center justify-between space-y-0 pb-4">
          <DialogTitle>{title}</DialogTitle>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={handlePrint}>
              <Printer className="h-4 w-4 mr-2" />
              Imprimir
            </Button>
            <Button variant="outline" size="sm" onClick={handleDownload}>
              <Download className="h-4 w-4 mr-2" />
              Descargar
            </Button>
          </div>
        </DialogHeader>
        <div className="flex-1 border rounded-lg overflow-hidden bg-white">
          <iframe ref={iframeRef} srcDoc={htmlContent} className="w-full h-full" title={title} />
        </div>
      </DialogContent>
    </Dialog>
  )
}
