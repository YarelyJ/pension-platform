import Link from "next/link"
import { Button } from "@/components/ui/button"
import { FileText, Shield, Users } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center mb-12">
          <div className="inline-block bg-white rounded-lg shadow-md px-6 py-4 mb-6">
            <h1 className="text-2xl md:text-3xl font-bold text-slate-800">TECNOLÓGICO DE ESTUDIOS</h1>
            <h2 className="text-xl md:text-2xl font-semibold text-slate-700">SUPERIORES DE JILOTEPEC</h2>
            <p className="text-sm text-slate-600 mt-1">Jilotepec, edo. de Méx.</p>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            {/* Hero Section */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white px-8 py-12 md:px-12 md:py-16 text-center">
              <FileText className="w-16 h-16 mx-auto mb-4" />
              <h3 className="text-3xl md:text-4xl font-bold mb-4">Sistema de Pensión Alimenticia</h3>
              <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto">
                Plataforma integral para la gestión y control de comprobantes de pago de pensión alimenticia
              </p>
            </div>

            {/* Features */}
            <div className="grid md:grid-cols-3 gap-6 px-8 py-10 md:px-12">
              <div className="text-center">
                <div className="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Users className="w-7 h-7 text-blue-700" />
                </div>
                <h4 className="font-semibold text-slate-800 mb-2">Gestión de Trabajadores</h4>
                <p className="text-sm text-slate-600">Administra la información de trabajadores y pensionados</p>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3">
                  <FileText className="w-7 h-7 text-blue-700" />
                </div>
                <h4 className="font-semibold text-slate-800 mb-2">Comprobantes de Pago</h4>
                <p className="text-sm text-slate-600">Genera y descarga comprobantes oficiales en PDF</p>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Shield className="w-7 h-7 text-blue-700" />
                </div>
                <h4 className="font-semibold text-slate-800 mb-2">Seguro y Confiable</h4>
                <p className="text-sm text-slate-600">Sistema protegido con autenticación y control de acceso</p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="px-8 pb-12 md:px-12">
              <div className="bg-slate-50 rounded-xl p-8 text-center">
                <h4 className="text-xl font-semibold text-slate-800 mb-6">Comienza a usar la plataforma</h4>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <Link href="/login">
                    <Button
                      size="lg"
                      className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg"
                    >
                      Iniciar Sesión
                    </Button>
                  </Link>
                  <Link href="/register">
                    <Button
                      size="lg"
                      variant="outline"
                      className="w-full sm:w-auto border-2 border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-6 text-lg bg-transparent"
                    >
                      Crear Cuenta
                    </Button>
                  </Link>
                </div>
                <p className="text-sm text-slate-600 mt-6">
                  ¿Necesitas ayuda? Contacta al departamento de contabilidad
                </p>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="text-center mt-12 text-slate-600 text-sm">
          <p>© 2025 Tecnológico de Estudios Superiores de Jilotepec</p>
          <p className="mt-1">Sistema de Gestión de Pensión Alimenticia</p>
        </footer>
      </div>
    </div>
  )
}
