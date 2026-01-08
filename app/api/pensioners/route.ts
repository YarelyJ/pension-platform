// Pensioners API endpoint
// Handles CRUD operations for pensioners (pensionados)

import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db/client"
import { requireAuth } from "@/lib/auth/session"

export async function GET(request: NextRequest) {
  try {
    await requireAuth()

    const { searchParams } = new URL(request.url)
    const workerId = searchParams.get("worker_id")

    if (workerId) {
      const pensioners = await db.pensioners.findByWorkerId(workerId)
      return NextResponse.json(pensioners)
    }

    const pensioners = await db.pensioners.findMany()
    return NextResponse.json(pensioners)
  } catch (error) {
    console.error("[v0] GET /api/pensioners error:", error)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
}

export async function POST(request: NextRequest) {
  try {
    await requireAuth()

    const body = await request.json()
    const { nombre, worker_id } = body

    if (!nombre || !worker_id) {
      return NextResponse.json({ error: "Nombre y trabajador son requeridos" }, { status: 400 })
    }

    const newPensioner = await db.pensioners.create({
      nombre,
      worker_id,
    })

    return NextResponse.json(newPensioner, { status: 201 })
  } catch (error) {
    console.error("[v0] POST /api/pensioners error:", error)
    return NextResponse.json({ error: "Error al crear pensionado" }, { status: 500 })
  }
}
