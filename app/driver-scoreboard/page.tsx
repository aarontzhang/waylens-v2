"use client"

import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Users, Award, AlertCircle, TrendingUp, TrendingDown, ChevronRight, Calendar, Filter, BarChart3, Target } from "lucide-react"
import { useState } from "react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

// Mock data for all drivers with performance over time
const allDrivers = [
  { 
    name: "Sarah Johnson", 
    score: 98, 
    trend: "up", 
    improvement: "+5", 
    isOutlier: true,
    region: "North",
    totalEvents: 3,
    criticalEvents: 0,
    lastEvent: "2 weeks ago",
    performanceHistory: [
      { month: "Jan", score: 85 },
      { month: "Feb", score: 88 },
      { month: "Mar", score: 92 },
      { month: "Apr", score: 95 },
      { month: "May", score: 97 },
      { month: "Jun", score: 98 },
    ]
  },
  { 
    name: "Mike Chen", 
    score: 95, 
    trend: "up", 
    improvement: "+3", 
    isOutlier: false,
    region: "South",
    totalEvents: 5,
    criticalEvents: 1,
    lastEvent: "1 week ago",
    performanceHistory: [
      { month: "Jan", score: 82 },
      { month: "Feb", score: 85 },
      { month: "Mar", score: 88 },
      { month: "Apr", score: 90 },
      { month: "May", score: 93 },
      { month: "Jun", score: 95 },
    ]
  },
  { 
    name: "David Wilson", 
    score: 92, 
    trend: "stable", 
    improvement: "0", 
    isOutlier: false,
    region: "East",
    totalEvents: 7,
    criticalEvents: 0,
    lastEvent: "3 weeks ago",
    performanceHistory: [
      { month: "Jan", score: 90 },
      { month: "Feb", score: 91 },
      { month: "Mar", score: 92 },
      { month: "Apr", score: 92 },
      { month: "May", score: 92 },
      { month: "Jun", score: 92 },
    ]
  },
  { 
    name: "Emily Davis", 
    score: 90, 
    trend: "up", 
    improvement: "+2", 
    isOutlier: false,
    region: "West",
    totalEvents: 4,
    criticalEvents: 0,
    lastEvent: "1 month ago",
    performanceHistory: [
      { month: "Jan", score: 85 },
      { month: "Feb", score: 87 },
      { month: "Mar", score: 88 },
      { month: "Apr", score: 89 },
      { month: "May", score: 89 },
      { month: "Jun", score: 90 },
    ]
  },
  { 
    name: "James Miller", 
    score: 88, 
    trend: "down", 
    improvement: "-1", 
    isOutlier: false,
    region: "Central",
    totalEvents: 8,
    criticalEvents: 1,
    lastEvent: "2 weeks ago",
    performanceHistory: [
      { month: "Jan", score: 90 },
      { month: "Feb", score: 89 },
      { month: "Mar", score: 88 },
      { month: "Apr", score: 88 },
      { month: "May", score: 89 },
      { month: "Jun", score: 88 },
    ]
  },
  { 
    name: "Jennifer Lee", 
    score: 87, 
    trend: "up", 
    improvement: "+4", 
    isOutlier: false,
    region: "North",
    totalEvents: 6,
    criticalEvents: 0,
    lastEvent: "1 week ago",
    performanceHistory: [
      { month: "Jan", score: 80 },
      { month: "Feb", score: 82 },
      { month: "Mar", score: 85 },
      { month: "Apr", score: 86 },
      { month: "May", score: 87 },
      { month: "Jun", score: 87 },
    ]
  },
  { 
    name: "Robert Smith", 
    score: 85, 
    trend: "stable", 
    improvement: "0", 
    isOutlier: false,
    region: "South",
    totalEvents: 9,
    criticalEvents: 2,
    lastEvent: "3 days ago",
    performanceHistory: [
      { month: "Jan", score: 85 },
      { month: "Feb", score: 85 },
      { month: "Mar", score: 86 },
      { month: "Apr", score: 85 },
      { month: "May", score: 85 },
      { month: "Jun", score: 85 },
    ]
  },
  { 
    name: "Amanda White", 
    score: 84, 
    trend: "up", 
    improvement: "+1", 
    isOutlier: false,
    region: "East",
    totalEvents: 5,
    criticalEvents: 0,
    lastEvent: "2 weeks ago",
    performanceHistory: [
      { month: "Jan", score: 82 },
      { month: "Feb", score: 83 },
      { month: "Mar", score: 83 },
      { month: "Apr", score: 84 },
      { month: "May", score: 84 },
      { month: "Jun", score: 84 },
    ]
  },
  { 
    name: "Thomas Brown", 
    score: 83, 
    trend: "down", 
    improvement: "-2", 
    isOutlier: false,
    region: "West",
    totalEvents: 10,
    criticalEvents: 1,
    lastEvent: "1 week ago",
    performanceHistory: [
      { month: "Jan", score: 85 },
      { month: "Feb", score: 84 },
      { month: "Mar", score: 83 },
      { month: "Apr", score: 83 },
      { month: "May", score: 84 },
      { month: "Jun", score: 83 },
    ]
  },
  { 
    name: "Jessica Garcia", 
    score: 82, 
    trend: "up", 
    improvement: "+3", 
    isOutlier: false,
    region: "Central",
    totalEvents: 7,
    criticalEvents: 0,
    lastEvent: "3 weeks ago",
    performanceHistory: [
      { month: "Jan", score: 78 },
      { month: "Feb", score: 79 },
      { month: "Mar", score: 80 },
      { month: "Apr", score: 81 },
      { month: "May", score: 82 },
      { month: "Jun", score: 82 },
    ]
  },
  { 
    name: "John Doe", 
    score: 45, 
    trend: "down", 
    regression: "-8", 
    isOutlier: true,
    region: "North",
    totalEvents: 15,
    criticalEvents: 3,
    lastEvent: "2 hours ago",
    performanceHistory: [
      { month: "Jan", score: 65 },
      { month: "Feb", score: 62 },
      { month: "Mar", score: 58 },
      { month: "Apr", score: 52 },
      { month: "May", score: 48 },
      { month: "Jun", score: 45 },
    ]
  },
  { 
    name: "Lisa Brown", 
    score: 52, 
    trend: "down", 
    regression: "-5", 
    isOutlier: true,
    region: "South",
    totalEvents: 12,
    criticalEvents: 2,
    lastEvent: "1 day ago",
    performanceHistory: [
      { month: "Jan", score: 70 },
      { month: "Feb", score: 68 },
      { month: "Mar", score: 65 },
      { month: "Apr", score: 60 },
      { month: "May", score: 55 },
      { month: "Jun", score: 52 },
    ]
  },
]

export default function DriverScoreboardPage() {
  const router = useRouter()
  const [filter, setFilter] = useState("all") // all, top, bottom, outliers
  const [selectedRegion, setSelectedRegion] = useState("all")

  const getFilteredDrivers = () => {
    let filtered = allDrivers
    
    if (filter === "top") {
      filtered = filtered.filter(driver => driver.score >= 85)
    } else if (filter === "bottom") {
      filtered = filtered.filter(driver => driver.score < 70)
    } else if (filter === "outliers") {
      filtered = filtered.filter(driver => driver.isOutlier)
    }
    
    if (selectedRegion !== "all") {
      filtered = filtered.filter(driver => driver.region === selectedRegion)
    }
    
    return filtered.sort((a, b) => b.score - a.score)
  }

  const filteredDrivers = getFilteredDrivers()
  const topPerformers = allDrivers.filter(d => d.score >= 85).length
  const needsCoaching = allDrivers.filter(d => d.score < 70).length
  const criticalDrivers = allDrivers.filter(d => d.criticalEvents > 0).length

  return (
    <div className="p-6 bg-slate-50 min-h-screen">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900 mb-2">Driver Scoreboard</h1>
            <p className="text-slate-600">Comprehensive driver performance rankings and trends</p>
          </div>
          <Button 
            variant="outline" 
            onClick={() => router.push('/')}
            className="flex items-center space-x-2"
          >
            <Users className="h-4 w-4" />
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
                <p className="text-sm text-slate-600">Top Performers</p>
                <p className="text-2xl font-bold text-green-700">{topPerformers}</p>
              </div>
              <div className="p-2 bg-green-50 rounded-lg">
                <Award className="h-5 w-5 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-slate-200 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Needs Coaching</p>
                <p className="text-2xl font-bold text-red-700">{needsCoaching}</p>
              </div>
              <div className="p-2 bg-red-50 rounded-lg">
                <AlertCircle className="h-5 w-5 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-slate-200 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Critical Events</p>
                <p className="text-2xl font-bold text-orange-700">{criticalDrivers}</p>
              </div>
              <div className="p-2 bg-orange-50 rounded-lg">
                <AlertCircle className="h-5 w-5 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-slate-200 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Avg Score</p>
                <p className="text-2xl font-bold text-blue-700">78.2</p>
              </div>
              <div className="p-2 bg-blue-50 rounded-lg">
                <BarChart3 className="h-5 w-5 text-blue-600" />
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
              <span className="text-sm font-medium text-slate-700">Filter Drivers</span>
            </div>
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-6">
              <div className="flex items-center space-x-3">
                <label className="text-sm font-medium text-slate-700 whitespace-nowrap">Category:</label>
                <Select value={filter} onValueChange={setFilter}>
                  <SelectTrigger className="w-40 h-9 bg-white text-slate-900 border-slate-300 hover:bg-slate-50">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Drivers</SelectItem>
                    <SelectItem value="top">Top Performers</SelectItem>
                    <SelectItem value="bottom">Needs Coaching</SelectItem>
                    <SelectItem value="outliers">Outliers</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center space-x-3">
                <label className="text-sm font-medium text-slate-700 whitespace-nowrap">Region:</label>
                <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                  <SelectTrigger className="w-40 h-9 bg-white text-slate-900 border-slate-300 hover:bg-slate-50">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Regions</SelectItem>
                    <SelectItem value="North">North</SelectItem>
                    <SelectItem value="South">South</SelectItem>
                    <SelectItem value="East">East</SelectItem>
                    <SelectItem value="West">West</SelectItem>
                    <SelectItem value="Central">Central</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Driver Rankings */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredDrivers.map((driver, index) => (
          <Card key={driver.name} className="border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center">
                    <span className="text-sm font-bold text-slate-600">#{index + 1}</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">{driver.name}</h3>
                    <p className="text-sm text-slate-500">{driver.region} Region</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge 
                    variant={driver.score >= 85 ? "default" : driver.score >= 70 ? "secondary" : "destructive"}
                    className={`text-xs px-2 py-1 font-medium ${
                      driver.score >= 85 ? "bg-green-100 text-green-700 border-green-200" :
                      driver.score >= 70 ? "bg-blue-100 text-blue-700 border-blue-200" : "bg-red-100 text-red-700 border-red-200"
                    }`}
                  >
                    {driver.score}
                  </Badge>
                  {driver.isOutlier && (
                    <Badge variant="outline" className="text-xs border-orange-300 text-orange-700 bg-orange-50 px-2 py-1 font-medium">
                      Outlier
                    </Badge>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                {/* Performance Trend */}
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Trend:</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-16 h-8">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={driver.performanceHistory.slice(-4)}>
                          <Line 
                            type="monotone" 
                            dataKey="score" 
                            stroke={driver.trend === "up" ? "#16a34a" : driver.trend === "down" ? "#dc2626" : "#64748b"} 
                            strokeWidth={1.5}
                            dot={false}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                    <span className={`text-sm font-medium ${
                      driver.trend === "up" ? "text-green-600" : 
                      driver.trend === "down" ? "text-red-600" : "text-slate-600"
                    }`}>
                      {driver.improvement || driver.regression || "0"}
                    </span>
                  </div>
                </div>

                {/* Event Summary */}
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-xs text-slate-500">Total Events</p>
                    <p className="text-sm font-semibold text-slate-900">{driver.totalEvents}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Critical</p>
                    <p className="text-sm font-semibold text-red-600">{driver.criticalEvents}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Last Event</p>
                    <p className="text-sm font-semibold text-slate-900">{driver.lastEvent}</p>
                  </div>
                </div>

                {/* Performance Chart */}
                <div className="h-24">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={driver.performanceHistory}>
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
                        dataKey="score" 
                        stroke={driver.score >= 85 ? "#16a34a" : driver.score >= 70 ? "#2563eb" : "#dc2626"} 
                        strokeWidth={2}
                        dot={{ fill: driver.score >= 85 ? "#16a34a" : driver.score >= 70 ? "#2563eb" : "#dc2626" }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                {/* Action Button */}
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full border-slate-300 text-slate-700 hover:bg-slate-50 hover:border-slate-400"
                  onClick={() => router.push(`/driver/${driver.name.toLowerCase().replace(' ', '-')}`)}
                >
                  View Details <ChevronRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredDrivers.length === 0 && (
        <Card className="border border-slate-200 shadow-sm">
          <CardContent className="p-8 text-center">
            <Users className="h-12 w-12 text-slate-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-slate-900 mb-2">No drivers found</h3>
            <p className="text-slate-600">Try adjusting your filters to see more results.</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
} 