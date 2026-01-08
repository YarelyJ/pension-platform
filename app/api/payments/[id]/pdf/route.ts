// PDF generation API endpoint
// Generates PDF receipt for a payment record

import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db/client"
import { requireAuth } from "@/lib/auth/session"
import { generateReceiptHTML } from "@/lib/pdf/receipt-generator"

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    await requireAuth()
    const { id } = await params

    const payment = await db.paymentRecords.findById(id)

    if (!payment) {
      return NextResponse.json({ error: "Registro de pago no encontrado" }, { status: 404 })
    }

    const worker = await db.workers.findById(payment.worker_id)
    const pensioner = await db.pensioners.findById(payment.pensioner_id)

    if (!worker || !pensioner) {
      return NextResponse.json({ error: "Datos incompletos" }, { status: 404 })
    }

    const html = generateReceiptHTML({
      payment,
      worker,
      pensioner,
    })

    return new NextResponse(html, {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
      },
    })
  } catch (error) {
    console.error("[v0] GET /api/payments/[id]/pdf error:", error)
    return NextResponse.json({ error: "Error al generar PDF" }, { status: 500 })
  }
}
