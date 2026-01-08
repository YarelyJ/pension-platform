"use client"

// Payment summary page by worker
// Allows searching for a worker and viewing their payment history with date range filtering

import { WorkerPaymentSummary } from "@/components/worker-payment-summary"

export default function ResumenPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-foreground">Resumen de Pagos por Trabajador</h2>
        <p className="text-muted-foreground">
          Busca al trabajador, consulta su pensionada y genera el resumen de pagos con rango de fechas
        </p>
      </div>

      <WorkerPaymentSummary />
    </div>
  )
}
