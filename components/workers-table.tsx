"use client"

// Workers table component
// Displays workers data in a searchable table

import { useEffect, useState } from "react"
import type { Worker, Pensioner } from "@/lib/db/schema"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { EditWorkerDialog } from "@/components/edit-worker-dialog"

export function WorkersTable() {
  const [workers, setWorkers] = useState<Worker[]>([])
  const [pensioners, setPensioners] = useState<Pensioner[]>([])
  const [search, setSearch] = useState("")
  const [loading, setLoading] = useState(true)
  const [editingWorker, setEditingWorker] = useState<Worker | null>(null)

  useEffect(() => {
    fetchWorkers()
    fetchPensioners()
  }, [])

  async function fetchWorkers() {
    try {
      const res = await fetch("/api/workers")
      const data = await res.json()
      setWorkers(data)
    } catch (error) {
      console.error("[v0] Error fetching workers:", error)
    } finally {
      setLoading(false)
    }
  }

  async function fetchPensioners() {
    try {
      const res = await fetch("/api/pensioners")
      const data = await res.json()
      setPensioners(data)
    } catch (error) {
      console.error("[v0] Error fetching pensioners:", error)
    }
  }

  function getPensionerName(workerId: string): string {
    const pensioner = pensioners.find((p) => p.worker_id === workerId)
    return pensioner?.nombre || "N/A"
  }

  const filteredWorkers = workers.filter(
    (worker) => worker.nombre.toLowerCase().includes(search.toLowerCase()) || worker.numero.includes(search),
  )

  function handleWorkerUpdated() {
    setEditingWorker(null)
    fetchWorkers()
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Lista de Trabajadores</CardTitle>
          <CardDescription>
            Total: {workers.length} trabajador{workers.length !== 1 ? "es" : ""}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4">
            <Input
              placeholder="Buscar por nombre o número..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="max-w-sm"
            />
          </div>

          {loading ? (
            <div className="text-center py-8 text-muted-foreground">Cargando...</div>
          ) : (
            <div className="border rounded-lg overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Número</TableHead>
                    <TableHead>Nombre</TableHead>
                    <TableHead>Pensionada</TableHead>
                    <TableHead>Banco</TableHead>
                    <TableHead>Cuenta</TableHead>
                    <TableHead>CLABE</TableHead>
                    <TableHead>Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredWorkers.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                        No se encontraron trabajadores
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredWorkers.map((worker) => (
                      <TableRow key={worker.id}>
                        <TableCell className="font-medium">{worker.numero}</TableCell>
                        <TableCell>{worker.nombre}</TableCell>
                        <TableCell className="text-primary font-medium">{getPensionerName(worker.id)}</TableCell>
                        <TableCell>{worker.banco}</TableCell>
                        <TableCell>{worker.cuenta}</TableCell>
                        <TableCell className="font-mono text-sm">{worker.clabe}</TableCell>
                        <TableCell>
                          <Button variant="outline" size="sm" onClick={() => setEditingWorker(worker)}>
                            Editar
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      {editingWorker && (
        <EditWorkerDialog
          worker={editingWorker}
          open={!!editingWorker}
          onOpenChange={(open) => !open && setEditingWorker(null)}
          onSuccess={handleWorkerUpdated}
        />
      )}
    </>
  )
}
