import 'dotenv/config'
import { PrismaClient } from "@prisma/client"
import { Pool } from 'pg'
import { PrismaPg } from '@prisma/adapter-pg'

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient }

const connectionString = process.env.DATABASE_URL

if (!connectionString) {
  throw new Error("DATABASE_URL is not defined")
}

// Manually parse the connection string if needed, or ensure pg handles it.
// The error "client password must be a string" often happens if the connection string 
// is missing a password or if it's not being parsed correctly by the Pool constructor.
const pool = new Pool({ 
  connectionString,
})

const adapter = new PrismaPg(pool)

export const prisma = globalForPrisma.prisma || new PrismaClient({ adapter })

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma
