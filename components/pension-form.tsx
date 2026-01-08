"use client"

import type React from "react"

// Pension payment form
// Comprehensive form for capturing pension payment data

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import type { Worker, Pensioner } from "@/lib/db/schema"
import { PdfViewerDialog } from "@/components/pdf-viewer-dialog"

export function PensionForm() {
  const [workers, setWorkers] = useState<Worker[]>([])
  const [pensioners, setPensioners] = useState<Pensioner[]>([])
  const [selectedWorker, setSelectedWorker] = useState<Worker | null>(null)
  const [percepciones, setPercepciones] = useState([
    { descripcion: "30% salario", importe: 0 },
    { descripcion: "aguinaldo", importe: 0 },
    { descripcion: "", importe: 0 },
  ])
  const [loading, setLoading] = useState(false)
  const [pdfDialogOpen, setPdfDialogOpen] = useState(false)
  const [pdfUrl, setPdfUrl] = useState("")
  const [formData, setFormData] = useState({
    folio_number: "",
    fecha_pago: new Date().toISOString().split("T")[0],
    pensioner_id: "",
    observaciones: "",
  })

  useEffect(() => {
    fetchWorkers()
    fetchPensioners()
  }, [])

  async function fetchWorkers() {
    const res = await fetch("/api/workers")
    const data = await res.json()
    setWorkers(data)
  }

  async function fetchPensioners() {
    const res = await fetch("/api/pensioners")
    const data = await res.json()
    setPensioners(data)
  }

  function handleWorkerSearch(numero: string) {
    const worker = workers.find((w) => w.numero === numero)
    setSelectedWorker(worker || null)
  }

  function updatePercepcion(index: number, field: "descripcion" | "importe", value: string | number) {
    const newPercepciones = [...percepciones]
    newPercepciones[index] = {
      ...newPercepciones[index],
      [field]: field === "importe" ? Number(value) : value,
    }
    setPercepciones(newPercepciones)
  }

  function calculateTotal() {
    return percepciones.reduce((sum, p) => sum + (p.importe || 0), 0)
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!selectedWorker) return

    setLoading(true)

    const formDataSubmit = new FormData(e.currentTarget)
    const pensionerId = formDataSubmit.get("pensioner_id") as string

    const validPercepciones = percepciones.filter((p) => p.descripcion && p.importe > 0)

    const data = {
      folio_number: formDataSubmit.get("folio_number") as string,
      worker_id: selectedWorker.id,
      pensioner_id: pensionerId,
      fecha_pago: formDataSubmit.get("fecha_pago") as string,
      percepciones: validPercepciones,
      importe_total: calculateTotal(),
      observaciones: formDataSubmit.get("observaciones") as string,
      status: "completed",
    }

    try {
      const res = await fetch("/api/payments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      if (res.ok) {
        const createdPayment = await res.json()

        setPdfUrl(`/api/payments/${createdPayment.id}/receipt`)
        setPdfDialogOpen(true)

        alert("Comprobante de pago creado exitosamente")

        setSelectedWorker(null)
        setPercepciones([
          { descripcion: "30% salario", importe: 0 },
          { descripcion: "aguinaldo", importe: 0 },
          { descripcion: "", importe: 0 },
        ])
        setFormData({
          folio_number: "",
          fecha_pago: new Date().toISOString().split("T")[0],
          pensioner_id: "",
          observaciones: "",
        })
      }
    } catch (error) {
      console.error("[v0] Error creating payment:", error)
      alert("Error al crear el comprobante")
    } finally {
      setLoading(false)
    }
  }

  const workerPensioners = pensioners.filter((p) => p.worker_id === selectedWorker?.id)

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Comprobante de Pago de Pensión</CardTitle>
          <CardDescription>FOLIO No.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="folio_number">Número de Folio</Label>
                <Input
                  id="folio_number"
                  name="folio_number"
                  placeholder="11"
                  value={formData.folio_number}
                  onChange={(e) => setFormData({ ...formData, folio_number: e.target.value })}
                  required
                  disabled={loading}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="fecha_pago">Fecha de Pago</Label>
                <Input
                  id="fecha_pago"
                  name="fecha_pago"
                  type="date"
                  value={formData.fecha_pago}
                  onChange={(e) => setFormData({ ...formData, fecha_pago: e.target.value })}
                  required
                  disabled={loading}
                />
              </div>
            </div>

            <div className="space-y-4 p-4 border rounded-lg bg-muted/30">
              <h3 className="font-semibold text-foreground">Datos del Trabajador</h3>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="worker_numero">Buscar por Número de Trabajador</Label>
                  <Input
                    id="worker_numero"
                    placeholder="33"
                    onChange={(e) => handleWorkerSearch(e.target.value)}
                    disabled={loading}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="worker_name">Nombre</Label>
                  <Input
                    id="worker_name"
                    value={selectedWorker?.nombre || ""}
                    readOnly
                    className="bg-background"
                    placeholder="Selecciona un trabajador"
                  />
                </div>
              </div>

              {selectedWorker && (
                <div className="grid gap-4 md:grid-cols-3 text-sm">
                  <div>
                    <span className="text-muted-foreground">Banco:</span>
                    <p className="font-medium">{selectedWorker.banco}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Cuenta:</span>
                    <p className="font-medium">{selectedWorker.cuenta}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">CLABE:</span>
                    <p className="font-mono text-sm">{selectedWorker.clabe}</p>
                  </div>
                </div>
              )}
            </div>

            {selectedWorker && (
              <div className="space-y-2">
                <Label htmlFor="pensioner_id">Pensionado(a)</Label>
                <select
                  id="pensioner_id"
                  name="pensioner_id"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                  value={formData.pensioner_id}
                  onChange={(e) => setFormData({ ...formData, pensioner_id: e.target.value })}
                  required
                  disabled={loading}
                >
                  <option value="">Seleccionar pensionado(a)</option>
                  {workerPensioners.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.nombre}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="space-y-4">
              <h3 className="font-semibold text-foreground">Percepciones</h3>

              <div className="space-y-2">
                {percepciones.map((percepcion, index) => (
                  <div key={index} className="grid gap-2 md:grid-cols-2">
                    <Input
                      placeholder="Descripción"
                      value={percepcion.descripcion}
                      onChange={(e) => updatePercepcion(index, "descripcion", e.target.value)}
                      disabled={loading}
                    />
                    <Input
                      type="number"
                      placeholder="Importe"
                      step="0.01"
                      value={percepcion.importe || ""}
                      onChange={(e) => updatePercepcion(index, "importe", e.target.value)}
                      disabled={loading}
                    />
                  </div>
                ))}
              </div>

              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setPercepciones([...percepciones, { descripcion: "", importe: 0 }])}
                disabled={loading}
              >
                Agregar Percepción
              </Button>

              <div className="flex justify-end pt-4 border-t">
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Importe Total</p>
                  <p className="text-2xl font-bold text-foreground">${calculateTotal().toLocaleString("es-MX")}</p>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="observaciones">Observaciones</Label>
              <Textarea
                id="observaciones"
                name="observaciones"
                placeholder="pago de fin de año"
                rows={3}
                value={formData.observaciones}
                onChange={(e) => setFormData({ ...formData, observaciones: e.target.value })}
                disabled={loading}
              />
            </div>

            <div className="flex gap-2 justify-end pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setSelectedWorker(null)
                  setPercepciones([
                    { descripcion: "30% salario", importe: 0 },
                    { descripcion: "aguinaldo", importe: 0 },
                    { descripcion: "", importe: 0 },
                  ])
                  setFormData({
                    folio_number: "",
                    fecha_pago: new Date().toISOString().split("T")[0],
                    pensioner_id: "",
                    observaciones: "",
                  })
                }}
                disabled={loading}
              >
                Cancelar
              </Button>
              <Button type="submit" disabled={!selectedWorker || loading}>
                {loading ? "Guardando..." : "Guardar Comprobante"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
      <PdfViewerDialog
        open={pdfDialogOpen}
        onOpenChange={setPdfDialogOpen}
        pdfUrl={pdfUrl}
        title="Comprobante de Pago"
      />
    </>
  )
}
