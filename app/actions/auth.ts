"use server"

// Authentication server actions
// Handles login, logout, and session management

import { redirect } from "next/navigation"
import { db } from "@/lib/db/client"
import { setSession, clearSession } from "@/lib/auth/session"

export async function login(formData: FormData) {
  const email = formData.get("email") as string
  const password = formData.get("password") as string

  if (!email || !password) {
    return { error: "Email y contraseña son requeridos" }
  }

  try {
    const user = await db.users.findByEmail(email)

    if (!user) {
      return { error: "Credenciales inválidas" }
    }

    // In production, use bcrypt to compare hashed passwords
    // For development, we're doing simple comparison
    if (user.password_hash !== password) {
      return { error: "Credenciales inválidas" }
    }

    await setSession({
      id: user.id,
      email: user.email,
      role: user.role,
    })

    return { success: true }
  } catch (error) {
    console.error("[v0] Login error:", error)
    return { error: "Error al iniciar sesión" }
  }
}

export async function logout() {
  await clearSession()
  redirect("/login")
}
