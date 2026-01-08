"use client"

// History table component
// Comprehensive table of all payment records with filtering

import { useEffect, useState } from "react"
import type { PaymentRecord, Worker, Pensioner } from "@/lib/db/schema"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { PdfViewerDialog } from "@/components/pdf-viewer-dialog"

export function HistoryTable() {
  const [payments, setPayments] = useState<PaymentRecord[]>([])
  const [workers, setWorkers] = useState<Worker[]>([])
  const [pensioners, setPensioners] = useState<Pensioner[]>([])
  const [search, setSearch] = useState("")
  const [dateFilter, setDateFilter] = useState("")
  const [loading, setLoading] = useState(true)
  const [expandedRow, setExpandedRow] = useState<string | null>(null)
  const [pdfDialogOpen, setPdfDialogOpen] = useState(false)
  const [pdfUrl, setPdfUrl] = useState("")
  const [pdfTitle, setPdfTitle] = useState("")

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
      console.error("[v0] Error fetching data:", error)
    } finally {
      setLoading(false)
    }
  }

  function getWorker(workerId: string) {
    return workers.find((w) => w.id === workerId)
  }

  function getPensioner(pensionerId: string) {
    return pensioners.find((p) => p.id === pensionerId)
  }

  function handleDownloadPDF(paymentId: string) {
    window.open(`/api/payments/${paymentId}/pdf`, "_blank")
  }

  function handleDownloadReceipt(payment: PaymentRecord) {
    setPdfUrl(`/api/payments/${payment.id}/receipt`)
    setPdfTitle(`Comprobante ${payment.folio_number}`)
    setPdfDialogOpen(true)
  }

  const filteredPayments = payments.filter((payment) => {
    const worker = getWorker(payment.worker_id)
    const pensioner = getPensioner(payment.pensioner_id)

    const matchesSearch =
      payment.folio_number.includes(search) ||
      worker?.nombre.toLowerCase().includes(search.toLowerCase()) ||
      pensioner?.nombre.toLowerCase().includes(search.toLowerCase())

    const matchesDate = dateFilter ? payment.fecha_pago.startsWith(dateFilter) : true

    return matchesSearch && matchesDate
  })

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Registro de Pagos</CardTitle>
          <CardDescription>Historial completo de comprobantes de pago generados</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 mb-4">
            <Input
              placeholder="Buscar por folio, trabajador o pensionado..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="max-w-sm"
            />
            <Input type="month" value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} className="w-48" />
            {(search || dateFilter) && (
              <Button
                variant="outline"
                onClick={() => {
                  setSearch("")
                  setDateFilter("")
                }}
              >
                Limpiar filtros
              </Button>
            )}
          </div>

          {loading ? (
            <div className="text-center py-8 text-muted-foreground">Cargando...</div>
          ) : (
            <div className="border rounded-lg">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Folio</TableHead>
                    <TableHead>Fecha</TableHead>
                    <TableHead>Trabajador</TableHead>
                    <TableHead>Pensionado(a)</TableHead>
                    <TableHead>Banco</TableHead>
                    <TableHead className="text-right">Importe Total</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredPayments.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                        No se encontraron registros
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredPayments.map((payment) => {
                      const worker = getWorker(payment.worker_id)
                      const pensioner = getPensioner(payment.pensioner_id)
                      const isExpanded = expandedRow === payment.id

                      return (
                        <>
                          <TableRow key={payment.id}>
                            <TableCell className="font-medium">{payment.folio_number}</TableCell>
                            <TableCell>{new Date(payment.fecha_pago).toLocaleDateString("es-MX")}</TableCell>
                            <TableCell>{worker?.nombre || "N/A"}</TableCell>
                            <TableCell>{pensioner?.nombre || "N/A"}</TableCell>
                            <TableCell>{worker?.banco || "N/A"}</TableCell>
                            <TableCell className="text-right font-semibold">
                              ${payment.importe_total.toLocaleString("es-MX")}
                            </TableCell>
                            <TableCell>
                              <Badge variant={payment.status === "completed" ? "default" : "secondary"}>
                                {payment.status}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setExpandedRow(isExpanded ? null : payment.id)}
                              >
                                {isExpanded ? "Ocultar" : "Ver detalles"}
                              </Button>
                            </TableCell>
                          </TableRow>
                          {isExpanded && (
                            <TableRow>
                              <TableCell colSpan={8} className="bg-muted/30">
                                <div className="p-4 space-y-4">
                                  <div>
                                    <h4 className="font-semibold mb-2 text-foreground">Percepciones:</h4>
                                    <div className="space-y-1">
                                      {payment.percepciones.map((p, idx) => (
                                        <div key={idx} className="flex justify-between text-sm">
                                          <span>{p.descripcion}</span>
                                          <span className="font-medium">${p.importe.toLocaleString("es-MX")}</span>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                  {payment.observaciones && (
                                    <div>
                                      <h4 className="font-semibold mb-1 text-foreground">Observaciones:</h4>
                                      <p className="text-sm text-muted-foreground">{payment.observaciones}</p>
                                    </div>
                                  )}
                                  <div className="flex gap-2">
                                    <Button size="sm" variant="outline" onClick={() => handleDownloadReceipt(payment)}>
                                      Comprobante
                                    </Button>
                                  </div>
                                </div>
                              </TableCell>
                            </TableRow>
                          )}
                        </>
                      )
                    })
                  )}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
      <PdfViewerDialog open={pdfDialogOpen} onOpenChange={setPdfDialogOpen} pdfUrl={pdfUrl} title={pdfTitle} />
    </>
  )
}
