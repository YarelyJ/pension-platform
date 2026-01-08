// Payment records API endpoint
// Handles CRUD operations for payment records (comprobantes de pago)

import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db/client"
import { requireAuth } from "@/lib/auth/session"

export async function GET(request: NextRequest) {
  try {
    await requireAuth()

    const { searchParams } = new URL(request.url)
    const folio = searchParams.get("folio")

    if (folio) {
      const payment = await db.paymentRecords.findByFolio(folio)
      return NextResponse.json(payment || null)
    }

    const payments = await db.paymentRecords.findMany()
    return NextResponse.json(payments)
  } catch (error) {
    console.error("[v0] GET /api/payments error:", error)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
}

export async function POST(request: NextRequest) {
  try {
    await requireAuth()

    const body = await request.json()
    const { folio_number, worker_id, pensioner_id, fecha_pago, percepciones, importe_total, observaciones, status } =
      body

    if (!folio_number || !worker_id || !pensioner_id || !fecha_pago || !percepciones || importe_total === undefined) {
      return NextResponse.json({ error: "Todos los campos requeridos deben estar presentes" }, { status: 400 })
    }

    const newPayment = await db.paymentRecords.create({
      folio_number,
      worker_id,
      pensioner_id,
      fecha_pago,
      percepciones,
      importe_total,
      observaciones: observaciones || "",
      status: status || "completed",
    })

    return NextResponse.json(newPayment, { status: 201 })
  } catch (error) {
    console.error("[v0] POST /api/payments error:", error)
    return NextResponse.json({ error: "Error al crear registro de pago" }, { status: 500 })
  }
}
