// Images API endpoint
// Returns information about uploaded images from the user

import { NextResponse } from "next/server"
import { requireAuth } from "@/lib/auth/session"

// Image metadata from user uploads
const images = [
  {
    id: "1",
    name: "Comprobante de Pago - Folio 11",
    url: "/images/image.png",
    type: "comprobante",
    folio: "11",
    description: "Comprobante de pago de pensión para ANGEL SANABRIA / ANDREA RODRIGUEZ",
  },
  {
    id: "2",
    name: "Captura de Pensiones - Vista Principal",
    url: "/images/image.png",
    type: "captura",
    description: "Interfaz principal del sistema de captura de pensiones con lista de trabajadores",
  },
  {
    id: "3",
    name: "Historial - Resumen de Pagos",
    url: "/images/image.png",
    type: "historial",
    description: "Vista de historial con resumen de pagos por trabajador y fechas",
  },
  {
    id: "4",
    name: "Captura de Pensiones - Detalle Folio",
    url: "/images/image.png",
    type: "captura",
    folio: "11",
    description: "Vista detallada de captura con percepciones y montos totales",
  },
  {
    id: "5",
    name: "Captura de Pensiones - Formulario Completo",
    url: "/images/image.png",
    type: "captura",
    description: "Formulario completo de captura con todos los campos y búsqueda",
  },
  {
    id: "6",
    name: "Comprobante de Pago - Original",
    url: "/images/image.png",
    type: "comprobante",
    folio: "11",
    description: "Comprobante impreso original con firmas y sellos oficiales",
  },
]

export async function GET() {
  try {
    await requireAuth()
    return NextResponse.json(images)
  } catch (error) {
    console.error("[v0] GET /api/images error:", error)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
}
