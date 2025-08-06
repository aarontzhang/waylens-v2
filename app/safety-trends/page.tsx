"use client"

import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BarChart3, TrendingUp, TrendingDown, AlertTriangle, Phone, Car, Shield, ChevronRight, Filter, Calendar, Target } from "lucide-react"
import { useState } from "react"
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"

// Mock data for safety trends over time
const safetyTrendsData = [
  {
    eventType: "Cell Phone Use",
    riskLevel: "critical",
    currentWeek: 45,
    previousWeek: 32,
    change: "+40.6%",
    trend: "up",
    icon: Phone,
    isOutlier: true,
    monthlyData: [
      { month: "Jan", events: 28, warnings: 85, effectiveness: 67 },
      { month: "Feb", events: 32, warnings: 92, effectiveness: 65 },
      { month: "Mar", events: 35, warnings: 98, effectiveness: 64 },
      { month: "Apr", events: 38, warnings: 105, effectiveness: 64 },
      { month: "May", events: 42, warnings: 112, effectiveness: 62 },
      { month: "Jun", events: 45, warnings: 120, effectiveness: 62 },
    ],
    regionBreakdown: [
      { region: "North", events: 12, percentage: 26.7 },
      { region: "South", events: 8, percentage: 17.8 },
      { region: "East", events: 15, percentage: 33.3 },
      { region: "West", events: 6, percentage: 13.3 },
      { region: "Central", events: 4, percentage: 8.9 },
    ]
  },
  {
    eventType: "Close Following",
    riskLevel: "high",
    currentWeek: 28,
    previousWeek: 35,
    change: "-20.0%",
    trend: "down",
    icon: Car,
    isOutlier: false,
    monthlyData: [
      { month: "Jan", events: 40, warnings: 95, effectiveness: 58 },
      { month: "Feb", events: 38, warnings: 92, effectiveness: 59 },
      { month: "Mar", events: 35, warnings: 88, effectiveness: 60 },
      { month: "Apr", events: 32, warnings: 85, effectiveness: 62 },
      { month: "May", events: 30, warnings: 82, effectiveness: 63 },
      { month: "Jun", events: 28, warnings: 78, effectiveness: 64 },
    ],
    regionBreakdown: [
      { region: "North", events: 6, percentage: 21.4 },
      { region: "South", events: 8, percentage: 28.6 },
      { region: "East", events: 5, percentage: 17.9 },
      { region: "West", events: 4, percentage: 14.3 },
      { region: "Central", events: 5, percentage: 17.9 },
    ]
  },
  {
    eventType: "Seatbelt Violation",
    riskLevel: "medium",
    currentWeek: 15,
    previousWeek: 12,
    change: "+25.0%",
    trend: "up",
    icon: Shield,
    isOutlier: true,
    monthlyData: [
      { month: "Jan", events: 8, warnings: 25, effectiveness: 68 },
      { month: "Feb", events: 10, warnings: 28, effectiveness: 64 },
      { month: "Mar", events: 12, warnings: 32, effectiveness: 62 },
      { month: "Apr", events: 11, warnings: 30, effectiveness: 63 },
      { month: "May", events: 13, warnings: 35, effectiveness: 63 },
      { month: "Jun", events: 15, warnings: 38, effectiveness: 61 },
    ],
    regionBreakdown: [
      { region: "North", events: 3, percentage: 20.0 },
      { region: "South", events: 4, percentage: 26.7 },
      { region: "East", events: 2, percentage: 13.3 },
      { region: "West", events: 3, percentage: 20.0 },
      { region: "Central", events: 3, percentage: 20.0 },
    ]
  },
  {
    eventType: "Lane Departure",
    riskLevel: "high",
    currentWeek: 22,
    previousWeek: 18,
    change: "+22.2%",
    trend: "up",
    icon: Car,
    isOutlier: false,
    monthlyData: [
      { month: "Jan", events: 15, warnings: 45, effectiveness: 67 },
      { month: "Feb", events: 16, warnings: 48, effectiveness: 67 },
      { month: "Mar", events: 17, warnings: 50, effectiveness: 66 },
      { month: "Apr", events: 19, warnings: 52, effectiveness: 63 },
      { month: "May", events: 20, warnings: 55, effectiveness: 64 },
      { month: "Jun", events: 22, warnings: 58, effectiveness: 62 },
    ],
    regionBreakdown: [
      { region: "North", events: 5, percentage: 22.7 },
      { region: "South", events: 6, percentage: 27.3 },
      { region: "East", events: 4, percentage: 18.2 },
      { region: "West", events: 3, percentage: 13.6 },
      { region: "Central", events: 4, percentage: 18.2 },
    ]
  },
  {
    eventType: "Hard Braking",
    riskLevel: "medium",
    currentWeek: 38,
    previousWeek: 42,
    change: "-9.5%",
    trend: "down",
    icon: Car,
    isOutlier: false,
    monthlyData: [
      { month: "Jan", events: 45, warnings: 120, effectiveness: 62 },
      { month: "Feb", events: 42, warnings: 115, effectiveness: 63 },
      { month: "Mar", events: 40, warnings: 110, effectiveness: 64 },
      { month: "Apr", events: 38, warnings: 105, effectiveness: 64 },
      { month: "May", events: 40, warnings: 108, effectiveness: 63 },
      { month: "Jun", events: 38, warnings: 102, effectiveness: 63 },
    ],
    regionBreakdown: [
      { region: "North", events: 8, percentage: 21.1 },
      { region: "South", events: 10, percentage: 26.3 },
      { region: "East", events: 7, percentage: 18.4 },
      { region: "West", events: 6, percentage: 15.8 },
      { region: "Central", events: 7, percentage: 18.4 },
    ]
  },
]

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8']

export default function SafetyTrendsPage() {
  const router = useRouter()
  const [selectedEventType, setSelectedEventType] = useState("all")
  const [selectedRegion, setSelectedRegion] = useState("all")

  const getFilteredTrends = () => {
    let filtered = safetyTrendsData
    
    if (selectedEventType !== "all") {
      filtered = filtered.filter(trend => trend.eventType === selectedEventType)
    }
    
    return filtered
  }

  const filteredTrends = getFilteredTrends()
  const totalEvents = safetyTrendsData.reduce((sum, trend) => sum + trend.currentWeek, 0)
  const totalChange = safetyTrendsData.reduce((sum, trend) => {
    const change = parseFloat(trend.change.replace('%', ''))
    return sum + change
  }, 0)
  const criticalEvents = safetyTrendsData.filter(trend => trend.riskLevel === "critical").reduce((sum, trend) => sum + trend.currentWeek, 0)
  const improvingTrends = safetyTrendsData.filter(trend => trend.trend === "down").length

  return (
    <div className="p-6 bg-slate-50 min-h-screen">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900 mb-2">Safety & Risk Trending</h1>
            <p className="text-slate-600">Comprehensive safety event analysis and trend monitoring</p>
          </div>
          <Button 
            variant="outline" 
            onClick={() => router.push('/')}
            className="flex items-center space-x-2"
          >
            <BarChart3 className="h-4 w-4" />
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
                <p className="text-sm text-slate-600">Total Events</p>
                <p className="text-2xl font-bold text-slate-700">{totalEvents}</p>
              </div>
              <div className="p-2 bg-slate-50 rounded-lg">
                <BarChart3 className="h-5 w-5 text-slate-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-slate-200 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Critical Events</p>
                <p className="text-2xl font-bold text-red-700">{criticalEvents}</p>
              </div>
              <div className="p-2 bg-red-50 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-slate-200 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Overall Change</p>
                <p className={`text-2xl font-bold ${totalChange > 0 ? 'text-red-700' : 'text-green-700'}`}>
                  {totalChange > 0 ? '+' : ''}{totalChange.toFixed(1)}%
                </p>
              </div>
              <div className="p-2 bg-blue-50 rounded-lg">
                <TrendingUp className="h-5 w-5 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-slate-200 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Improving Trends</p>
                <p className="text-2xl font-bold text-green-700">{improvingTrends}</p>
              </div>
              <div className="p-2 bg-green-50 rounded-lg">
                <TrendingDown className="h-5 w-5 text-green-600" />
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
              <span className="text-sm font-medium text-slate-700">Filter Trends</span>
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
                    <SelectItem value="Lane Departure">Lane Departure</SelectItem>
                    <SelectItem value="Hard Braking">Hard Braking</SelectItem>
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

      {/* Trend Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredTrends.map((trend) => {
          const Icon = trend.icon
          return (
            <Card key={trend.eventType} className="border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-slate-100 rounded-lg">
                      <Icon className="h-5 w-5 text-slate-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900">{trend.eventType}</h3>
                      <p className="text-sm text-slate-500">Weekly trend analysis</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge
                      variant={
                        trend.riskLevel === "critical" ? "destructive" :
                        trend.riskLevel === "high" ? "default" : "secondary"
                      }
                      className={`text-xs px-2 py-1 font-medium ${
                        trend.riskLevel === "critical" ? "bg-red-100 text-red-700 border-red-200" :
                        trend.riskLevel === "high" ? "bg-orange-100 text-orange-700 border-orange-200" : "bg-blue-100 text-blue-700 border-blue-200"
                      }`}
                    >
                      {trend.riskLevel}
                    </Badge>
                    {trend.isOutlier && (
                      <Badge variant="outline" className="text-xs border-orange-300 text-orange-700 bg-orange-50 px-2 py-1 font-medium">
                        Outlier
                      </Badge>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-4">
                  {/* Current vs Previous Week */}
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div>
                      <p className="text-sm text-slate-600">Current Week</p>
                      <p className="text-lg font-semibold text-slate-900">{trend.currentWeek} events</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-slate-600">Previous Week</p>
                      <p className="text-lg font-semibold text-slate-900">{trend.previousWeek} events</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-slate-600">Change</p>
                      <div className="flex items-center space-x-1">
                        {trend.trend === "up" ? (
                          <TrendingUp className="h-4 w-4 text-red-600" />
                        ) : (
                          <TrendingDown className="h-4 w-4 text-green-600" />
                        )}
                        <span className={`text-sm font-medium ${
                          trend.trend === "up" ? "text-red-600" : "text-green-600"
                        }`}>
                          {trend.change}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Monthly Trend Chart */}
                  <div>
                    <h4 className="text-sm font-medium text-slate-700 mb-2">6-Month Trend</h4>
                    <div className="h-32">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={trend.monthlyData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                          <XAxis dataKey="month" stroke="#64748b" fontSize={10} />
                          <YAxis stroke="#64748b" fontSize={10} />
                          <Tooltip 
                            contentStyle={{ 
                              backgroundColor: 'white', 
                              border: '1px solid #e2e8f0',
                              borderRadius: '8px'
                            }}
                          />
                          <Line 
                            type="monotone" 
                            dataKey="events" 
                            stroke={trend.trend === "up" ? "#dc2626" : "#16a34a"} 
                            strokeWidth={2}
                            dot={{ fill: trend.trend === "up" ? "#dc2626" : "#16a34a" }}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Regional Breakdown */}
                  <div>
                    <h4 className="text-sm font-medium text-slate-700 mb-2">Regional Distribution</h4>
                    <div className="h-32">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={trend.regionBreakdown}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            label={({ region, percentage }) => `${region} ${percentage}%`}
                            outerRadius={40}
                            fill="#8884d8"
                            dataKey="events"
                          >
                            {trend.regionBreakdown.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Action Button */}
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full border-slate-300 text-slate-700 hover:bg-slate-50 hover:border-slate-400"
                  >
                    View Detailed Analysis <ChevronRight className="h-4 w-4 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {filteredTrends.length === 0 && (
        <Card className="border border-slate-200 shadow-sm">
          <CardContent className="p-8 text-center">
            <BarChart3 className="h-12 w-12 text-slate-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-slate-900 mb-2">No trends found</h3>
            <p className="text-slate-600">Try adjusting your filters to see more results.</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
} 