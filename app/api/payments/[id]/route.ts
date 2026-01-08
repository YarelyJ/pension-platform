// Payment record by ID API endpoint
// Handles single payment record operations

import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db/client"
import { requireAuth } from "@/lib/auth/session"

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    await requireAuth()
    const { id } = await params

    const payment = await db.paymentRecords.findById(id)

    if (!payment) {
      return NextResponse.json({ error: "Registro de pago no encontrado" }, { status: 404 })
    }

    return NextResponse.json(payment)
  } catch (error) {
    console.error("[v0] GET /api/payments/[id] error:", error)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
}
