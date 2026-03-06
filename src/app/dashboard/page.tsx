import { auth, signOut } from "@/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import ClientDashboard from "@/components/dashboard/ClientDashboard"
import AdvisorDashboard from "@/components/dashboard/AdvisorDashboard"
import { Role } from "@prisma/client"
import { CommandMenu } from "@/components/CommandMenu"
import { ThemeToggle } from "@/components/ThemeToggle"
import { Button } from "@/components/ui/button"

export default async function DashboardPage() {
  const session = await auth()

  if (!session || !session.user) {
    redirect("/login")
  }

  // @ts-ignore
  const userRole = session.user.role as Role

  const logoutAction = async () => {
    'use server'
    await signOut({ redirectTo: '/login' })
  }

  const dashboardContent = userRole === Role.ADVISOR ? (
    <AdvisorDashboard clients={await prisma.user.findMany({
      where: { advisorId: session.user.id },
      include: { accounts: true }
    })} user={session.user} />
  ) : (
    <ClientDashboard user={session.user} />
  )

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-50 flex h-16 items-center gap-4 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-6">
        <h1 className="text-xl font-bold tracking-tight">FinGuidance</h1>
        
        <div className="ml-auto flex items-center gap-4">
          <CommandMenu />
          <ThemeToggle />
          
          <form action={logoutAction}>
            <Button variant="destructive" size="sm">
              Logout
            </Button>
          </form>
        </div>
      </header>
      
      {dashboardContent}
    </div>
  )
}
