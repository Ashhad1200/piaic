'use client'

import React, { useState } from 'react'
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card"
import { 
  Users, 
  Activity,
  AlertTriangle,
  ExternalLink,
  PlusCircle,
  CheckCircle2
} from "lucide-react"
import { Button } from "@/components/ui/button"

export default function AdvisorDashboard({ clients, user }: { clients: any[], user: any }) {
  const [selectedClient, setSelectedClient] = useState<string | null>(null)
  const [taskTitle, setTaskTitle] = useState('')

  const handleCreateTask = async (clientId: string) => {
    // In a real app, this would be a server action
    console.log(`Creating task for ${clientId}: ${taskTitle}`)
    alert(`Action Plan item created for ${clients.find(c => c.id === clientId)?.name}`)
    setTaskTitle('')
    setSelectedClient(null)
  }

  return (
    <main className="flex-1 p-6 space-y-8 max-w-7xl mx-auto w-full">
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Clients</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{clients.length}</div>
            <p className="text-xs text-muted-foreground">+2 from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Alerts</CardTitle>
            <AlertTriangle className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">Critical financial anomalies</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">System Health</CardTitle>
            <Activity className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Stable</div>
            <p className="text-xs text-muted-foreground">All syncs normal</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Client Portfolio & Action Plans</CardTitle>
          <CardDescription>Monitor clients and assign financial tasks.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative w-full overflow-auto">
            <table className="w-full caption-bottom text-sm">
              <thead>
                <tr className="border-b transition-colors hover:bg-muted/50">
                  <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Client Name</th>
                  <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Net Worth</th>
                  <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Status</th>
                  <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground">Assign Action</th>
                </tr>
              </thead>
              <tbody>
                {clients.map((client) => {
                  const totalBalance = client.accounts.reduce((sum: number, acc: any) => sum + acc.balance, 0)
                  return (
                    <tr key={client.id} className="border-b transition-colors hover:bg-muted/50">
                      <td className="p-4 align-middle font-medium">{client.name}</td>
                      <td className="p-4 align-middle font-semibold">
                        ${totalBalance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </td>
                      <td className="p-4 align-middle">
                        <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100">
                          Healthy
                        </span>
                      </td>
                      <td className="p-4 align-middle text-right">
                        {selectedClient === client.id ? (
                          <div className="flex items-center gap-2 justify-end">
                            <input 
                              className="h-8 rounded-md border border-input bg-background px-2 text-xs"
                              placeholder="e.g. Cancel Netflix"
                              value={taskTitle}
                              onChange={(e) => setTaskTitle(e.target.value)}
                            />
                            <Button size="sm" onClick={() => handleCreateTask(client.id)}>Add</Button>
                            <Button size="sm" variant="ghost" onClick={() => setSelectedClient(null)}>X</Button>
                          </div>
                        ) : (
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="gap-1"
                            onClick={() => setSelectedClient(client.id)}
                          >
                            <PlusCircle className="h-3 w-3" /> Action Plan
                          </Button>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </main>
  )
}
