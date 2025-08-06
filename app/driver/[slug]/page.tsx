"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { TrendingUp, Phone, Mail, User, Award, AlertCircle, ChevronRight, Clock, Target, BarChart3 } from "lucide-react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { use } from "react"
import { useRouter } from "next/navigation"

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
    status: "pending",
  },
  {
    title: "Speed Management",
    description: "Focus on maintaining consistent speeds and avoiding rapid acceleration",
    priority: "medium",
    dueDate: "2024-01-20",
    status: "in-progress",
  },
  {
    title: "Following Distance",
    description: "Practice maintaining safe following distances in various traffic conditions",
    priority: "low",
    dueDate: "2024-01-25",
    status: "completed",
  },
]

const insights = [
  "Safety score improved by 7 points over the last 3 months",
  "Hard braking events decreased by 40% since last month",
  "Most incidents occur during morning rush hour (7-9 AM)",
  "Performance is strongest on highway driving vs city driving",
]

const recentEvents = [
  { id: 1, event: "Hard Braking", time: "2 hours ago", severity: "medium", location: "Main St & 5th Ave" },
  { id: 2, event: "Near Miss", time: "1 day ago", severity: "high", location: "Downtown Intersection" },
  { id: 3, event: "Speeding", time: "2 days ago", severity: "low", location: "Highway 101" },
]

export default function DriverProfile({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const router = useRouter()
  const driverName = slug.replace("-", " ").replace(/\b\w/g, (l) => l.toUpperCase())

  const pendingActions = safetyActions.filter(a => a.status === "pending").length
  const completedActions = safetyActions.filter(a => a.status === "completed").length

  return (
    <div className="p-6 bg-slate-50 min-h-screen">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-slate-900 mb-2">Driver Profile</h1>
        <p className="text-slate-600">Detailed safety information for {driverName}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Driver Info & Stats */}
        <Card className="lg:col-span-2 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="pb-6">
            <CardTitle className="flex items-center justify-between text-lg">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-slate-100 rounded-lg">
                  <User className="h-5 w-5 text-slate-600" />
                </div>
                <span>Driver Information</span>
                <Badge variant="default" className="text-xs px-2 py-1">
                  Active
                </Badge>
              </div>
              <Button variant="ghost" size="sm" onClick={() => router.push('/')} className="text-slate-600 hover:text-slate-900 hover:bg-slate-100 px-3 py-2">
                Dashboard <ChevronRight className="h-4 w-4 ml-2" />
              </Button>
            </CardTitle>
            <p className="text-slate-500 text-sm">Personal details and current safety status</p>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-6">
              {/* Driver Header */}
              <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg bg-white">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center">
                    <span className="text-xl font-bold text-slate-600">
                      {driverName
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-slate-900">{driverName}</h2>
                    <div className="flex items-center space-x-4 text-slate-600 mt-1">
                      <div className="flex items-center space-x-1 text-sm">
                        <Phone className="h-4 w-4" />
                        <span>(555) 123-4567</span>
                      </div>
                      <div className="flex items-center space-x-1 text-sm">
                        <Mail className="h-4 w-4" />
                        <span>john.doe@company.com</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-slate-900">85</div>
                  <div className="text-sm text-slate-600">Safety Score</div>
                </div>
              </div>

              {/* Safety Actions */}
              <div>
                <h3 className="font-medium text-slate-900 mb-3 flex items-center text-base">
                  <div className="p-1.5 bg-slate-100 rounded-md mr-2">
                    <Target className="h-4 w-4 text-slate-600" />
                  </div>
                  Safety Actions ({pendingActions} pending)
                </h3>
                <div className="space-y-2">
                  {safetyActions.map((action, index) => (
                    <div 
                      key={index} 
                      className="flex items-center justify-between p-3 border border-slate-200 bg-white rounded-lg hover:bg-slate-50 transition-all duration-200"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="p-1.5 bg-slate-100 rounded-md">
                          <Target className="h-4 w-4 text-slate-600" />
                        </div>
                        <div>
                          <span className="font-medium text-slate-900 text-sm">{action.title}</span>
                          <span className="text-slate-500 text-xs block">{action.description}</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge
                          variant={
                            action.priority === "high" ? "destructive" :
                            action.priority === "medium" ? "default" : "secondary"
                          }
                          className="text-xs px-2 py-1"
                        >
                          {action.priority}
                        </Badge>
                        <Button size="sm" variant="outline" className="text-xs">
                          {action.status === "completed" ? "Completed" : "Start"}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Driver Score Chart */}
              <div>
                <h3 className="font-medium text-slate-900 mb-3 flex items-center text-base">
                  <div className="p-1.5 bg-slate-100 rounded-md mr-2">
                    <BarChart3 className="h-4 w-4 text-slate-600" />
                  </div>
                  Safety Score Trend
                </h3>
                <div className="p-4 border border-slate-200 rounded-lg bg-white">
                  <div className="h-48">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={scoreData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                        <XAxis dataKey="date" stroke="#64748b" fontSize={12} />
                        <YAxis domain={[70, 100]} stroke="#64748b" fontSize={12} />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'white', 
                            border: '1px solid #e2e8f0',
                            borderRadius: '8px'
                          }} 
                        />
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
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Insights & Recent Activity */}
        <Card className="border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="pb-6">
            <CardTitle className="flex items-center space-x-3 text-lg">
              <div className="p-2 bg-slate-100 rounded-lg">
                <TrendingUp className="h-5 w-5 text-slate-600" />
              </div>
              <span>Insights & Activity</span>
            </CardTitle>
            <p className="text-slate-500 text-sm">Performance insights and recent events</p>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-5">
              {/* Key Insights */}
              <div>
                <h3 className="font-medium text-slate-900 mb-3 flex items-center text-base">
                  <div className="p-1.5 bg-slate-100 rounded-md mr-2">
                    <Award className="h-4 w-4 text-slate-600" />
                  </div>
                  Key Insights
                </h3>
                <div className="space-y-2">
                  {insights.map((insight, index) => (
                    <div key={index} className="flex items-start space-x-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                      <TrendingUp className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-blue-800">{insight}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Events */}
              <div className="pt-3 border-t border-slate-200">
                <h3 className="font-medium text-slate-900 mb-3 flex items-center text-base">
                  <div className="p-1.5 bg-slate-100 rounded-md mr-2">
                    <AlertCircle className="h-4 w-4 text-slate-600" />
                  </div>
                  Recent Events
                </h3>
                <div className="space-y-2">
                  {recentEvents.map((event) => (
                    <div key={event.id} className="flex items-start space-x-3 p-2 rounded-lg hover:bg-slate-50 transition-colors">
                      <div className="p-1 bg-slate-100 rounded-md mt-0.5">
                        <AlertCircle className="h-3 w-3 text-slate-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-slate-900">{event.event}</p>
                        <p className="text-xs text-slate-600">📍 {event.location}</p>
                        <p className="text-xs text-slate-500">{event.time}</p>
                      </div>
                      <Badge
                        variant={
                          event.severity === "high" ? "destructive" :
                          event.severity === "medium" ? "default" : "secondary"
                        }
                        className={`text-xs px-1.5 py-0.5 font-medium text-white ${
                          event.severity === "high"
                            ? "bg-red-600 border-red-600"
                            : event.severity === "medium"
                              ? "bg-orange-600 border-orange-600"
                              : "bg-blue-600 border-blue-600"
                        }`}
                      >
                        {event.severity}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>

              {/* Performance Summary */}
              <div className="pt-3 border-t border-slate-200">
                <h3 className="font-medium text-slate-900 mb-3 flex items-center text-base">
                  <div className="p-1.5 bg-slate-100 rounded-md mr-2">
                    <Clock className="h-4 w-4 text-slate-600" />
                  </div>
                  Performance Summary
                </h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-2 bg-green-50 border border-green-200 rounded-lg">
                    <span className="text-sm font-medium text-green-800">Actions Completed</span>
                    <Badge variant="outline" className="text-xs border-green-300 text-green-700 bg-green-50 px-2 py-1">
                      {completedActions}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-orange-50 border border-orange-200 rounded-lg">
                    <span className="text-sm font-medium text-orange-800">Actions Pending</span>
                    <Badge variant="outline" className="text-xs border-orange-300 text-orange-700 bg-orange-50 px-2 py-1">
                      {pendingActions}
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Summary Alert */}
              {pendingActions > 0 && (
                <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="p-1.5 bg-amber-100 rounded-md">
                      <Target className="h-4 w-4 text-amber-600" />
                    </div>
                    <span className="text-sm font-medium text-amber-800">
                      {pendingActions} safety actions require attention
                    </span>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
