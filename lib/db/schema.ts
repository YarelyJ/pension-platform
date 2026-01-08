// Database schema definitions for the pension management system
// This file defines the TypeScript types that match the database structure

export interface Worker {
  id: string
  numero: string // Worker number
  nombre: string // Full name
  nombre_pensionada?: string // Pensioner name
  cuenta_pensionada?: string // Pensioner bank account
  banco_pensionada?: string // Pensioner bank name
  clabe_pensionada?: string // Pensioner CLABE
  banco: string // Bank name
  cuenta: string // Bank account number
  clabe: string // CLABE interbancaria
  created_at: string
  updated_at: string
}

export interface Pensioner {
  id: string
  nombre: string // Full name of the person receiving pension
  worker_id: string // Foreign key to Worker
  created_at: string
  updated_at: string
}

export interface PaymentRecord {
  id: string
  folio_number: string // Folio number (e.g., "11")
  worker_id: string // Foreign key to Worker
  pensioner_id: string // Foreign key to Pensioner
  fecha_pago: string // Payment date
  percepciones: Perception[] // Array of perceptions (salary, aguinaldo, etc.)
  importe_total: number // Total amount
  observaciones: string // Observations/notes
  status: "draft" | "completed" | "cancelled"
  created_at: string
  updated_at: string
}

export interface Perception {
  descripcion: string // Description (e.g., "30% salario", "aguinaldo")
  importe: number // Amount
}

export interface PaymentHistory {
  id: string
  payment_record_id: string // Foreign key to PaymentRecord
  fecha_inicial: string // Start date
  fecha_final: string // End date
  worker_id: string // Foreign key to Worker
  pensioner_id: string // Foreign key to Pensioner
  total_pagado: number // Total paid
  created_at: string
}

export interface User {
  id: string
  email: string
  password_hash: string
  role: "admin" | "user"
  created_at: string
  updated_at: string
}
