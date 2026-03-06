'use client'

import React, { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2, Circle, ClipboardList, Award } from "lucide-react"

const INITIAL_TASKS = [
  { id: '1', title: 'Upload latest tax return', completed: false, priority: 'High' },
  { id: '2', title: 'Cancel unused Disney+ subscription', completed: true, priority: 'Medium' },
  { id: '3', title: 'Update emergency fund goal', completed: false, priority: 'High' },
]

export function ActionCenter() {
  const [tasks, setTasks] = useState(INITIAL_TASKS)
  const completedCount = tasks.filter(t => t.completed).length
  const progress = Math.round((completedCount / tasks.length) * 100)

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t))
  }

  return (
    <Card className="h-full border-primary/20 bg-primary/5">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <ClipboardList className="h-5 w-5 text-primary" />
            Advisor Action Plan
          </CardTitle>
          <div className="flex items-center gap-1 text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded">
            <Award className="h-3 w-3" /> {progress}% Done
          </div>
        </div>
        <CardDescription>
          Tasks assigned by Sarah Professional to optimize your health.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {/* Progress Bar */}
          <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
            <div 
              className="h-full bg-primary transition-all duration-500" 
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="pt-2 space-y-2">
            {tasks.map((task) => (
              <div 
                key={task.id} 
                onClick={() => toggleTask(task.id)}
                className={`flex items-center justify-between p-3 rounded-md cursor-pointer border transition-all ${
                  task.completed ? 'bg-muted/50 border-transparent opacity-60' : 'bg-background border-border hover:border-primary/50'
                }`}
              >
                <div className="flex items-center gap-3">
                  {task.completed ? (
                    <CheckCircle2 className="h-5 w-5 text-green-500" />
                  ) : (
                    <Circle className="h-5 w-5 text-muted-foreground" />
                  )}
                  <span className={`text-sm font-medium ${task.completed ? 'line-through' : ''}`}>
                    {task.title}
                  </span>
                </div>
                {!task.completed && (
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded uppercase ${
                    task.priority === 'High' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'
                  }`}>
                    {task.priority}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
