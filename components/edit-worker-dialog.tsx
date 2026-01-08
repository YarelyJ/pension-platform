"use client"

import type React from "react"

// Dialog for editing existing workers
// Form pre-filled with worker data

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { Worker } from "@/lib/db/schema"

interface EditWorkerDialogProps {
  worker: Worker
  open: boolean
  onOpenChange: (open: boolean) => void
  onSuccess: () => void
}

export function EditWorkerDialog({ worker, open, onOpenChange, onSuccess }: EditWorkerDialogProps) {
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    numero: worker.numero,
    nombre: worker.nombre,
    nombre_pensionada: worker.nombre_pensionada || "",
    banco_pensionada: worker.banco_pensionada || "",
    cuenta_pensionada: worker.cuenta_pensionada || "",
    clabe_pensionada: worker.clabe_pensionada || "",
    banco: worker.banco,
    cuenta: worker.cuenta,
    clabe: worker.clabe,
  })

  useEffect(() => {
    setFormData({
      numero: worker.numero,
      nombre: worker.nombre,
      nombre_pensionada: worker.nombre_pensionada || "",
      banco_pensionada: worker.banco_pensionada || "",
      cuenta_pensionada: worker.cuenta_pensionada || "",
      clabe_pensionada: worker.clabe_pensionada || "",
      banco: worker.banco,
      cuenta: worker.cuenta,
      clabe: worker.clabe,
    })
  }, [worker])

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)

    try {
      const res = await fetch(`/api/workers/${worker.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (res.ok) {
        onSuccess()
        onOpenChange(false)
      } else {
        console.error("[v0] Error updating worker:", await res.text())
      }
    } catch (error) {
      console.error("[v0] Error updating worker:", error)
    } finally {
      setLoading(false)
    }
  }

  function handleChange(field: string, value: string) {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Editar Trabajador</DialogTitle>
          <DialogDescription>Modifica los datos del trabajador y pensionada</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Datos del Trabajador</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-numero">Número</Label>
                <Input
                  id="edit-numero"
                  value={formData.numero}
                  onChange={(e) => handleChange("numero", e.target.value)}
                  required
                  disabled={loading}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-nombre">Nombre Completo</Label>
                <Input
                  id="edit-nombre"
                  value={formData.nombre}
                  onChange={(e) => handleChange("nombre", e.target.value)}
                  required
                  disabled={loading}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-banco">Banco</Label>
                <Input
                  id="edit-banco"
                  value={formData.banco}
                  onChange={(e) => handleChange("banco", e.target.value)}
                  required
                  disabled={loading}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-cuenta">Cuenta</Label>
                <Input
                  id="edit-cuenta"
                  value={formData.cuenta}
                  onChange={(e) => handleChange("cuenta", e.target.value)}
                  required
                  disabled={loading}
                />
              </div>

              <div className="space-y-2 col-span-2">
                <Label htmlFor="edit-clabe">CLABE</Label>
                <Input
                  id="edit-clabe"
                  value={formData.clabe}
                  onChange={(e) => handleChange("clabe", e.target.value)}
                  required
                  disabled={loading}
                />
              </div>
            </div>
          </div>

          <div className="space-y-4 border-t pt-4">
            <h3 className="text-lg font-semibold">Datos de la Pensionada</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2 col-span-2">
                <Label htmlFor="edit-nombre_pensionada">Nombre de la Pensionada</Label>
                <Input
                  id="edit-nombre_pensionada"
                  value={formData.nombre_pensionada}
                  onChange={(e) => handleChange("nombre_pensionada", e.target.value)}
                  disabled={loading}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-banco_pensionada">Banco</Label>
                <Input
                  id="edit-banco_pensionada"
                  value={formData.banco_pensionada}
                  onChange={(e) => handleChange("banco_pensionada", e.target.value)}
                  disabled={loading}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-cuenta_pensionada">Cuenta</Label>
                <Input
                  id="edit-cuenta_pensionada"
                  value={formData.cuenta_pensionada}
                  onChange={(e) => handleChange("cuenta_pensionada", e.target.value)}
                  disabled={loading}
                />
              </div>

              <div className="space-y-2 col-span-2">
                <Label htmlFor="edit-clabe_pensionada">CLABE</Label>
                <Input
                  id="edit-clabe_pensionada"
                  value={formData.clabe_pensionada}
                  onChange={(e) => handleChange("clabe_pensionada", e.target.value)}
                  disabled={loading}
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={loading}>
              Cancelar
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Guardando..." : "Guardar Cambios"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
