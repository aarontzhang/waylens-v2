"use client"

import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BarChart3, TrendingUp, TrendingDown, AlertTriangle, Phone, Car, Shield, ChevronRight, Filter, Calendar, Target, Users } from "lucide-react"
import { useState } from "react"

// Event types and their icons for the table columns
const eventTypes = [
  { key: "hardBraking", label: "Hard Braking", icon: Car, color: "text-orange-600" },
  { key: "stopSignViolation", label: "Stop Sign Violation", icon: AlertTriangle, color: "text-red-600" },
  { key: "seatbeltViolation", label: "Seatbelt Violation", icon: Shield, color: "text-amber-600" },
  { key: "cellPhoneViolation", label: "Cell Phone Violation", icon: Phone, color: "text-red-600" },
  { key: "speeding", label: "Speeding", icon: Car, color: "text-yellow-600" },
  { key: "laneDeparture", label: "Lane Departure", icon: Car, color: "text-blue-600" },
  { key: "closeFollowing", label: "Close Following", icon: Car, color: "text-purple-600" },
  { key: "distractedDriving", label: "Distracted Driving", icon: AlertTriangle, color: "text-red-600" },
]

// Mock data for all groups with detailed event trends
const allGroups = [
  { 
    name: "Group 1", 
    overallScore: 89, 
    trend: "up", 
    improvement: "+3", 
    isOutlier: false,
    driverCount: 12,
    // Event trends (percentage change from previous period)
    hardBraking: -8,
    stopSignViolation: -2,
    seatbeltViolation: +5,
    cellPhoneViolation: -12,
    speeding: -6,
    laneDeparture: -3,
    closeFollowing: -9,
    distractedDriving: -7,
    // Most improved and concerning areas
    mostImproved: "Hard Braking",
    mostConcerning: "Seatbelt Violation",
    totalEvents: 45,
    criticalEvents: 2,
    lastUpdate: "2 hours ago"
  },
  { 
    name: "Group 2", 
    overallScore: 91, 
    trend: "up", 
    improvement: "+5", 
    isOutlier: true,
    driverCount: 15,
    hardBraking: -15,
    stopSignViolation: -8,
    seatbeltViolation: -3,
    cellPhoneViolation: -18,
    speeding: -12,
    laneDeparture: -7,
    closeFollowing: -14,
    distractedDriving: -11,
    mostImproved: "Cell Phone Violation",
    mostConcerning: "Lane Departure",
    totalEvents: 38,
    criticalEvents: 1,
    lastUpdate: "1 hour ago"
  },
  { 
    name: "Group 3", 
    overallScore: 85, 
    trend: "down", 
    regression: "-2", 
    isOutlier: false,
    driverCount: 10,
    hardBraking: +12,
    stopSignViolation: +3,
    seatbeltViolation: +8,
    cellPhoneViolation: +15,
    speeding: +6,
    laneDeparture: +9,
    closeFollowing: +4,
    distractedDriving: +11,
    mostImproved: "Close Following",
    mostConcerning: "Cell Phone Violation",
    totalEvents: 67,
    criticalEvents: 4,
    lastUpdate: "3 hours ago"
  },
  { 
    name: "Group 4", 
    overallScore: 88, 
    trend: "up", 
    improvement: "+1", 
    isOutlier: false,
    driverCount: 13,
    hardBraking: -4,
    stopSignViolation: -1,
    seatbeltViolation: +2,
    cellPhoneViolation: -6,
    speeding: -3,
    laneDeparture: -5,
    closeFollowing: -2,
    distractedDriving: -8,
    mostImproved: "Distracted Driving",
    mostConcerning: "Seatbelt Violation",
    totalEvents: 52,
    criticalEvents: 2,
    lastUpdate: "4 hours ago"
  },
  { 
    name: "Group 5", 
    overallScore: 86, 
    trend: "stable", 
    improvement: "0", 
    isOutlier: false,
    driverCount: 11,
    hardBraking: +3,
    stopSignViolation: -2,
    seatbeltViolation: +1,
    cellPhoneViolation: +4,
    speeding: -1,
    laneDeparture: +2,
    closeFollowing: +5,
    distractedDriving: +3,
    mostImproved: "Stop Sign Violation",
    mostConcerning: "Close Following",
    totalEvents: 58,
    criticalEvents: 3,
    lastUpdate: "5 hours ago"
  },
  { 
    name: "Fleet Average", 
    overallScore: 87, 
    trend: "up", 
    improvement: "+1", 
    isOutlier: false,
    driverCount: 61,
    hardBraking: -2,
    stopSignViolation: -2,
    seatbeltViolation: +3,
    cellPhoneViolation: -5,
    speeding: -3,
    laneDeparture: -1,
    closeFollowing: -3,
    distractedDriving: -4,
    mostImproved: "Cell Phone Violation",
    mostConcerning: "Seatbelt Violation",
    totalEvents: 260,
    criticalEvents: 12,
    lastUpdate: "1 hour ago"
  },
]

export default function SafetyTrendsPage() {
  const router = useRouter()
  const [filter, setFilter] = useState("worst") // worst, best, outliers, all
  const [selectedTimePeriod, setSelectedTimePeriod] = useState("7d") // 24h, 7d, 30d, 90d, 1y
  const [searchQuery, setSearchQuery] = useState("") // Search query for groups

  const getFilteredGroups = () => {
    let filtered = allGroups
    
    // Apply search filter first
    if (searchQuery.trim()) {
      filtered = filtered.filter(group => 
        group.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }
    
    // Apply sorting
    if (filter === "best") {
      filtered = filtered.sort((a, b) => b.overallScore - a.overallScore)
    } else if (filter === "worst") {
      filtered = filtered.sort((a, b) => a.overallScore - b.overallScore)
    } else if (filter === "outliers") {
      filtered = filtered.filter(group => group.isOutlier)
    }
    
    return filtered
  }

  const filteredGroups = getFilteredGroups()

  // Function to get score color based on value
  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-green-600"
    if (score >= 80) return "text-blue-600"
    if (score >= 70) return "text-yellow-600"
    return "text-red-600"
  }

  // Function to get score background color based on value
  const getScoreBgColor = (score: number) => {
    if (score >= 90) return "bg-green-50 text-green-700 border-green-200"
    if (score >= 80) return "bg-blue-50 text-blue-700 border-blue-200"
    if (score >= 70) return "bg-yellow-50 text-yellow-700 border-yellow-200"
    return "bg-red-50 text-red-700 border-red-200"
  }

  // Function to get trend color and icon
  const getTrendDisplay = (trend: string, value: number) => {
    if (trend === "up") {
      return {
        color: "text-green-600",
        bgColor: "bg-green-100",
        icon: TrendingUp,
        prefix: value > 0 ? "+" : ""
      }
    } else if (trend === "down") {
      return {
        color: "text-red-600",
        bgColor: "bg-red-100",
        icon: TrendingDown,
        prefix: value > 0 ? "+" : ""
      }
    } else {
      return {
        color: "text-slate-600",
        bgColor: "bg-slate-100",
        icon: BarChart3,
        prefix: ""
      }
    }
  }

  return (
    <div className="p-6 bg-slate-50 min-h-screen">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900 mb-2">Safety Trends</h1>
            <p className="text-slate-600">Group-based safety performance trends and analysis</p>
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

      

      {/* Filters */}
      <Card className="mb-6 border border-slate-200 shadow-sm">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-4 sm:space-y-0 sm:space-x-4">
            {/* Filter Section Header */}
            <div className="flex items-center space-x-2">
              <div className="p-2 bg-slate-100 rounded-lg">
                <Filter className="h-4 w-4 text-slate-600" />
              </div>
              <span className="text-sm font-medium text-slate-700">Filter Groups</span>
            </div>
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-6">
              {/* Sort Filter */}
              <div className="flex items-center space-x-3">
                <label className="text-sm font-medium text-slate-700 whitespace-nowrap">Sort by score:</label>
                <button
                  onClick={() => setFilter(filter === "worst" ? "best" : "worst")}
                  className="p-2 hover:bg-slate-100 rounded-md transition-colors duration-200"
                >
                  {filter === "worst" ? (
                    <TrendingDown className="h-5 w-5 text-red-600" />
                  ) : (
                    <TrendingUp className="h-5 w-5 text-green-600" />
                  )}
                </button>
              </div>

              {/* Search Filter */}
              <div className="flex items-center space-x-3">
                <label className="text-sm font-medium text-slate-700 whitespace-nowrap">Search:</label>
                <div className="relative w-48">
                  <input
                    type="text"
                    placeholder="Search groups..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-3 pr-10 py-2 h-9 border border-slate-300 rounded-md text-sm bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <svg className="h-4 w-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Time Period Filter */}
              <div className="flex items-center space-x-3">
                <label className="text-sm font-medium text-slate-700 whitespace-nowrap">Time Period:</label>
                <Select value={selectedTimePeriod} onValueChange={setSelectedTimePeriod}>
                  <SelectTrigger className="w-32 h-9 bg-white text-slate-900 border-slate-300 hover:bg-slate-50">
                    <SelectValue placeholder="Select time period" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="24h">Last 24h</SelectItem>
                    <SelectItem value="7d">Last 7 days</SelectItem>
                    <SelectItem value="30d">Last 30 days</SelectItem>
                    <SelectItem value="90d">Last 90 days</SelectItem>
                    <SelectItem value="1y">Last year</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Outlier Filter */}
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setFilter(filter === "outliers" ? "all" : "outliers")}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors duration-200 ${
                    filter === "outliers" 
                      ? "bg-orange-100 text-orange-700 border border-orange-300" 
                      : "bg-slate-100 text-slate-700 border border-slate-300 hover:bg-slate-200"
                  }`}
                >
                  {filter === "outliers" ? "Hide Outliers" : "Show Outliers"}
                </button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Group Safety Trends - Single Card with Fixed Headers */}
      <Card className="border border-slate-200 shadow-sm">
        <CardContent className="p-0">
          {/* Fixed Headers */}
          <div className="sticky top-0 bg-white border-b border-slate-200 z-10">
            <div className="flex items-center p-4 bg-slate-50">
              {/* Group Info Header */}
              <div className="flex items-center space-x-6 w-80">
                <div className="w-16 text-center">
                  <span className="text-sm font-medium text-slate-700">Rank</span>
                </div>
                <div className="flex-1">
                  <span className="text-sm font-medium text-slate-700">Group</span>
                </div>
              </div>

              {/* Overall Score Header */}
              <div className="w-24 text-center">
                <span className="text-sm font-medium text-slate-700">Overall</span>
              </div>

              {/* Event Type Headers */}
              <div className="flex items-center space-x-4 flex-1">
                {eventTypes.map((event) => (
                  <div key={event.key} className="flex flex-col items-center space-y-2 w-24">
                    <div className="p-2 rounded-lg bg-slate-100">
                      <event.icon className={`h-4 w-4 ${event.color}`} />
                    </div>
                    <span className="text-xs text-slate-600 text-center leading-tight">
                      {event.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Action Header */}
              <div className="w-24 text-center">
                <span className="text-sm font-medium text-slate-700">Action</span>
              </div>
            </div>
          </div>

          {/* Group Rows */}
          <div className="max-h-96 overflow-y-auto">
            {filteredGroups.map((group, index) => (
              <div 
                key={group.name} 
                className={`flex items-center p-4 border-b border-slate-100 hover:bg-slate-50 transition-colors duration-200 ${
                  index % 2 === 0 ? 'bg-white' : 'bg-slate-50'
                }`}
              >
                {/* Group Info */}
                <div className="flex items-center space-x-6 w-80">
                  <div className="w-16 text-center">
                    <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center mx-auto">
                      <span className="text-sm font-bold text-slate-700">#{index + 1}</span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <h3 className="font-medium text-slate-900">{group.name}</h3>
                      {group.isOutlier && (
                        <Badge variant="outline" className="text-xs border-orange-300 text-orange-700 bg-orange-50 px-1 py-0.5">
                          Outlier
                        </Badge>
                      )}
                    </div>
                    <span className="text-xs text-slate-500">{group.driverCount} drivers • {group.totalEvents} events</span>
                  </div>
                </div>

                {/* Overall Score */}
                <div className="w-24 text-center">
                  <Badge 
                    variant="outline"
                    className={`text-lg px-3 py-1 font-bold border-2 ${getScoreBgColor(group.overallScore)}`}
                  >
                    {group.overallScore}
                  </Badge>
                </div>

                {/* Event Trends */}
                <div className="flex items-center space-x-4 flex-1">
                  {eventTypes.map((event) => {
                    const trendValue = group[event.key as keyof typeof group] as number
                    const trendDisplay = getTrendDisplay(trendValue > 0 ? "up" : "down", trendValue)
                    const Icon = trendDisplay.icon
                    
                    return (
                      <div key={event.key} className="w-24 text-center">
                        <div className="flex items-center justify-center space-x-1">
                          <div className={`p-1 rounded-md ${trendDisplay.bgColor}`}>
                            <Icon className={`h-3 w-3 ${trendDisplay.color}`} />
                          </div>
                          <span className={`text-sm font-medium ${trendDisplay.color}`}>
                            {trendDisplay.prefix}{trendValue}%
                          </span>
                        </div>
                      </div>
                    )
                  })}
                </div>

                {/* Action Button */}
                <div className="w-24 text-center">
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="text-slate-600 hover:text-slate-900 hover:bg-slate-100 border-slate-300"
                    onClick={() => router.push(`/driver-scoreboard?group=${group.name.toLowerCase().replace(' ', '-')}`)}
                  >
                    View Drivers <ChevronRight className="h-3 w-3 ml-1" />
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {filteredGroups.length === 0 && (
            <div className="p-8 text-center">
              <Users className="h-12 w-12 text-slate-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-slate-900 mb-2">No groups found</h3>
              <p className="text-slate-600">Try adjusting your filters to see more results.</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Legend */}
      <Card className="mt-6 border border-slate-200 shadow-sm">
        <CardContent className="p-4">
          <div className="flex flex-wrap items-center space-x-6 text-sm">
            <div className="flex items-center space-x-2">
              <span className="font-medium text-slate-700">Trend Legend:</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-slate-600">Improving (Negative %)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <span className="text-slate-600">Worsening (Positive %)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-slate-300 rounded-full"></div>
              <span className="text-slate-600">Stable (0%)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-orange-300 rounded-full"></div>
              <span className="text-slate-600">Outlier Groups</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
} 