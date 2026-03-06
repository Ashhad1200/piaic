'use client'

import React, { useMemo } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts'
import { Timer, AlertTriangle, CheckCircle2 } from "lucide-react"

export function PredictiveCashFlow() {
  const data = useMemo(() => {
    let balance = 5420 // Starting balance
    const projection = []
    const today = new Date()
    
    // Recurring events
    const bills = [
      { day: 15, amount: -19.99, name: 'Netflix' },
      { day: 18, amount: -12.99, name: 'Spotify' },
      { day: 22, amount: -59.99, name: 'Adobe' },
      { day: 25, amount: 3200, name: 'Salary' }, // Big inflow
      { day: 1, amount: -1800, name: 'Rent' }
    ]

    for (let i = 0; i < 30; i++) {
      const date = new Date()
      date.setDate(today.getDate() + i)
      const dayOfMonth = date.getDate()
      
      // Apply bills
      const dailyBills = bills.filter(b => b.day === dayOfMonth)
      dailyBills.forEach(b => balance += b.amount)
      
      // Daily average spending (estimated)
      balance -= 45 

      projection.push({
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        balance: Math.round(balance),
        isWarning: balance < 1000
      })
    }
    return projection
  }, [])

  const daysToLow = data.findIndex(d => d.balance < 1500)
  const isSafe = data[data.length - 1].balance > data[0].balance

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Timer className="h-5 w-5 text-primary" />
            30-Day Cash Flow Forecast
          </CardTitle>
          {isSafe ? (
            <span className="flex items-center gap-1 text-xs font-bold text-green-500 bg-green-500/10 px-2 py-1 rounded">
              <CheckCircle2 className="h-3 w-3" /> Positive Trend
            </span>
          ) : (
            <span className="flex items-center gap-1 text-xs font-bold text-yellow-500 bg-yellow-500/10 px-2 py-1 rounded">
              <AlertTriangle className="h-3 w-3" /> Burn Rate High
            </span>
          )}
        </div>
        <CardDescription>
          Based on your $45/day avg spend and 5 upcoming bills.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[200px] w-full mb-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <XAxis dataKey="date" hide />
              <YAxis hide domain={['dataMin - 500', 'dataMax + 500']} />
              <Tooltip 
                formatter={(value: number) => [`$${value.toLocaleString()}`, 'Projected Balance']}
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Area 
                type="monotone" 
                dataKey="balance" 
                stroke="hsl(var(--primary))" 
                fill="hsl(var(--primary))" 
                fillOpacity={0.1} 
                strokeWidth={2}
              />
              <ReferenceLine y={1000} stroke="red" strokeDasharray="3 3" label={{ value: 'Danger Zone', position: 'right', fill: 'red', fontSize: 10 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        
        <div className="space-y-3">
          <div className="p-3 rounded-lg border bg-muted/50 flex items-center justify-between">
            <div className="text-sm">
              <p className="font-semibold">Estimated Ending Balance</p>
              <p className="text-xs text-muted-foreground">March 9, 2026</p>
            </div>
            <p className="text-xl font-bold">${data[data.length - 1].balance.toLocaleString()}</p>
          </div>
          
          <div className="flex gap-2">
            <div className="flex-1 p-2 rounded border text-center">
              <p className="text-[10px] uppercase text-muted-foreground font-bold tracking-wider">Runway</p>
              <p className="text-lg font-bold">{daysToLow > 0 ? daysToLow : 30}+ Days</p>
            </div>
            <div className="flex-1 p-2 rounded border text-center">
              <p className="text-[10px] uppercase text-muted-foreground font-bold tracking-wider">Avg Daily</p>
              <p className="text-lg font-bold text-destructive">-$45.00</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
