import 'dotenv/config'
import { Role, AccountType } from '@prisma/client'
import { hash } from 'bcryptjs'
import { prisma } from '../src/lib/prisma'

async function main() {
  const password = await hash('password123', 12)

  // 1. Create Admin
  await prisma.user.upsert({
    where: { email: 'admin@finguidance.com' },
    update: {},
    create: {
      email: 'admin@finguidance.com',
      name: 'Super Admin',
      password,
      role: Role.ADMIN,
    },
  })

  // 2. Create Advisor
  const advisor = await prisma.user.upsert({
    where: { email: 'sarah.advisor@finguidance.com' },
    update: {},
    create: {
      email: 'sarah.advisor@finguidance.com',
      name: 'Sarah Professional',
      password,
      role: Role.ADVISOR,
    },
  })

  // 3. Create Clients for this Advisor
  const clients = [
    { name: 'John Doe', email: 'john@example.com' },
    { name: 'Jane Smith', email: 'jane@example.com' },
    { name: 'Mike Ross', email: 'mike@example.com' },
  ]

  for (const clientData of clients) {
    const client = await prisma.user.upsert({
      where: { email: clientData.email },
      update: {},
      create: {
        ...clientData,
        password,
        role: Role.CLIENT,
        advisorId: advisor.id,
      },
    })

    // Add some mock accounts for clients
    await prisma.account.create({
      data: {
        userId: client.id,
        name: 'Primary Checking',
        type: AccountType.CHECKING,
        balance: Math.random() * 10000,
      }
    })
  }

  console.log('Seed data created successfully!')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
