// Workers management page
// Displays list of workers with search and ability to add new workers

import { WorkersTable } from "@/components/workers-table"
import { AddWorkerDialog } from "@/components/add-worker-dialog"

export default function TrabajadoresPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground">Trabajadores</h2>
          <p className="text-muted-foreground">Gestiona los trabajadores y sus datos bancarios</p>
        </div>
        <AddWorkerDialog />
      </div>

      <WorkersTable />
    </div>
  )
}
