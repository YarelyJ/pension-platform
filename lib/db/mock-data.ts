// Mock data for development and testing
// This simulates database responses when no real database is connected

import type { Worker, Pensioner, PaymentRecord, User } from "./schema"

export const mockUsers: User[] = [
  {
    id: "1",
    email: "admin@tesjilotepec.edu.mx",
    password_hash: "admin123", // In production, this should be hashed
    role: "admin",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
]

export const mockWorkers: Worker[] = [
  {
    id: "w1",
    numero: "33",
    nombre: "ANGEL SANABRIA",
    nombre_pensionada: "ANDREA RODRIGUEZ",
    banco_pensionada: "BBVA",
    cuenta_pensionada: "1234567890",
    clabe_pensionada: "012180001234567890",
    banco: "bbva dorada",
    cuenta: "121212121212",
    clabe: "121212121212",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "w2",
    numero: "26",
    nombre: "ISABEL CARRERAS",
    nombre_pensionada: "LUCHA PEREZ",
    banco_pensionada: "BANCOMER",
    cuenta_pensionada: "9876543210",
    clabe_pensionada: "012180009876543210",
    banco: "bancomer",
    cuenta: "46545",
    clabe: "45665",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "w3",
    numero: "3",
    nombre: "PEDRO LOPEZ",
    nombre_pensionada: "LUCHA PEREZ",
    banco_pensionada: "BANCOMER",
    cuenta_pensionada: "5555555555",
    clabe_pensionada: "012180005555555555",
    banco: "bancomer",
    cuenta: "1a10",
    clabe: "1a16",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "w4",
    numero: "25",
    nombre: "PEDRO LOPEZ GONZALEZ",
    nombre_pensionada: "ROSALIA GONZALES",
    banco_pensionada: "BANCOMER",
    cuenta_pensionada: "1111111111",
    clabe_pensionada: "012180001111111111",
    banco: "BANCOMER",
    cuenta: "123123",
    clabe: "111111",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "w5",
    numero: "48",
    nombre: "PEDOR HANZ",
    nombre_pensionada: "LORENA LOPEZ",
    banco_pensionada: "AZTECA",
    cuenta_pensionada: "7777777777",
    clabe_pensionada: "127180007777777777",
    banco: "bbva dorada",
    cuenta: "",
    clabe: "AZTECA",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
]

export const mockPensioners: Pensioner[] = [
  {
    id: "p1",
    nombre: "ANDREA RODRIGUEZ",
    worker_id: "w1",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "p2",
    nombre: "LUCHA PEREZ",
    worker_id: "w2",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "p3",
    nombre: "LUCHA PEREZ",
    worker_id: "w3",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "p4",
    nombre: "ROSALIA GONZALES",
    worker_id: "w4",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "p5",
    nombre: "LORENA LOPEZ",
    worker_id: "w5",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
]

export const mockPaymentRecords: PaymentRecord[] = [
  {
    id: "pr1",
    folio_number: "11",
    worker_id: "w1",
    pensioner_id: "p1",
    fecha_pago: "2025-12-16",
    percepciones: [
      { descripcion: "30% salario", importe: 3000 },
      { descripcion: "aguinaldo", importe: 50000 },
    ],
    importe_total: 53000,
    observaciones: "pago de fin de año",
    status: "completed",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
]
