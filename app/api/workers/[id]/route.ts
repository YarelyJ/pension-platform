// Worker by ID API endpoint
// Handles single worker operations (get, update)

import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db/client"
import { requireAuth } from "@/lib/auth/session"

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    await requireAuth()
    const { id } = await params

    const worker = await db.workers.findById(id)

    if (!worker) {
      return NextResponse.json({ error: "Trabajador no encontrado" }, { status: 404 })
    }

    return NextResponse.json(worker)
  } catch (error) {
    console.error("[v0] GET /api/workers/[id] error:", error)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
}

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    await requireAuth()
    const { id } = await params
    const body = await request.json()

    const updatedWorker = await db.workers.update(id, body)

    return NextResponse.json(updatedWorker)
  } catch (error) {
    console.error("[v0] PATCH /api/workers/[id] error:", error)
    return NextResponse.json({ error: "Error al actualizar trabajador" }, { status: 500 })
  }
}
