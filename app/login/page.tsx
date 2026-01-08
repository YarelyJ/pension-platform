// Login page component
// Provides authentication interface for the pension management system

import { redirect } from "next/navigation"
import { getSession } from "@/lib/auth/session"
import { LoginForm } from "@/components/login-form"

export default async function LoginPage() {
  const session = await getSession()

  // Redirect to dashboard if already logged in
  if (session) {
    redirect("/dashboard")
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="w-full max-w-md">
        <LoginForm />
      </div>
    </div>
  )
}
