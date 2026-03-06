'use client'

import { MOCK_ACCOUNTS, MOCK_TRANSACTIONS, MOCK_INSIGHTS } from "@/lib/mock-data"
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card"
import { 
  TrendingUp, 
  Wallet, 
  AlertCircle, 
  Lightbulb,
  ArrowUpRight
} from "lucide-react"
import GoalSimulator from "@/components/dashboard/GoalSimulator"
import { SubscriptionManager } from "@/components/dashboard/SubscriptionManager"
import { NetWorthChart } from "@/components/dashboard/NetWorthChart"
import { ActionCenter } from "@/components/dashboard/ActionCenter"
import { PredictiveCashFlow } from "@/components/dashboard/PredictiveCashFlow"

export default function ClientDashboard({ user }: { user: any }) {
  return (
    <main className="flex-1 p-6 space-y-8 max-w-7xl mx-auto w-full">
      {/* Top Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        {MOCK_ACCOUNTS.map((acc) => (
          <Card key={acc.id}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{acc.name}</CardTitle>
              <Wallet className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                ${acc.balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </div>
              <p className="text-xs text-muted-foreground">
                {acc.type.toLowerCase()}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Primary Insights Row */}
      <div className="grid gap-4 md:grid-cols-12">
        <div className="md:col-span-8">
          <NetWorthChart />
        </div>
        <div className="md:col-span-4">
          <PredictiveCashFlow />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-12">
        <div className="md:col-span-4">
          <SubscriptionManager />
        </div>
        
        {/* Advisor Action Plan & AI CFO Insights */}
        <div className="md:col-span-5 space-y-4">
          <ActionCenter />
          
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-yellow-500" />
                AI Financial CFO Insights
              </CardTitle>
              <CardDescription>
                Smart analysis of your current financial health.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {MOCK_INSIGHTS.map((insight, i) => (
                <div key={i} className="flex items-start gap-4 p-3 rounded-lg border bg-muted/50">
                  {insight.type === 'warning' && <AlertCircle className="h-5 w-5 text-destructive mt-0.5" />}
                  {insight.type === 'suggestion' && <TrendingUp className="h-5 w-5 text-green-500 mt-0.5" />}
                  {insight.type === 'info' && <ArrowUpRight className="h-5 w-5 text-blue-500 mt-0.5" />}
                  <div>
                    <h4 className="font-semibold text-sm">{insight.title}</h4>
                    <p className="text-sm text-muted-foreground">{insight.description}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Recent Transactions */}
        <div className="md:col-span-3">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Recent Transactions</CardTitle>
              <CardDescription>Your latest activity.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {MOCK_TRANSACTIONS.slice(0, 8).map((t) => (
                  <div key={t.id} className="flex items-center justify-between">
                    <div className="space-y-1">
                      <p className="text-sm font-medium leading-none truncate max-w-[100px]">{t.description}</p>
                      <p className="text-[10px] text-muted-foreground">{t.date}</p>
                    </div>
                    <div className={`text-sm font-bold ${t.amount < 0 ? 'text-destructive' : 'text-green-500'}`}>
                      {t.amount < 0 ? '-' : '+'}${Math.abs(t.amount).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="grid gap-4">
        <GoalSimulator />
      </div>
    </main>
  )
}
