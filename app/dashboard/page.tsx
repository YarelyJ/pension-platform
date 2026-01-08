// Dashboard home page
// Redirects to workers management by default

import { redirect } from "next/navigation"

export default function DashboardPage() {
  redirect("/dashboard/trabajadores")
}
