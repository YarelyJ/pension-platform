import { type NextRequest, NextResponse } from "next/server"
import { mockUsers } from "@/lib/db/mock-data"

export async function POST(request: NextRequest) {
  try {
    const { name, email, password } = await request.json()

    // Validate input
    if (!name || !email || !password) {
      return NextResponse.json({ error: "Todos los campos son requeridos" }, { status: 400 })
    }

    if (password.length < 6) {
      return NextResponse.json({ error: "La contraseña debe tener al menos 6 caracteres" }, { status: 400 })
    }

    // Check if user already exists
    const existingUser = mockUsers.find((user) => user.email === email)
    if (existingUser) {
      return NextResponse.json({ error: "El correo electrónico ya está registrado" }, { status: 400 })
    }

    // In a real application, you would:
    // 1. Hash the password with bcrypt
    // 2. Save the user to the database
    // 3. Send a verification email

    // For now, we'll add to mock data
    const newUser = {
      id: mockUsers.length + 1,
      name,
      email,
      password, // In production, this should be hashed!
      role: "user" as const,
      createdAt: new Date().toISOString(),
    }

    mockUsers.push(newUser)

    return NextResponse.json(
      {
        message: "Cuenta creada exitosamente",
        user: { id: newUser.id, name: newUser.name, email: newUser.email },
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("[v0] Registration error:", error)
    return NextResponse.json({ error: "Error interno del servidor" }, { status: 500 })
  }
}
