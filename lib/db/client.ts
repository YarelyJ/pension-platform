// Database client wrapper
// This file provides a unified interface for database operations
// It uses mock data when DATABASE_URL is not configured

const isDevelopment = !process.env.DATABASE_URL

// Simple in-memory storage for development
const inMemoryWorkers = [...(await import("./mock-data")).mockWorkers]
const inMemoryPensioners = [...(await import("./mock-data")).mockPensioners]
const inMemoryPaymentRecords = [...(await import("./mock-data")).mockPaymentRecords]
const inMemoryUsers = [...(await import("./mock-data")).mockUsers]

export const db = {
  // Workers operations
  workers: {
    findMany: async () => {
      if (isDevelopment) return inMemoryWorkers
      // TODO: Add real database query when DATABASE_URL is configured
      throw new Error("Database not configured")
    },
    findById: async (id: string) => {
      if (isDevelopment) return inMemoryWorkers.find((w) => w.id === id)
      throw new Error("Database not configured")
    },
    findByNumero: async (numero: string) => {
      if (isDevelopment) return inMemoryWorkers.find((w) => w.numero === numero)
      throw new Error("Database not configured")
    },
    create: async (data: any) => {
      if (isDevelopment) {
        const newWorker = {
          id: `w${inMemoryWorkers.length + 1}`,
          ...data,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        }
        inMemoryWorkers.push(newWorker)
        return newWorker
      }
      throw new Error("Database not configured")
    },
    update: async (id: string, data: any) => {
      if (isDevelopment) {
        const index = inMemoryWorkers.findIndex((w) => w.id === id)
        if (index !== -1) {
          inMemoryWorkers[index] = {
            ...inMemoryWorkers[index],
            ...data,
            updated_at: new Date().toISOString(),
          }
          return inMemoryWorkers[index]
        }
      }
      throw new Error("Database not configured")
    },
  },

  // Pensioners operations
  pensioners: {
    findMany: async () => {
      if (isDevelopment) return inMemoryPensioners
      throw new Error("Database not configured")
    },
    findById: async (id: string) => {
      if (isDevelopment) return inMemoryPensioners.find((p) => p.id === id)
      throw new Error("Database not configured")
    },
    findByWorkerId: async (workerId: string) => {
      if (isDevelopment) return inMemoryPensioners.filter((p) => p.worker_id === workerId)
      throw new Error("Database not configured")
    },
    create: async (data: any) => {
      if (isDevelopment) {
        const newPensioner = {
          id: `p${inMemoryPensioners.length + 1}`,
          ...data,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        }
        inMemoryPensioners.push(newPensioner)
        return newPensioner
      }
      throw new Error("Database not configured")
    },
  },

  // Payment records operations
  paymentRecords: {
    findMany: async () => {
      if (isDevelopment) return inMemoryPaymentRecords
      throw new Error("Database not configured")
    },
    findById: async (id: string) => {
      if (isDevelopment) return inMemoryPaymentRecords.find((pr) => pr.id === id)
      throw new Error("Database not configured")
    },
    findByFolio: async (folioNumber: string) => {
      if (isDevelopment) return inMemoryPaymentRecords.find((pr) => pr.folio_number === folioNumber)
      throw new Error("Database not configured")
    },
    create: async (data: any) => {
      if (isDevelopment) {
        const newRecord = {
          id: `pr${inMemoryPaymentRecords.length + 1}`,
          ...data,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        }
        inMemoryPaymentRecords.push(newRecord)
        return newRecord
      }
      throw new Error("Database not configured")
    },
  },

  // Users operations
  users: {
    findByEmail: async (email: string) => {
      if (isDevelopment) return inMemoryUsers.find((u) => u.email === email)
      throw new Error("Database not configured")
    },
  },
}
