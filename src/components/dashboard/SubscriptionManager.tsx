'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, CreditCard, AlertCircle } from "lucide-react"

const MOCK_SUBSCRIPTIONS = [
  { id: 1, name: "Netflix", amount: 19.99, date: "2026-02-15", category: "Entertainment", logo: "N" },
  { id: 2, name: "Spotify", amount: 12.99, date: "2026-02-18", category: "Music", logo: "S" },
  { id: 3, name: "Adobe Creative Cloud", amount: 59.99, date: "2026-02-22", category: "Software", logo: "A" },
  { id: 4, name: "Gym Membership", amount: 45.00, date: "2026-03-01", category: "Health", logo: "G" },
]

export function SubscriptionManager() {
  const totalMonthly = MOCK_SUBSCRIPTIONS.reduce((acc, sub) => acc + sub.amount, 0)

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-primary" />
          Recurring Subscriptions
        </CardTitle>
        <CardDescription>
          You are spending <span className="font-bold text-foreground">${totalMonthly.toFixed(2)}</span> / month.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {MOCK_SUBSCRIPTIONS.map((sub) => (
            <div key={sub.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 font-bold text-primary">
                  {sub.logo}
                </div>
                <div>
                  <p className="text-sm font-medium leading-none">{sub.name}</p>
                  <p className="text-xs text-muted-foreground">Renews {sub.date}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold">-${sub.amount}</p>
                <p className="text-xs text-muted-foreground">{sub.category}</p>
              </div>
            </div>
          ))}
          
          <div className="mt-4 flex items-center gap-2 rounded-md bg-yellow-500/15 p-3 text-sm text-yellow-600 dark:text-yellow-400">
            <AlertCircle className="h-4 w-4" />
            <p>Price hike detected: Netflix +$2.00 vs last month.</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
