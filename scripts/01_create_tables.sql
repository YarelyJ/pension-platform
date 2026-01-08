-- Pension Management System Database Schema
-- Run this script to create all necessary tables

-- Users table for authentication
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'user',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Workers table (Trabajadores)
CREATE TABLE IF NOT EXISTS workers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  numero VARCHAR(50) UNIQUE NOT NULL,
  nombre VARCHAR(255) NOT NULL,
  banco VARCHAR(100) NOT NULL,
  cuenta VARCHAR(50) NOT NULL,
  clabe VARCHAR(50) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Pensioners table (Pensionados)
CREATE TABLE IF NOT EXISTS pensioners (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre VARCHAR(255) NOT NULL,
  worker_id UUID REFERENCES workers(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Payment records table (Comprobantes de pago)
CREATE TABLE IF NOT EXISTS payment_records (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  folio_number VARCHAR(50) NOT NULL,
  worker_id UUID REFERENCES workers(id) ON DELETE CASCADE,
  pensioner_id UUID REFERENCES pensioners(id) ON DELETE CASCADE,
  fecha_pago DATE NOT NULL,
  percepciones JSONB NOT NULL,
  importe_total DECIMAL(10, 2) NOT NULL,
  observaciones TEXT,
  status VARCHAR(50) DEFAULT 'completed',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Payment history table (Historial de pagos)
CREATE TABLE IF NOT EXISTS payment_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  payment_record_id UUID REFERENCES payment_records(id) ON DELETE CASCADE,
  fecha_inicial DATE NOT NULL,
  fecha_final DATE NOT NULL,
  worker_id UUID REFERENCES workers(id) ON DELETE CASCADE,
  pensioner_id UUID REFERENCES pensioners(id) ON DELETE CASCADE,
  total_pagado DECIMAL(10, 2) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX idx_workers_numero ON workers(numero);
CREATE INDEX idx_payment_records_folio ON payment_records(folio_number);
CREATE INDEX idx_payment_records_worker ON payment_records(worker_id);
CREATE INDEX idx_payment_records_pensioner ON payment_records(pensioner_id);
CREATE INDEX idx_payment_history_worker ON payment_history(worker_id);
CREATE INDEX idx_payment_history_dates ON payment_history(fecha_inicial, fecha_final);
