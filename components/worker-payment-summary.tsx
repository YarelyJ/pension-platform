"use client"

// Worker payment summary component
// Allows searching for a worker, displays their pensioner info, and shows payment summary with date range filtering

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import type { Worker, PaymentRecord } from "@/lib/db/schema"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { FileDown, Printer, FileText } from "lucide-react"

function generatePrintSummary(
  worker: Worker,
  payments: PaymentRecord[],
  dateStart: string,
  dateEnd: string,
  total: number,
) {
  const paymentsRows = payments
    .map(
      (p, idx) => `
    <tr>
      <td style="text-align: center; padding: 6px; border-bottom: 1px solid #ddd;">${idx + 1}</td>
      <td style="padding: 6px; border-bottom: 1px solid #ddd;">${new Date(p.fecha_pago).toLocaleDateString("es-MX")}</td>
      <td style="padding: 6px; border-bottom: 1px solid #ddd;">${p.percepciones.map((per) => per.descripcion).join(", ")}</td>
      <td style="padding: 6px; border-bottom: 1px solid #ddd; text-align: right;">$${p.importe_total.toLocaleString("es-MX", { minimumFractionDigits: 2 })}</td>
      <td style="padding: 6px; border-bottom: 1px solid #ddd;">${p.observaciones || ""}</td>
    </tr>
  `,
    )
    .join("")

  return `
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Resumen de Pago de Pensión</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: Arial, sans-serif; font-size: 11px; padding: 0; }
    .page { width: 210mm; margin: 0 auto; background: white; }
    .half-page { height: 148mm; padding: 15mm; position: relative; }
    .cut-line { border-top: 2px dashed #666; margin: 5mm 0; text-align: center; position: relative; }
    .cut-line:before { content: '✂ CORTAR AQUÍ ✂'; background: white; padding: 0 10px; position: relative; top: -10px; font-size: 10px; color: #666; }
    .header { display: flex; justify-content: space-between; margin-bottom: 15px; padding-bottom: 10px; border-bottom: 2px solid #333; }
    .institution-name { font-size: 13px; font-weight: bold; }
    .institution-subtitle { font-size: 10px; color: #666; }
    .folio-box { border: 2px solid #333; padding: 5px 10px; text-align: center; }
    .folio-label { font-size: 9px; font-weight: bold; }
    .folio-number { font-size: 16px; font-weight: bold; }
    .title { background: #8b7355; color: white; padding: 6px; text-align: center; font-weight: bold; font-size: 12px; margin: 10px 0; }
    .info-section { margin: 10px 0; }
    .info-row { display: flex; gap: 10px; margin-bottom: 4px; }
    .info-field { display: flex; flex: 1; font-size: 10px; }
    .info-label { font-weight: bold; margin-right: 5px; white-space: nowrap; }
    .info-value { border-bottom: 1px solid #333; flex: 1; padding: 2px 4px; }
    .section-title { background: #d4c4b0; padding: 4px 8px; font-weight: bold; font-size: 11px; margin: 8px 0 5px 0; }
    table { width: 100%; border-collapse: collapse; margin: 5px 0; font-size: 10px; }
    th { background: #8b7355; color: white; padding: 5px; text-align: left; font-weight: bold; }
    .total-row { background: #f0f0f0; font-weight: bold; border-top: 2px solid #333; }
    @media print { body { padding: 0; } }
  </style>
</head>
<body>
  <div class="page">
    <div class="half-page">
      <div class="header">
        <div>
          <div class="institution-name">TECNOLÓGICO DE ESTUDIOS SUPERIORES DE JILOTEPEC</div>
          <div class="institution-subtitle">Jilotepec, edo. de Méx.</div>
        </div>
      </div>
      <div class="title">RESUMEN DE PAGO DE PENSIÓN</div>
      <div class="info-section">
        <div class="info-row">
          <div class="info-field"><span class="info-label">Número Trabajador:</span><span class="info-value">${worker.numero}</span></div>
          <div class="info-field"><span class="info-label">Nombre Trabajador:</span><span class="info-value">${worker.nombre}</span></div>
        </div>
        <div class="section-title">DATOS DE LA PENSIONADA</div>
        <div class="info-row">
          <div class="info-field"><span class="info-label">Nombre:</span><span class="info-value">${worker.nombre_pensionada || ""}</span></div>
        </div>
        <div class="info-row">
          <div class="info-field"><span class="info-label">Banco:</span><span class="info-value">${worker.banco_pensionada || ""}</span></div>
          <div class="info-field"><span class="info-label">Cuenta:</span><span class="info-value">${worker.cuenta_pensionada || ""}</span></div>
        </div>
        <div class="info-row">
          <div class="info-field"><span class="info-label">Clabe:</span><span class="info-value">${worker.clabe_pensionada || ""}</span></div>
        </div>
        <div class="section-title">PERÍODO</div>
        <div class="info-row">
          <div class="info-field"><span class="info-label">Del:</span><span class="info-value">${dateStart || "Inicio"}</span></div>
          <div class="info-field"><span class="info-label">Al:</span><span class="info-value">${dateEnd || "Fin"}</span></div>
        </div>
      </div>
      <div class="section-title">PERCEPCIONES</div>
      <table>
        <thead><tr><th style="width: 40px;">No.</th><th>Fecha de Pago</th><th>Tipo</th><th style="width: 100px; text-align: right;">Importe</th><th>Observaciones</th></tr></thead>
        <tbody>
          ${paymentsRows}
          <tr class="total-row"><td colspan="3" style="text-align: right; padding: 8px;">TOTAL PAGADO:</td><td style="text-align: right; padding: 8px;">$${total.toLocaleString("es-MX", { minimumFractionDigits: 2 })}</td><td></td></tr>
        </tbody>
      </table>
    </div>
    <div class="cut-line"></div>
    <div class="half-page">
      <div class="header">
        <div>
          <div class="institution-name">TECNOLÓGICO DE ESTUDIOS SUPERIORES DE JILOTEPEC</div>
          <div class="institution-subtitle">Jilotepec, edo. de Méx.</div>
        </div>
      </div>
      <div class="title">RESUMEN DE PAGO DE PENSIÓN</div>
      <div class="info-section">
        <div class="info-row">
          <div class="info-field"><span class="info-label">Número Trabajador:</span><span class="info-value">${worker.numero}</span></div>
          <div class="info-field"><span class="info-label">Nombre Trabajador:</span><span class="info-value">${worker.nombre}</span></div>
        </div>
        <div class="section-title">DATOS DE LA PENSIONADA</div>
        <div class="info-row">
          <div class="info-field"><span class="info-label">Nombre:</span><span class="info-value">${worker.nombre_pensionada || ""}</span></div>
        </div>
        <div class="info-row">
          <div class="info-field"><span class="info-label">Banco:</span><span class="info-value">${worker.banco_pensionada || ""}</span></div>
          <div class="info-field"><span class="info-label">Cuenta:</span><span class="info-value">${worker.cuenta_pensionada || ""}</span></div>
        </div>
        <div class="info-row">
          <div class="info-field"><span class="info-label">Clabe:</span><span class="info-value">${worker.clabe_pensionada || ""}</span></div>
        </div>
        <div class="section-title">PERÍODO</div>
        <div class="info-row">
          <div class="info-field"><span class="info-label">Del:</span><span class="info-value">${dateStart || "Inicio"}</span></div>
          <div class="info-field"><span class="info-label">Al:</span><span class="info-value">${dateEnd || "Fin"}</span></div>
        </div>
      </div>
      <div class="section-title">PERCEPCIONES</div>
      <table>
        <thead><tr><th style="width: 40px;">No.</th><th>Fecha de Pago</th><th>Tipo</th><th style="width: 100px; text-align: right;">Importe</th><th>Observaciones</th></tr></thead>
        <tbody>
          ${paymentsRows}
          <tr class="total-row"><td colspan="3" style="text-align: right; padding: 8px;">TOTAL PAGADO:</td><td style="text-align: right; padding: 8px;">$${total.toLocaleString("es-MX", { minimumFractionDigits: 2 })}</td><td></td></tr>
        </tbody>
      </table>
    </div>
  </div>
</body>
</html>
  `
}

export function WorkerPaymentSummary() {
  const searchParams = useSearchParams()
  const workerFromUrl = searchParams?.get("worker")

  const [workers, setWorkers] = useState<Worker[]>([])
  const [payments, setPayments] = useState<PaymentRecord[]>([])
  const [selectedWorker, setSelectedWorker] = useState<Worker | null>(null)
  const [searchNumber, setSearchNumber] = useState("")
  const [dateStart, setDateStart] = useState("")
  const [dateEnd, setDateEnd] = useState("")

  useEffect(() => {
    fetchData()
  }, [])

  useEffect(() => {
    if (workerFromUrl && workers.length > 0) {
      setSearchNumber(workerFromUrl)
      const worker = workers.find((w) => w.numero === workerFromUrl)
      if (worker) {
        setSelectedWorker(worker)
      }
    }
  }, [workerFromUrl, workers])

  async function fetchData() {
    try {
      const [workersRes, paymentsRes] = await Promise.all([fetch("/api/workers"), fetch("/api/payments")])

      const workersData = await workersRes.json()
      const paymentsData = await paymentsRes.json()

      setWorkers(workersData)
      setPayments(paymentsData)
    } catch (error) {
      console.error("[v0] Error fetching data:", error)
    }
  }

  function handleWorkerSearch() {
    const worker = workers.find((w) => w.numero === searchNumber)
    setSelectedWorker(worker || null)
  }

  const filteredPayments = selectedWorker
    ? payments.filter((payment) => {
        const matchesWorker = payment.worker_id === selectedWorker.id
        const paymentDate = new Date(payment.fecha_pago)
        const start = dateStart ? new Date(dateStart) : null
        const end = dateEnd ? new Date(dateEnd) : null

        const matchesDateRange = (!start || paymentDate >= start) && (!end || paymentDate <= end)

        return matchesWorker && matchesDateRange
      })
    : []

  const totalPagado = filteredPayments.reduce((sum, p) => sum + p.importe_total, 0)

  function handlePrint() {
    if (!selectedWorker || filteredPayments.length === 0) return

    const printContent = generatePrintSummary(selectedWorker, filteredPayments, dateStart, dateEnd, totalPagado)
    const printWindow = window.open("", "_blank")
    if (printWindow) {
      printWindow.document.write(printContent)
      printWindow.document.close()
      printWindow.focus()
      setTimeout(() => {
        printWindow.print()
      }, 250)
    }
  }

  async function handleDownload() {
    if (!selectedWorker || filteredPayments.length === 0) return

    const csvContent = [
      ["Folio", "Fecha", "Percepciones", "Importe Total", "Observaciones"].join(","),
      ...filteredPayments.map((p) =>
        [
          p.folio_number,
          p.fecha_pago,
          p.percepciones.map((per) => `${per.descripcion}: $${per.importe}`).join("; "),
          p.importe_total,
          p.observaciones,
        ].join(","),
      ),
      ["", "", "TOTAL", totalPagado, ""].join(","),
    ].join("\n")

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
    const link = document.createElement("a")
    link.href = URL.createObjectURL(blob)
    link.download = `resumen-${selectedWorker.numero}-${dateStart || "inicio"}-${dateEnd || "fin"}.csv`
    link.click()
  }

  function handleOpenReceipt(paymentId: string) {
    window.open(`/api/payments/${paymentId}/receipt`, "_blank")
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Buscar Trabajador</CardTitle>
          <CardDescription>Ingresa el número del trabajador para ver su resumen de pagos</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 items-end">
            <div className="flex-1">
              <Label htmlFor="worker_search">Número de Trabajador</Label>
              <Input
                id="worker_search"
                value={searchNumber}
                onChange={(e) => setSearchNumber(e.target.value)}
                placeholder="Ej: 33"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleWorkerSearch()
                  }
                }}
              />
            </div>
            <Button onClick={handleWorkerSearch}>Buscar</Button>
          </div>
        </CardContent>
      </Card>

      {selectedWorker && (
        <Card className="border-2 border-blue-200 bg-blue-50/30">
          <CardHeader>
            <CardTitle className="text-xl">Información del Trabajador y Pensionada</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <h3 className="font-semibold text-lg border-b-2 border-slate-300 pb-2 text-slate-700">
                  Datos del Trabajador
                </h3>
                <div className="space-y-2 bg-white p-4 rounded-lg shadow-sm">
                  <div>
                    <span className="text-sm text-muted-foreground">Número:</span>
                    <p className="font-semibold text-lg">{selectedWorker.numero}</p>
                  </div>
                  <div>
                    <span className="text-sm text-muted-foreground">Nombre:</span>
                    <p className="font-semibold text-lg">{selectedWorker.nombre}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="font-semibold text-lg border-b-2 border-blue-400 pb-2 text-blue-700">
                  Datos de la Pensionada
                </h3>
                <div className="space-y-3 bg-white p-4 rounded-lg shadow-sm border-2 border-blue-200">
                  <div>
                    <span className="text-sm text-muted-foreground">Nombre:</span>
                    <p className="font-semibold text-lg text-blue-600">
                      {selectedWorker.nombre_pensionada || "No especificado"}
                    </p>
                  </div>
                  <div className="pt-2 border-t">
                    <span className="text-xs uppercase text-muted-foreground font-semibold">Datos Bancarios</span>
                  </div>
                  <div>
                    <span className="text-sm text-muted-foreground">Banco:</span>
                    <p className="font-medium">{selectedWorker.banco_pensionada || "No especificado"}</p>
                  </div>
                  <div>
                    <span className="text-sm text-muted-foreground">Cuenta:</span>
                    <p className="font-medium">{selectedWorker.cuenta_pensionada || "No especificado"}</p>
                  </div>
                  <div>
                    <span className="text-sm text-muted-foreground">CLABE:</span>
                    <p className="font-mono text-sm font-medium">
                      {selectedWorker.clabe_pensionada || "No especificado"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {selectedWorker && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <CardTitle>Resumen de Pagos</CardTitle>
                <CardDescription>Selecciona un rango de fechas para filtrar los pagos</CardDescription>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={handlePrint} disabled={filteredPayments.length === 0}>
                  <Printer className="w-4 h-4 mr-2" />
                  Imprimir
                </Button>
                <Button variant="outline" size="sm" onClick={handleDownload} disabled={filteredPayments.length === 0}>
                  <FileDown className="w-4 h-4 mr-2" />
                  Descargar CSV
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-lg">
                <div>
                  <Label htmlFor="date_start">Fecha Inicio</Label>
                  <Input id="date_start" type="date" value={dateStart} onChange={(e) => setDateStart(e.target.value)} />
                </div>
                <div>
                  <Label htmlFor="date_end">Fecha Fin</Label>
                  <Input id="date_end" type="date" value={dateEnd} onChange={(e) => setDateEnd(e.target.value)} />
                </div>
              </div>

              <div className="border rounded-lg overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Folio</TableHead>
                      <TableHead>Fecha</TableHead>
                      <TableHead>Percepciones</TableHead>
                      <TableHead className="text-right">Importe Total</TableHead>
                      <TableHead>Observaciones</TableHead>
                      <TableHead className="text-center">Acciones</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredPayments.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                          No se encontraron pagos para este trabajador en el rango de fechas seleccionado
                        </TableCell>
                      </TableRow>
                    ) : (
                      <>
                        {filteredPayments.map((payment) => (
                          <TableRow key={payment.id}>
                            <TableCell className="font-medium">{payment.folio_number}</TableCell>
                            <TableCell>
                              {new Date(payment.fecha_pago).toLocaleDateString("es-MX", {
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                              })}
                            </TableCell>
                            <TableCell>
                              <div className="space-y-1">
                                {payment.percepciones.map((per, idx) => (
                                  <div key={idx} className="text-sm">
                                    {per.descripcion}: ${per.importe.toLocaleString("es-MX")}
                                  </div>
                                ))}
                              </div>
                            </TableCell>
                            <TableCell className="text-right font-medium">
                              ${payment.importe_total.toLocaleString("es-MX")}
                            </TableCell>
                            <TableCell className="text-sm text-muted-foreground">{payment.observaciones}</TableCell>
                            <TableCell className="text-center">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleOpenReceipt(payment.id)}
                                title="Ver comprobante individual"
                              >
                                <FileText className="w-4 h-4" />
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                        <TableRow className="bg-blue-50 font-semibold text-base">
                          <TableCell colSpan={3} className="text-right">
                            TOTAL PAGADO:
                          </TableCell>
                          <TableCell className="text-right text-blue-700">
                            ${totalPagado.toLocaleString("es-MX", { minimumFractionDigits: 2 })}
                          </TableCell>
                          <TableCell colSpan={2}></TableCell>
                        </TableRow>
                      </>
                    )}
                  </TableBody>
                </Table>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
