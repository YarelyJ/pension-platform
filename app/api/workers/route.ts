// Workers API endpoint
// Handles CRUD operations for workers (trabajadores)

import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db/client"
import { requireAuth } from "@/lib/auth/session"

export async function GET(request: NextRequest) {
  try {
    await requireAuth()

    const { searchParams } = new URL(request.url)
    const numero = searchParams.get("numero")

    if (numero) {
      const worker = await db.workers.findByNumero(numero)
      return NextResponse.json(worker || null)
    }

    const workers = await db.workers.findMany()
    return NextResponse.json(workers)
  } catch (error) {
    console.error("[v0] GET /api/workers error:", error)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
}

export async function POST(request: NextRequest) {
  try {
    await requireAuth()

    const body = await request.json()
    const { numero, nombre, banco, cuenta, clabe } = body

    if (!numero || !nombre || !banco || !cuenta || !clabe) {
      return NextResponse.json({ error: "Todos los campos son requeridos" }, { status: 400 })
    }

    const newWorker = await db.workers.create({
      numero,
      nombre,
      banco,
      cuenta,
      clabe,
    })

    return NextResponse.json(newWorker, { status: 201 })
  } catch (error) {
    console.error("[v0] POST /api/workers error:", error)
    return NextResponse.json({ error: "Error al crear trabajador" }, { status: 500 })
  }
}
