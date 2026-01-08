// Session management utilities
// Handles user authentication state using cookies

import { cookies } from "next/headers"

export interface SessionUser {
  id: string
  email: string
  role: "admin" | "user"
}

const SESSION_COOKIE_NAME = "pension_session"

export async function setSession(user: SessionUser) {
  const cookieStore = await cookies()
  const sessionData = JSON.stringify(user)

  cookieStore.set(SESSION_COOKIE_NAME, sessionData, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7, // 7 days
    path: "/",
  })
}

export async function getSession(): Promise<SessionUser | null> {
  const cookieStore = await cookies()
  const sessionCookie = cookieStore.get(SESSION_COOKIE_NAME)

  if (!sessionCookie) return null

  try {
    return JSON.parse(sessionCookie.value)
  } catch {
    return null
  }
}

export async function clearSession() {
  const cookieStore = await cookies()
  cookieStore.delete(SESSION_COOKIE_NAME)
}

export async function requireAuth(): Promise<SessionUser> {
  const session = await getSession()

  if (!session) {
    throw new Error("Unauthorized")
  }

  return session
}

export async function requireAdmin(): Promise<SessionUser> {
  const session = await requireAuth()

  if (session.role !== "admin") {
    throw new Error("Forbidden: Admin access required")
  }

  return session
}
