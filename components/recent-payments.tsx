"use client"

// Recent payments sidebar
// Shows recently created payment records

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import type { PaymentRecord, Worker, Pensioner } from "@/lib/db/schema"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Printer, FileText } from "lucide-react"
import { PdfViewerDialog } from "@/components/pdf-viewer-dialog"
import { useRouter } from "next/navigation"

export function RecentPayments() {
  const [payments, setPayments] = useState<PaymentRecord[]>([])
  const [workers, setWorkers] = useState<Worker[]>([])
  const [pensioners, setPensioners] = useState<Pensioner[]>([])
  const [loading, setLoading] = useState(true)
  const [pdfDialogOpen, setPdfDialogOpen] = useState(false)
  const [pdfUrl, setPdfUrl] = useState("")
  const [pdfTitle, setPdfTitle] = useState("")
  const router = useRouter()

  useEffect(() => {
    fetchData()
  }, [])

  async function fetchData() {
    try {
      const [paymentsRes, workersRes, pensionersRes] = await Promise.all([
        fetch("/api/payments"),
        fetch("/api/workers"),
        fetch("/api/pensioners"),
      ])

      const paymentsData = await paymentsRes.json()
      const workersData = await workersRes.json()
      const pensionersData = await pensionersRes.json()

      setPayments(paymentsData)
      setWorkers(workersData)
      setPensioners(pensionersData)
    } catch (error) {
      console.error("Error fetching data:", error)
    } finally {
      setLoading(false)
    }
  }

  function getWorkerName(workerId: string) {
    return workers.find((w) => w.id === workerId)?.nombre || "N/A"
  }

  function getPensionerName(pensionerId: string) {
    return pensioners.find((p) => p.id === pensionerId)?.nombre || "N/A"
  }

  function handlePrintReceipt(paymentId: string, folioNumber: string) {
    setPdfUrl(`/api/payments/${paymentId}/receipt`)
    setPdfTitle(`Comprobante ${folioNumber}`)
    setPdfDialogOpen(true)
  }

  function handleShowSummary(workerId: string) {
    router.push(`/dashboard/resumen?worker=${workerId}`)
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Pagos Recientes</CardTitle>
          <CardDescription>Últimos comprobantes generados</CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-8 text-muted-foreground">Cargando...</div>
          ) : payments.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">No hay pagos registrados</div>
          ) : (
            <div className="space-y-4">
              {payments.map((payment) => (
                <div key={payment.id} className="p-3 border rounded-lg space-y-2">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <p className="text-sm font-medium leading-none">Folio {payment.folio_number}</p>
                      <p className="text-xs text-muted-foreground">{getWorkerName(payment.worker_id)}</p>
                      <p className="text-xs text-muted-foreground">{getPensionerName(payment.pensioner_id)}</p>
                    </div>
                    <Badge variant="secondary">{payment.status}</Badge>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t">
                    <span className="text-xs text-muted-foreground">{payment.fecha_pago}</span>
                    <span className="text-sm font-semibold">${payment.importe_total.toLocaleString("es-MX")}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 pt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="bg-transparent"
                      onClick={() => handlePrintReceipt(payment.id, payment.folio_number)}
                      title="Ver comprobante"
                    >
                      <Printer className="h-3.5 w-3.5 mr-1" />
                      Comprobante
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="bg-transparent"
                      onClick={() => handleShowSummary(payment.worker_id)}
                      title="Ver resumen del trabajador"
                    >
                      <FileText className="h-3.5 w-3.5 mr-1" />
                      Resumen
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
      <PdfViewerDialog open={pdfDialogOpen} onOpenChange={setPdfDialogOpen} pdfUrl={pdfUrl} title={pdfTitle} />
    </>
  )
}
