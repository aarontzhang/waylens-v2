"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { TrendingUp, Phone, Mail } from "lucide-react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { use } from "react"

const scoreData = [
  { date: "Jan", score: 78 },
  { date: "Feb", score: 82 },
  { date: "Mar", score: 79 },
  { date: "Apr", score: 85 },
  { date: "May", score: 88 },
  { date: "Jun", score: 85 },
]

const safetyActions = [
  {
    title: "Defensive Driving Course",
    description: "Complete online defensive driving training to improve hazard awareness",
    priority: "high",
    dueDate: "2024-01-15",
  },
  {
    title: "Speed Management",
    description: "Focus on maintaining consistent speeds and avoiding rapid acceleration",
    priority: "medium",
    dueDate: "2024-01-20",
  },
  {
    title: "Following Distance",
    description: "Practice maintaining safe following distances in various traffic conditions",
    priority: "low",
    dueDate: "2024-01-25",
  },
]

const insights = [
  "Safety score improved by 7 points over the last 3 months",
  "Hard braking events decreased by 40% since last month",
  "Most incidents occur during morning rush hour (7-9 AM)",
  "Performance is strongest on highway driving vs city driving",
]

export default function DriverProfile({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const driverName = slug.replace("-", " ").replace(/\b\w/g, (l) => l.toUpperCase())

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Driver Profile</h1>
        <p className="text-gray-600 mt-2">Detailed safety information for {driverName}</p>
      </div>

      {/* Driver Info Header */}
      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center">
                <span className="text-xl font-bold text-gray-600">
                  {driverName
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </span>
              </div>
              <div>
                <h2 className="text-2xl font-bold">{driverName}</h2>
                <div className="flex items-center space-x-4 text-gray-600 mt-1">
                  <div className="flex items-center space-x-1">
                    <Phone className="h-4 w-4" />
                    <span>(555) 123-4567</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Mail className="h-4 w-4" />
                    <span>john.doe@company.com</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-blue-600">85</div>
              <div className="text-sm text-gray-600">Current Safety Score</div>
              <Badge variant="secondary" className="mt-1">
                Active
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Safety Actions */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Safety Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {safetyActions.map((action, index) => (
              <div key={index} className="border rounded-lg p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold">{action.title}</h3>
                  <Badge
                    variant={
                      action.priority === "high"
                        ? "destructive"
                        : action.priority === "medium"
                          ? "default"
                          : "secondary"
                    }
                  >
                    {action.priority}
                  </Badge>
                </div>
                <p className="text-sm text-gray-600 mb-3">{action.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">Due: {action.dueDate}</span>
                  <Button size="sm" variant="outline">
                    Start
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Driver Score Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Driver Score Over Time</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={scoreData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis domain={[70, 100]} />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="score"
                    stroke="#3b82f6"
                    strokeWidth={3}
                    dot={{ fill: "#3b82f6", strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Insights */}
        <Card>
          <CardHeader>
            <CardTitle>Insights</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {insights.map((insight, index) => (
                <div key={index} className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg">
                  <TrendingUp className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">{insight}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
