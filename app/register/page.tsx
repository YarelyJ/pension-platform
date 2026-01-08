import { RegisterForm } from "@/components/register-form"

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 px-4 py-8">
      <div className="w-full max-w-md">
        <div className="text-center mb-6">
          <div className="inline-block bg-white rounded-lg shadow-md px-6 py-3 mb-4">
            <h1 className="text-xl font-bold text-slate-800">TECNOLÓGICO DE ESTUDIOS</h1>
            <h2 className="text-lg font-semibold text-slate-700">SUPERIORES DE JILOTEPEC</h2>
          </div>
        </div>
        <RegisterForm />
      </div>
    </div>
  )
}
