"use client"

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, Utensils, Zap } from "lucide-react"

const chartData = [
  { name: "Mon", saved: 12, claimed: 10 },
  { name: "Tue", saved: 15, claimed: 12 },
  { name: "Wed", saved: 8, claimed: 8 },
  { name: "Thu", saved: 20, claimed: 18 },
  { name: "Fri", saved: 25, claimed: 22 },
  { name: "Sat", saved: 30, claimed: 28 },
  { name: "Sun", saved: 18, claimed: 15 },
]

export function RestaurantDashboard() {
  return (
    <div className="mb-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Meals Saved
            </CardTitle>
            <Utensils className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">113</div>
            <p className="text-xs text-muted-foreground">
              in the last 7 days
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">CO₂ Saved (est.)</CardTitle>
             <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">282.5 kg</div>
            <p className="text-xs text-muted-foreground">
              ~2.5kg CO₂ saved per meal
            </p>
          </CardContent>
        </Card>
        <Card className="md:col-span-2 lg:col-span-1">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Claim Rate</CardTitle>
             <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">88.2%</div>
            <p className="text-xs text-muted-foreground">
              113 claimed / 128 listed
            </p>
          </CardContent>
        </Card>
         <Card className="col-span-1 md:col-span-2 lg:col-span-3">
            <CardHeader>
              <CardTitle>Weekly Activity</CardTitle>
              <CardDescription>Meals listed vs. meals claimed.</CardDescription>
            </CardHeader>
            <CardContent className="pl-2">
               <ResponsiveContainer width="100%" height={250}>
                <BarChart data={chartData}>
                  <XAxis
                    dataKey="name"
                    stroke="#888888"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="#888888"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => `${value}`}
                  />
                  <Bar dataKey="saved" fill="var(--color-saved)" radius={[4, 4, 0, 0]} name="Listed" />
                  <Bar dataKey="claimed" fill="var(--color-claimed)" radius={[4, 4, 0, 0]} name="Claimed" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
        </Card>
        <style jsx global>{`
            :root {
                --color-saved: hsl(var(--chart-2));
                --color-claimed: hsl(var(--chart-1));
            }
            .dark {
                 --color-saved: hsl(var(--chart-2));
                 --color-claimed: hsl(var(--chart-1));
            }
        `}</style>
    </div>
  )
}
