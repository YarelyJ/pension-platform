// Pension management page
// Main interface for creating and managing pension payment records

import { PensionForm } from "@/components/pension-form"
import { RecentPayments } from "@/components/recent-payments"

export default function PensionPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-foreground">Captura de Pensiones</h2>
        <p className="text-muted-foreground">Crea y gestiona los comprobantes de pago de pensión alimenticia</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <PensionForm />
        </div>
        <div>
          <RecentPayments />
        </div>
      </div>
    </div>
  )
}
