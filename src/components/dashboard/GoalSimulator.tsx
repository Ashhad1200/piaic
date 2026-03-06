'use client'

import React, { useState, useMemo } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

export default function GoalSimulator() {
  const [monthlySavings, setMonthlySavings] = useState(500)
  const [expectedReturn, setExpectedReturn] = useState(7)

  const data = useMemo(() => {
    let currentBalance = 0
    const monthlyRate = expectedReturn / 100 / 12
    const years = 30
    const projection = []

    for (let year = 0; year <= years; year++) {
      projection.push({
        year: 2026 + year,
        balance: Math.round(currentBalance)
      })

      for (let month = 0; month < 12; month++) {
        currentBalance = (currentBalance + monthlySavings) * (1 + monthlyRate)
      }
    }
    return projection
  }, [monthlySavings, expectedReturn])

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Goal Simulation: Retirement Planning</CardTitle>
        <CardDescription>Adjust your savings to see how your wealth grows over 30 years.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-6 md:grid-cols-2 mb-8">
          <div className="space-y-4">
            <label className="text-sm font-medium">Monthly Savings: ${monthlySavings}</label>
            <input 
              type="range" 
              min="100" 
              max="5000" 
              step="100"
              value={monthlySavings}
              onChange={(e) => setMonthlySavings(Number(e.target.value))}
              className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer"
            />
          </div>
          <div className="space-y-4">
            <label className="text-sm font-medium">Expected Annual Return: {expectedReturn}%</label>
            <input 
              type="range" 
              min="1" 
              max="15" 
              step="0.5"
              value={expectedReturn}
              onChange={(e) => setExpectedReturn(Number(e.target.value))}
              className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer"
            />
          </div>
        </div>

        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="year" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis 
                fontSize={12} 
                tickLine={false} 
                axisLine={false} 
                tickFormatter={(value) => `$${(value / 1000).toLocaleString()}k`} 
              />
              <Tooltip 
                formatter={(value: any) => [`$${value.toLocaleString()}`, 'Projected Balance']}
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Line 
                type="monotone" 
                dataKey="balance" 
                stroke="hsl(var(--primary))" 
                strokeWidth={2} 
                dot={false} 
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        
        <div className="mt-4 p-4 rounded-lg bg-primary/10 border border-primary/20 text-center">
          <p className="text-sm font-medium text-primary">
            In 30 years, you will have approximately 
            <span className="text-xl font-bold block">
              ${data[data.length - 1].balance.toLocaleString()}
            </span>
          </p>
        </div>
      </CardContent>
    </Card>
  )
}