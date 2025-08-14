"use client"

import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

import { Users, Award, AlertCircle, TrendingUp, TrendingDown, ChevronRight, Calendar, Filter, BarChart3, Target, Car, Phone, Shield, AlertTriangle } from "lucide-react"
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

// Mock data for all drivers with detailed event scores
const allDrivers = [
  { 
    name: "Sarah Johnson", 
    score: 98, 
    trend: "up", 
    improvement: "+5", 
    isOutlier: true,
    group: "Group 1",
    // Event scores (contributing factors to overall score)
    hardBraking: 95,
    stopSignViolation: 100,
    seatbeltViolation: 100,
    cellPhoneViolation: 100,
    speeding: 98,
    laneDeparture: 100,
    closeFollowing: 95,
    distractedDriving: 100,

    totalEvents: 3,
    criticalEvents: 0,
    lastEvent: "2 weeks ago"
  },
  { 
    name: "Mike Chen", 
    score: 95, 
    trend: "up", 
    improvement: "+3", 
    isOutlier: false,
    group: "Group 2",
    hardBraking: 88,
    stopSignViolation: 100,
    seatbeltViolation: 100,
    cellPhoneViolation: 100,
    speeding: 95,
    laneDeparture: 100,
    closeFollowing: 92,
    distractedDriving: 100,
    totalEvents: 5,
    criticalEvents: 1,
    lastEvent: "1 week ago"
  },
  { 
    name: "David Wilson", 
    score: 92, 
    trend: "stable", 
    improvement: "0", 
    isOutlier: false,
    group: "Group 3",
    hardBraking: 90,
    stopSignViolation: 100,
    seatbeltViolation: 100,
    cellPhoneViolation: 95,
    speeding: 88,
    laneDeparture: 100,
    closeFollowing: 90,
    distractedDriving: 100,
    totalEvents: 7,
    criticalEvents: 0,
    lastEvent: "3 weeks ago"
  },
  { 
    name: "Emily Davis", 
    score: 90, 
    trend: "up", 
    improvement: "+2", 
    isOutlier: false,
    group: "Group 4",
    hardBraking: 85,
    stopSignViolation: 100,
    seatbeltViolation: 100,
    cellPhoneViolation: 100,
    speeding: 92,
    laneDeparture: 95,
    closeFollowing: 88,
    distractedDriving: 100,
    totalEvents: 4,
    criticalEvents: 0,
    lastEvent: "1 month ago"
  },
  { 
    name: "James Miller", 
    score: 88, 
    trend: "down", 
    improvement: "-1", 
    isOutlier: false,
    group: "Group 5",
    hardBraking: 82,
    stopSignViolation: 100,
    seatbeltViolation: 100,
    cellPhoneViolation: 100,
    speeding: 85,
    laneDeparture: 90,
    closeFollowing: 85,
    distractedDriving: 100,
    totalEvents: 8,
    criticalEvents: 1,
    lastEvent: "2 weeks ago"
  },
  { 
    name: "Jennifer Lee", 
    score: 87, 
    trend: "up", 
    improvement: "+4", 
    isOutlier: false,
    group: "Group 1",
    hardBraking: 88,
    stopSignViolation: 100,
    seatbeltViolation: 100,
    cellPhoneViolation: 95,
    speeding: 80,
    laneDeparture: 95,
    closeFollowing: 90,
    distractedDriving: 100,
    totalEvents: 6,
    criticalEvents: 0,
    lastEvent: "1 week ago"
  },
  { 
    name: "Robert Smith", 
    score: 85, 
    trend: "stable", 
    improvement: "0", 
    isOutlier: false,
    group: "Group 2",
    hardBraking: 85,
    stopSignViolation: 100,
    seatbeltViolation: 100,
    cellPhoneViolation: 90,
    speeding: 82,
    laneDeparture: 88,
    closeFollowing: 80,
    distractedDriving: 100,
    totalEvents: 9,
    criticalEvents: 2,
    lastEvent: "3 days ago"
  },
  { 
    name: "Amanda White", 
    score: 84, 
    trend: "up", 
    improvement: "+1", 
    isOutlier: false,
    group: "Group 3",
    hardBraking: 80,
    stopSignViolation: 100,
    seatbeltViolation: 100,
    cellPhoneViolation: 100,
    speeding: 85,
    laneDeparture: 85,
    closeFollowing: 82,
    distractedDriving: 100,
    totalEvents: 5,
    criticalEvents: 0,
    lastEvent: "2 weeks ago"
  },
  { 
    name: "Thomas Brown", 
    score: 83, 
    trend: "down", 
    improvement: "-2", 
    isOutlier: false,
    group: "Group 4",
    hardBraking: 78,
    stopSignViolation: 100,
    seatbeltViolation: 100,
    cellPhoneViolation: 95,
    speeding: 80,
    laneDeparture: 85,
    closeFollowing: 80,
    distractedDriving: 100,
    totalEvents: 10,
    criticalEvents: 1,
    lastEvent: "1 week ago"
  },
  { 
    name: "Jessica Garcia", 
    score: 82, 
    trend: "up", 
    improvement: "+3", 
    isOutlier: false,
    group: "Group 5",
    hardBraking: 82,
    stopSignViolation: 100,
    seatbeltViolation: 100,
    cellPhoneViolation: 90,
    speeding: 75,
    laneDeparture: 88,
    closeFollowing: 85,
    distractedDriving: 100,
    totalEvents: 7,
    criticalEvents: 0,
    lastEvent: "3 weeks ago"
  },
  { 
    name: "John Doe", 
    score: 45, 
    trend: "down", 
    regression: "-8", 
    isOutlier: true,
    group: "Group 1",
    hardBraking: 30,
    stopSignViolation: 60,
    seatbeltViolation: 80,
    cellPhoneViolation: 20,
    speeding: 40,
    laneDeparture: 35,
    closeFollowing: 25,
    distractedDriving: 15,
    totalEvents: 15,
    criticalEvents: 3,
    lastEvent: "2 hours ago"
  },
  { 
    name: "Lisa Brown", 
    score: 52, 
    trend: "down", 
    regression: "-5", 
    isOutlier: true,
    group: "Group 2",
    hardBraking: 45,
    stopSignViolation: 70,
    seatbeltViolation: 85,
    cellPhoneViolation: 35,
    speeding: 50,
    laneDeparture: 40,
    closeFollowing: 35,
    distractedDriving: 25,
    totalEvents: 12,
    criticalEvents: 2,
    lastEvent: "1 day ago"
  },
]

export default function DriverScoreboardPage() {
  const router = useRouter()
  const [filter, setFilter] = useState("worst") // worst, best, outliers, all
  const [selectedGroup, setSelectedGroup] = useState("all")
  const [selectedTimePeriod, setSelectedTimePeriod] = useState("7d") // 24h, 7d, 30d, 90d, 1y
  const [searchQuery, setSearchQuery] = useState("") // Search query for drivers

  const getFilteredDrivers = () => {
    let filtered = allDrivers
    
    // Apply search filter first
    if (searchQuery.trim()) {
      filtered = filtered.filter(driver => 
        driver.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }
    
    // Apply group filter
    if (selectedGroup !== "all") {
      filtered = filtered.filter(driver => driver.group === selectedGroup)
    }
    
    // Apply sorting
    if (filter === "best") {
      filtered = filtered.sort((a, b) => b.score - a.score)
    } else {
      // Default to worst first
      filtered = filtered.sort((a, b) => a.score - b.score)
    }
    
    return filtered
  }

  const filteredDrivers = getFilteredDrivers()
  const topPerformers = allDrivers.filter(d => d.score >= 85).length
  const needsCoaching = allDrivers.filter(d => d.score < 70).length
  const criticalDrivers = allDrivers.filter(d => d.criticalEvents > 0).length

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
    if (score >= 70) return "bg-yellow-50 text-yellow-700 border-yellow-200"
    return "bg-red-50 text-red-700 border-red-200"
  }

  return (
    <div className="p-6 bg-slate-50 min-h-screen">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900 mb-2">Driver Scoreboard</h1>
            <p className="text-slate-600">Comprehensive driver performance rankings with contributing factors</p>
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



      {/* Filters */}
      <Card className="mb-6 border border-slate-200 shadow-sm">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-4 sm:space-y-0 sm:space-x-4">
            {/* Filter Section Header */}
            <div className="flex items-center space-x-2">
              <div className="p-2 bg-slate-100 rounded-lg">
                <Filter className="h-4 w-4 text-slate-600" />
              </div>
              <span className="text-sm font-medium text-slate-700">Filter Drivers</span>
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
                    placeholder="Search drivers..."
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
                {searchQuery && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => router.push(`/driver/${searchQuery.toLowerCase().replace(' ', '-')}`)}
                    className="h-9 px-3 bg-blue-50 text-blue-700 border-blue-300 hover:bg-blue-100 hover:border-blue-400"
                  >
                    View Profile
                  </Button>
                )}
              </div>

              {/* Time Period Filter - Same as dashboard for consistency */}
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

              {/* Group Filter */}
              <div className="flex items-center space-x-3">
                <label className="text-sm font-medium text-slate-700 whitespace-nowrap">Group:</label>
                <Select value={selectedGroup} onValueChange={setSelectedGroup}>
                  <SelectTrigger className="w-40 h-9 bg-white text-slate-900 border-slate-300 hover:bg-slate-50">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Groups</SelectItem>
                    <SelectItem value="Group 1">Group 1</SelectItem>
                    <SelectItem value="Group 2">Group 2</SelectItem>
                    <SelectItem value="Group 3">Group 3</SelectItem>
                    <SelectItem value="Group 4">Group 4</SelectItem>
                    <SelectItem value="Group 5">Group 5</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>



      {/* Driver Scoreboard - Single Card with Fixed Headers */}
      <Card className="border border-slate-200 shadow-sm">
        <CardContent className="p-0">
          {/* Fixed Headers */}
          <div className="sticky top-0 bg-white border-b border-slate-200 z-10">
            <div className="flex items-center p-4 bg-slate-50">
              {/* Driver Info Header */}
              <div className="flex items-center space-x-6 w-80">
                <div className="w-16 text-center">
                  <span className="text-sm font-medium text-slate-700">Rank</span>
                </div>
                <div className="flex-1">
                  <span className="text-sm font-medium text-slate-700">Driver</span>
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

          {/* Driver Rows */}
          <div className="max-h-96 overflow-y-auto">
            {filteredDrivers.map((driver, index) => (
              <div 
                key={driver.name} 
                className={`flex items-center p-4 border-b border-slate-100 hover:bg-slate-50 transition-colors duration-200 ${
                  index % 2 === 0 ? 'bg-white' : 'bg-slate-50'
                }`}
              >
                {/* Driver Info */}
                <div className="flex items-center space-x-6 w-80">
                  <div className="w-16 text-center">
                    <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center mx-auto">
                      <span className="text-sm font-bold text-slate-700">#{index + 1}</span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <h3 className="font-medium text-slate-900">{driver.name}</h3>
                      {driver.isOutlier && (
                        <Badge variant="outline" className="text-xs border-orange-300 text-orange-700 bg-orange-50 px-1 py-0.5">
                          Outlier
                        </Badge>
                      )}
                    </div>
                    <span className="text-xs text-slate-500">{driver.group}</span>
                  </div>
                </div>

                {/* Overall Score */}
                <div className="w-24 text-center">
                  <Badge 
                    variant="outline"
                    className={`text-lg px-3 py-1 font-bold border-2 ${getScoreBgColor(driver.score)}`}
                  >
                    {driver.score}
                  </Badge>
                </div>

                {/* Event Scores */}
                <div className="flex items-center space-x-4 flex-1">
                  {eventTypes.map((event) => {
                    const score = driver[event.key as keyof typeof driver] as number
                    
                    return (
                      <div key={event.key} className="w-24 text-center">
                        <Badge 
                          variant="outline"
                          className={`text-sm px-2 py-1 font-medium border ${
                            score >= 90 ? "bg-green-50 text-green-700 border-green-300" :
                            score >= 70 ? "bg-yellow-50 text-yellow-700 border-yellow-300" :
                            "bg-red-50 text-red-700 border-red-300"
                          }`}
                        >
                          {score}
                        </Badge>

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
                    onClick={() => router.push(`/driver/${driver.name.toLowerCase().replace(' ', '-')}`)}
                  >
                    View <ChevronRight className="h-3 w-3 ml-1" />
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {filteredDrivers.length === 0 && (
            <div className="p-8 text-center">
              <Users className="h-12 w-12 text-slate-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-slate-900 mb-2">No drivers found</h3>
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
              <span className="font-medium text-slate-700">Score Legend:</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-slate-600">90-100 (Excellent)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <span className="text-slate-600">70-89 (Fair)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <span className="text-slate-600">Below 70 (Needs Improvement)</span>
            </div>

          </div>
        </CardContent>
      </Card>
    </div>
  )
} 