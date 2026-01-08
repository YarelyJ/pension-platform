// Payment history page
// Displays comprehensive payment history with filtering

import { HistoryTable } from "@/components/history-table"
import { HistorySummary } from "@/components/history-summary"

export default function HistorialPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-foreground">Historial de Pagos</h2>
        <p className="text-muted-foreground">Consulta el historial completo de pagos de pensión alimenticia</p>
      </div>

      <HistorySummary />
      <HistoryTable />
    </div>
  )
}
