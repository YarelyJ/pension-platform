"use client"

import type React from "react"

// Dialog for adding new workers
// Form with all required worker fields

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useRouter } from "next/navigation"

export function AddWorkerDialog() {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)

    const formData = new FormData(e.currentTarget)
    const data = {
      numero: formData.get("numero") as string,
      nombre: formData.get("nombre") as string,
      nombre_pensionada: formData.get("nombre_pensionada") as string,
      banco_pensionada: formData.get("banco_pensionada") as string,
      cuenta_pensionada: formData.get("cuenta_pensionada") as string,
      clabe_pensionada: formData.get("clabe_pensionada") as string,
      banco: formData.get("banco") as string,
      cuenta: formData.get("cuenta") as string,
      clabe: formData.get("clabe") as string,
    }

    try {
      const res = await fetch("/api/workers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      if (res.ok) {
        setOpen(false)
        router.refresh()
      }
    } catch (error) {
      console.error("[v0] Error creating worker:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>Agregar Trabajador</Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Nuevo Trabajador</DialogTitle>
          <DialogDescription>Ingresa los datos del nuevo trabajador y pensionada</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Datos del Trabajador</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="numero">Número</Label>
                <Input id="numero" name="numero" required disabled={loading} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="nombre">Nombre Completo</Label>
                <Input id="nombre" name="nombre" required disabled={loading} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="banco">Banco</Label>
                <Input id="banco" name="banco" required disabled={loading} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="cuenta">Cuenta</Label>
                <Input id="cuenta" name="cuenta" required disabled={loading} />
              </div>

              <div className="space-y-2 col-span-2">
                <Label htmlFor="clabe">CLABE</Label>
                <Input id="clabe" name="clabe" required disabled={loading} />
              </div>
            </div>
          </div>

          <div className="space-y-4 border-t pt-4">
            <h3 className="text-lg font-semibold">Datos de la Pensionada</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2 col-span-2">
                <Label htmlFor="nombre_pensionada">Nombre de la Pensionada</Label>
                <Input id="nombre_pensionada" name="nombre_pensionada" disabled={loading} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="banco_pensionada">Banco</Label>
                <Input id="banco_pensionada" name="banco_pensionada" disabled={loading} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="cuenta_pensionada">Cuenta</Label>
                <Input id="cuenta_pensionada" name="cuenta_pensionada" disabled={loading} />
              </div>

              <div className="space-y-2 col-span-2">
                <Label htmlFor="clabe_pensionada">CLABE</Label>
                <Input id="clabe_pensionada" name="clabe_pensionada" disabled={loading} />
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)} disabled={loading}>
              Cancelar
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Guardando..." : "Guardar"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
