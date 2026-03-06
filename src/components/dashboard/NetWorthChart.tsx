'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { TrendingUp } from "lucide-react"

const data = [
  { month: 'Jan', assets: 150000, liabilities: 45000, netWorth: 105000 },
  { month: 'Feb', assets: 152000, liabilities: 44000, netWorth: 108000 },
  { month: 'Mar', assets: 158000, liabilities: 43500, netWorth: 114500 },
  { month: 'Apr', assets: 162000, liabilities: 42800, netWorth: 119200 },
  { month: 'May', assets: 161000, liabilities: 42000, netWorth: 119000 },
  { month: 'Jun', assets: 167000, liabilities: 41200, netWorth: 125800 },
]

export function NetWorthChart() {
  const currentNetWorth = data[data.length - 1].netWorth
  const previousNetWorth = data[data.length - 2].netWorth
  const percentChange = ((currentNetWorth - previousNetWorth) / previousNetWorth) * 100

  return (
    <Card className="col-span-4">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-green-500" />
          Net Worth Tracker
        </CardTitle>
        <CardDescription>
          Your total net worth is <span className="font-bold text-foreground">${currentNetWorth.toLocaleString()}</span>. 
          <span className="ml-2 text-green-500">+{percentChange.toFixed(1)}% this month</span>
        </CardDescription>
      </CardHeader>
      <CardContent className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorNetWorth" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <XAxis dataKey="month" axisLine={false} tickLine={false} fontSize={12} />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              fontSize={12} 
              tickFormatter={(value) => `$${value / 1000}k`}
            />
            <CartesianGrid vertical={false} strokeDasharray="3 3" className="stroke-muted" />
            <Tooltip 
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              formatter={(value: number) => [`$${value.toLocaleString()}`, 'Net Worth']}
            />
            <Area 
              type="monotone" 
              dataKey="netWorth" 
              stroke="hsl(var(--primary))" 
              fillOpacity={1} 
              fill="url(#colorNetWorth)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
