"use client"

import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Brain, TrendingUp, TrendingDown, AlertTriangle, Phone, Car, Shield, ChevronRight, Filter, Calendar, Target, Users, Clock, CheckCircle, Play } from "lucide-react"
import { useState } from "react"
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"

// Mock data for Edge-AI coaching analysis
const coachingAnalysisData = [
  {
    eventType: "Cell Phone Use",
    alarmCount: 32,
    eventCount: 8,
    effectiveness: 75,
    trend: "up",
    icon: Phone,
    isOutlier: true,
    monthlyData: [
      { month: "Jan", effectiveness: 65, alarms: 25, events: 8 },
      { month: "Feb", effectiveness: 68, alarms: 28, events: 9 },
      { month: "Mar", effectiveness: 70, alarms: 30, events: 9 },
      { month: "Apr", effectiveness: 72, alarms: 32, events: 9 },
      { month: "May", effectiveness: 74, alarms: 34, events: 9 },
      { month: "Jun", effectiveness: 75, alarms: 32, events: 8 },
    ],
    driverBreakdown: [
      { driver: "John Doe", alarms: 8, events: 3, effectiveness: 62 },
      { driver: "Sarah Johnson", alarms: 6, events: 1, effectiveness: 83 },
      { driver: "Mike Chen", alarms: 5, events: 2, effectiveness: 60 },
      { driver: "Lisa Brown", alarms: 7, events: 1, effectiveness: 86 },
      { driver: "David Wilson", alarms: 6, events: 1, effectiveness: 83 },
    ]
  },
  {
    eventType: "Close Following",
    alarmCount: 45,
    eventCount: 12,
    effectiveness: 73,
    trend: "up",
    icon: Car,
    isOutlier: true,
    monthlyData: [
      { month: "Jan", effectiveness: 60, alarms: 40, events: 16 },
      { month: "Feb", effectiveness: 63, alarms: 42, events: 15 },
      { month: "Mar", effectiveness: 66, alarms: 44, events: 15 },
      { month: "Apr", effectiveness: 69, alarms: 46, events: 14 },
      { month: "May", effectiveness: 71, alarms: 48, events: 14 },
      { month: "Jun", effectiveness: 73, alarms: 45, events: 12 },
    ],
    driverBreakdown: [
      { driver: "Emily Davis", alarms: 10, events: 3, effectiveness: 70 },
      { driver: "James Miller", alarms: 8, events: 2, effectiveness: 75 },
      { driver: "Jennifer Lee", alarms: 9, events: 3, effectiveness: 67 },
      { driver: "Robert Smith", alarms: 7, events: 2, effectiveness: 71 },
      { driver: "Amanda White", alarms: 11, events: 2, effectiveness: 82 },
    ]
  },
  {
    eventType: "Seatbelt Violation",
    alarmCount: 18,
    eventCount: 6,
    effectiveness: 67,
    trend: "down",
    icon: Shield,
    isOutlier: false,
    monthlyData: [
      { month: "Jan", effectiveness: 72, alarms: 15, events: 4 },
      { month: "Feb", effectiveness: 70, alarms: 16, events: 5 },
      { month: "Mar", effectiveness: 68, alarms: 17, events: 5 },
      { month: "Apr", effectiveness: 66, alarms: 18, events: 6 },
      { month: "May", effectiveness: 64, alarms: 19, events: 7 },
      { month: "Jun", effectiveness: 67, alarms: 18, events: 6 },
    ],
    driverBreakdown: [
      { driver: "Thomas Brown", alarms: 4, events: 2, effectiveness: 50 },
      { driver: "Jessica Garcia", alarms: 3, events: 1, effectiveness: 67 },
      { driver: "Christopher Anderson", alarms: 5, events: 2, effectiveness: 60 },
      { driver: "Maria Rodriguez", alarms: 3, events: 1, effectiveness: 67 },
      { driver: "Daniel Thompson", alarms: 3, events: 0, effectiveness: 100 },
    ]
  },
]

// Mock data for coaching sessions assigned to drivers
const coachingSessions = [
  {
    id: 1,
    driver: "John Doe",
    eventType: "Cell Phone Use",
    assignedDate: "2024-01-15",
    dueDate: "2024-01-22",
    status: "pending",
    priority: "high",
    description: "Complete defensive driving course focusing on distracted driving prevention",
    progress: 0,
    coach: "Safety Trainer A",
    region: "North"
  },
  {
    id: 2,
    driver: "Sarah Johnson",
    eventType: "Close Following",
    assignedDate: "2024-01-10",
    dueDate: "2024-01-17",
    status: "in-progress",
    priority: "medium",
    description: "Practice maintaining safe following distances in various traffic conditions",
    progress: 65,
    coach: "Safety Trainer B",
    region: "South"
  },
  {
    id: 3,
    driver: "Mike Chen",
    eventType: "Hard Braking",
    assignedDate: "2024-01-12",
    dueDate: "2024-01-19",
    status: "completed",
    priority: "medium",
    description: "Review and practice smooth braking techniques",
    progress: 100,
    coach: "Safety Trainer C",
    region: "East"
  },
  {
    id: 4,
    driver: "Lisa Brown",
    eventType: "Lane Departure",
    assignedDate: "2024-01-08",
    dueDate: "2024-01-15",
    status: "completed",
    priority: "high",
    description: "Complete lane discipline training and awareness exercises",
    progress: 100,
    coach: "Safety Trainer A",
    region: "West"
  },
  {
    id: 5,
    driver: "David Wilson",
    eventType: "Speeding",
    assignedDate: "2024-01-14",
    dueDate: "2024-01-21",
    status: "pending",
    priority: "low",
    description: "Review speed management strategies and route planning",
    progress: 0,
    coach: "Safety Trainer B",
    region: "Central"
  },
  {
    id: 6,
    driver: "Emily Davis",
    eventType: "Seatbelt Violation",
    assignedDate: "2024-01-11",
    dueDate: "2024-01-18",
    status: "in-progress",
    priority: "high",
    description: "Complete safety compliance training and pre-trip inspection review",
    progress: 45,
    coach: "Safety Trainer C",
    region: "North"
  },
]

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8']

export default function CoachingAnalysisPage() {
  const router = useRouter()
  const [selectedEventType, setSelectedEventType] = useState("all")
  const [selectedStatus, setSelectedStatus] = useState("all")

  const getFilteredAnalysis = () => {
    let filtered = coachingAnalysisData
    
    if (selectedEventType !== "all") {
      filtered = filtered.filter(analysis => analysis.eventType === selectedEventType)
    }
    
    return filtered
  }

  const getFilteredSessions = () => {
    let filtered = coachingSessions
    
    if (selectedStatus !== "all") {
      filtered = filtered.filter(session => session.status === selectedStatus)
    }
    
    return filtered
  }

  const filteredAnalysis = getFilteredAnalysis()
  const filteredSessions = getFilteredSessions()
  
  const totalEffectiveness = coachingAnalysisData.reduce((sum, analysis) => sum + analysis.effectiveness, 0) / coachingAnalysisData.length
  const totalAlarms = coachingAnalysisData.reduce((sum, analysis) => sum + analysis.alarmCount, 0)
  const totalEvents = coachingAnalysisData.reduce((sum, analysis) => sum + analysis.eventCount, 0)
  const pendingSessions = coachingSessions.filter(session => session.status === "pending").length
  const completedSessions = coachingSessions.filter(session => session.status === "completed").length

  return (
    <div className="p-6 bg-slate-50 min-h-screen">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900 mb-2">Edge-AI Coaching Analysis</h1>
            <p className="text-slate-600">DSA warning effectiveness and coaching session management</p>
          </div>
          <Button 
            variant="outline" 
            onClick={() => router.push('/')}
            className="flex items-center space-x-2"
          >
            <Brain className="h-4 w-4" />
            <span>Back to Dashboard</span>
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Card className="border border-slate-200 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Avg Effectiveness</p>
                <p className="text-2xl font-bold text-blue-700">{totalEffectiveness.toFixed(1)}%</p>
              </div>
              <div className="p-2 bg-blue-50 rounded-lg">
                <Target className="h-5 w-5 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-slate-200 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Total Alarms</p>
                <p className="text-2xl font-bold text-orange-700">{totalAlarms}</p>
              </div>
              <div className="p-2 bg-orange-50 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-slate-200 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Prevented Events</p>
                <p className="text-2xl font-bold text-green-700">{totalAlarms - totalEvents}</p>
              </div>
              <div className="p-2 bg-green-50 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-slate-200 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Pending Sessions</p>
                <p className="text-2xl font-bold text-red-700">{pendingSessions}</p>
              </div>
              <div className="p-2 bg-red-50 rounded-lg">
                <Clock className="h-5 w-5 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="mb-6 border border-slate-200 shadow-sm">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-4 sm:space-y-0 sm:space-x-4">
            <div className="flex items-center space-x-2">
              <div className="p-2 bg-slate-100 rounded-lg">
                <Filter className="h-4 w-4 text-slate-600" />
              </div>
              <span className="text-sm font-medium text-slate-700">Filter Data</span>
            </div>
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-6">
              <div className="flex items-center space-x-3">
                <label className="text-sm font-medium text-slate-700 whitespace-nowrap">Event Type:</label>
                <Select value={selectedEventType} onValueChange={setSelectedEventType}>
                  <SelectTrigger className="w-48 h-9 bg-white text-slate-900 border-slate-300 hover:bg-slate-50">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Event Types</SelectItem>
                    <SelectItem value="Cell Phone Use">Cell Phone Use</SelectItem>
                    <SelectItem value="Close Following">Close Following</SelectItem>
                    <SelectItem value="Seatbelt Violation">Seatbelt Violation</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center space-x-3">
                <label className="text-sm font-medium text-slate-700 whitespace-nowrap">Session Status:</label>
                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger className="w-40 h-9 bg-white text-slate-900 border-slate-300 hover:bg-slate-50">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="in-progress">In Progress</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Coaching Effectiveness Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {filteredAnalysis.map((analysis) => {
          const Icon = analysis.icon
          return (
            <Card key={analysis.eventType} className="border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-slate-100 rounded-lg">
                      <Icon className="h-5 w-5 text-slate-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900">{analysis.eventType}</h3>
                      <p className="text-sm text-slate-500">Coaching effectiveness analysis</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge 
                      variant={analysis.effectiveness >= 70 ? "default" : analysis.effectiveness >= 50 ? "secondary" : "destructive"}
                      className={`text-xs px-2 py-1 font-medium ${
                        analysis.effectiveness >= 70 ? "bg-green-100 text-green-700 border-green-200" :
                        analysis.effectiveness >= 50 ? "bg-blue-100 text-blue-700 border-blue-200" : "bg-red-100 text-red-700 border-red-200"
                      }`}
                    >
                      {analysis.effectiveness}%
                    </Badge>
                    {analysis.isOutlier && (
                      <Badge variant="outline" className="text-xs border-orange-300 text-orange-700 bg-orange-50 px-2 py-1 font-medium">
                        Outlier
                      </Badge>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-4">
                  {/* Effectiveness Summary */}
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div>
                      <p className="text-sm text-slate-600">Alarms</p>
                      <p className="text-lg font-semibold text-slate-900">{analysis.alarmCount}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-slate-600">Events</p>
                      <p className="text-lg font-semibold text-slate-900">{analysis.eventCount}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-slate-600">Prevented</p>
                      <p className="text-lg font-semibold text-green-600">{analysis.alarmCount - analysis.eventCount}</p>
                    </div>
                  </div>

                  {/* Monthly Effectiveness Chart */}
                  <div>
                    <h4 className="text-sm font-medium text-slate-700 mb-2">6-Month Effectiveness</h4>
                    <div className="h-32">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={analysis.monthlyData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                          <XAxis dataKey="month" stroke="#64748b" fontSize={10} />
                          <YAxis stroke="#64748b" fontSize={10} domain={[0, 100]} />
                          <Tooltip 
                            contentStyle={{ 
                              backgroundColor: 'white', 
                              border: '1px solid #e2e8f0',
                              borderRadius: '8px'
                            }}
                          />
                          <Line 
                            type="monotone" 
                            dataKey="effectiveness" 
                            stroke={analysis.effectiveness >= 70 ? "#16a34a" : analysis.effectiveness >= 50 ? "#2563eb" : "#dc2626"} 
                            strokeWidth={2}
                            dot={{ fill: analysis.effectiveness >= 70 ? "#16a34a" : analysis.effectiveness >= 50 ? "#2563eb" : "#dc2626" }}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Driver Breakdown */}
                  <div>
                    <h4 className="text-sm font-medium text-slate-700 mb-2">Driver Performance</h4>
                    <div className="space-y-2">
                      {analysis.driverBreakdown.slice(0, 3).map((driver, index) => (
                        <div key={driver.driver} className="flex items-center justify-between p-2 bg-slate-50 rounded">
                          <span className="text-sm font-medium text-slate-900">{driver.driver}</span>
                          <div className="flex items-center space-x-2">
                            <span className="text-xs text-slate-600">{driver.alarms} alarms</span>
                            <span className="text-xs text-slate-600">{driver.events} events</span>
                            <Badge 
                              variant={driver.effectiveness >= 70 ? "default" : "secondary"}
                              className={`text-xs px-1 py-0.5 ${
                                driver.effectiveness >= 70 ? "bg-green-100 text-green-700 border-green-200" : "bg-blue-100 text-blue-700 border-blue-200"
                              }`}
                            >
                              {driver.effectiveness}%
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Coaching Sessions */}
      <Card className="border border-slate-200 shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Users className="h-5 w-5 text-slate-600" />
            <span>Assigned Coaching Sessions</span>
            <Badge variant="outline" className="text-xs border-slate-300 text-slate-700 bg-slate-100 px-2 py-1 font-medium">
              {filteredSessions.length} sessions
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredSessions.map((session) => (
              <div key={session.id} className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center">
                    <span className="text-sm font-bold text-slate-600">#{session.id}</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-slate-900">{session.driver}</h4>
                    <p className="text-sm text-slate-600">{session.eventType} • {session.region} Region</p>
                    <p className="text-xs text-slate-500 mt-1">{session.description}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <p className="text-sm font-medium text-slate-900">{session.coach}</p>
                    <p className="text-xs text-slate-600">Due: {new Date(session.dueDate).toLocaleDateString()}</p>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Badge
                      variant={
                        session.status === "completed" ? "default" :
                        session.status === "in-progress" ? "secondary" : "destructive"
                      }
                      className={`text-xs px-2 py-1 font-medium ${
                        session.status === "completed" ? "bg-green-100 text-green-700 border-green-200" :
                        session.status === "in-progress" ? "bg-blue-100 text-blue-700 border-blue-200" : "bg-red-100 text-red-700 border-red-200"
                      }`}
                    >
                      {session.status}
                    </Badge>
                    
                    {session.status === "in-progress" && (
                      <div className="w-16 bg-slate-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
                          style={{ width: `${session.progress}%` }}
                        ></div>
                      </div>
                    )}
                    
                    <Badge
                      variant={session.priority === "high" ? "destructive" : session.priority === "medium" ? "default" : "secondary"}
                      className={`text-xs px-2 py-1 font-medium ${
                        session.priority === "high" ? "bg-red-100 text-red-700 border-red-200" :
                        session.priority === "medium" ? "bg-orange-100 text-orange-700 border-orange-200" : "bg-blue-100 text-blue-700 border-blue-200"
                      }`}
                    >
                      {session.priority}
                    </Badge>
                  </div>
                  
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="border-slate-300 text-slate-700 hover:bg-slate-50 hover:border-slate-400"
                  >
                    <Play className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
          
          {filteredSessions.length === 0 && (
            <div className="text-center py-8">
              <Users className="h-12 w-12 text-slate-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-slate-900 mb-2">No coaching sessions found</h3>
              <p className="text-slate-600">Try adjusting your filters to see more results.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
} 