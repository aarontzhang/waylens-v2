"use client"

import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertTriangle, Video, ChevronRight, Eye, EyeOff, Filter, Clock, User } from "lucide-react"
import { useState } from "react"

// Type definitions for notifications
interface CollisionEvent {
  id: number
  driver: string
  type: string
  time: string
  severity: "high" | "medium" | "low"
  unread: boolean
  videoUrl: string
  location: string
  description: string
  eventType: string
  group: string
}

interface SystemNotification {
  id: number
  type: string
  title: string
  time: string
  severity: "high" | "medium" | "low"
  unread: boolean
  description: string
  eventType: string
  group: string
}

// Mock data for collision events with read/unread state - same as dashboard but with more details
const collisionEvents: CollisionEvent[] = [
  { id: 3, driver: "Mike Chen", type: "Collision", time: "1 day ago", severity: "high", unread: true, videoUrl: "/1006169454293442560_2B2CJL3A_32.mp4", location: "I-95, Exit 23", description: "Rear-end collision with minor damage", eventType: "Collision", group: "Group 1" },
  { id: 1, driver: "John Doe", type: "Near Miss", time: "2 hours ago", severity: "high", unread: true, videoUrl: "/1001559000946475008_8B300192_32768.mp4", location: "Main St & 5th Ave", description: "Close call with pedestrian crossing", eventType: "Near Miss", group: "Group 2" },
  { id: 2, driver: "Lisa Brown", type: "Hard Braking", time: "4 hours ago", severity: "medium", unread: true, videoUrl: "/1003272161328267264_8B500397_32768.mp4", location: "Highway 101, Mile 45", description: "Sudden braking to avoid collision", eventType: "Hard Braking", group: "Group 1" },
  { id: 4, driver: "Sarah Johnson", type: "Lane Departure", time: "2 days ago", severity: "medium", unread: false, videoUrl: "/1006178978911903744_2B306JT1_32.mp4", location: "Route 66, Near Bridge", description: "Unintended lane departure", eventType: "Lane Departure", group: "Group 3" },
  { id: 5, driver: "David Wilson", type: "Speeding", time: "3 days ago", severity: "low", unread: false, videoUrl: "/1008479659983257600_2B3051Y6_32.mp4", location: "Speedway Blvd", description: "Exceeded speed limit by 15 mph", eventType: "Speeding", group: "Group 2" },
]

// Additional system notifications
const systemNotifications: SystemNotification[] = [
  { id: 6, type: "System Alert", title: "Fleet Maintenance Due", time: "1 hour ago", severity: "medium", unread: true, description: "3 vehicles require scheduled maintenance", eventType: "System Alert", group: "Fleet" },
  { id: 7, type: "Driver Alert", title: "License Expiration", time: "3 hours ago", severity: "high", unread: true, description: "Driver John Doe's license expires in 30 days", eventType: "Driver Alert", group: "Group 2" },
  { id: 8, type: "Safety Alert", title: "Weather Warning", time: "5 hours ago", severity: "medium", unread: false, description: "Heavy rain expected in operational area", eventType: "Weather Alert", group: "All Groups" },
]

export default function NotificationsPage() {
  const router = useRouter()
  const [events, setEvents] = useState<CollisionEvent[]>(collisionEvents)
  const [systemAlerts, setSystemAlerts] = useState<SystemNotification[]>(systemNotifications)
  const [filter, setFilter] = useState("all") // all, unread, high, medium, low
  const [searchQuery, setSearchQuery] = useState("") // Search query for driver names

  const handleReviewClick = (eventId: number) => {
    router.push(`/clip-review/${eventId}`)
  }

  const handleMarkAsRead = (eventId: number, type: "collision" | "system") => {
    if (type === "collision") {
      setEvents(events.map(event => 
        event.id === eventId ? { ...event, unread: false } : event
      ))
    } else {
      setSystemAlerts(systemAlerts.map(alert => 
        alert.id === eventId ? { ...alert, unread: false } : alert
      ))
    }
  }

  const getFilteredEvents = () => {
    let filtered = [...events, ...systemAlerts]
    
    // Apply search filter first
    if (searchQuery.trim()) {
      filtered = filtered.filter(item => {
        const driverName = 'driver' in item ? item.driver : item.title
        return driverName.toLowerCase().includes(searchQuery.toLowerCase())
      })
    }
    
    // Apply priority filter
    if (filter === "unread") {
      filtered = filtered.filter(item => item.unread)
    } else if (filter === "high") {
      filtered = filtered.filter(item => item.severity === "high")
    } else if (filter === "medium") {
      filtered = filtered.filter(item => item.severity === "medium")
    } else if (filter === "low") {
      filtered = filtered.filter(item => item.severity === "low")
    }
    
    // Sort by priority: high first, then medium, then low
    filtered.sort((a, b) => {
      const priorityOrder: Record<string, number> = { high: 3, medium: 2, low: 1 }
      return priorityOrder[b.severity] - priorityOrder[a.severity]
    })
    
    return filtered
  }

  const unreadCount = events.filter((event: CollisionEvent) => event.unread).length + systemAlerts.filter((alert: SystemNotification) => alert.unread).length
  const highCount = events.filter((event: CollisionEvent) => event.severity === "high").length
  const mediumCount = events.filter((event: CollisionEvent) => event.severity === "medium").length
  const lowCount = events.filter((event: CollisionEvent) => event.severity === "low").length

  // Check if there are any high priority notifications (high severity)
  const hasHighPriorityNotifications = events.some((event: CollisionEvent) => 
    event.severity === "high"
  ) || systemAlerts.some((alert: SystemNotification) => 
    alert.severity === "high"
  )

  return (
    <div className="p-6 bg-slate-50 min-h-screen">
      {/* Header Section */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900 mb-2">Notifications</h1>
            <p className="text-slate-600">Review all safety alerts and system notifications</p>
          </div>
          <Button 
            variant="outline" 
            onClick={() => router.push('/')}
            className="flex items-center space-x-2"
          >
            <AlertTriangle className="h-4 w-4" />
            <span>Back to Dashboard</span>
          </Button>
        </div>
      </div>

      {/* Filter Controls */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
          {/* Search Bar */}
          <div className="flex items-center space-x-2 w-full sm:w-auto">
            <div className="relative w-full sm:w-64">
              <input
                type="text"
                placeholder="Search drivers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-3 pr-10 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <svg className="h-4 w-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Priority Filters */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-slate-600" />
              <span className="text-sm font-medium text-slate-700">Filter:</span>
            </div>
            <div className="flex space-x-2">
              {[
                { key: "all", label: "All" },
                { key: "unread", label: "Unread" },
                { key: "high", label: "High Priority" },
                { key: "medium", label: "Medium Priority" },
                { key: "low", label: "Low Priority" }
              ].map((filterOption) => (
                <Button
                  key={filterOption.key}
                  variant={filter === filterOption.key ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilter(filterOption.key)}
                  className="text-xs"
                >
                  {filterOption.label}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Notifications List - Collision Center Style */}
      <Card className="border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
        <CardHeader className="pb-6">
          <CardTitle className="flex items-center justify-between text-lg">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-slate-100 rounded-lg">
            <AlertTriangle className="h-5 w-5 text-slate-600" />
              </div>
            <span>All Notifications</span>
              {unreadCount > 0 && (
                <Badge variant="destructive" className="animate-pulse text-xs px-2 py-1 font-medium bg-red-600 text-white border-red-600">
                  {unreadCount}
                </Badge>
              )}
            </div>
            <Button variant="ghost" size="sm" onClick={() => router.push('/')} className="text-slate-600 hover:text-slate-900 hover:bg-slate-100 px-3 py-2">
              Back to Dashboard <ChevronRight className="h-4 w-4 ml-2" />
            </Button>
          </CardTitle>
          <p className="text-slate-500 text-sm">Review events by priority level and manage safety incidents</p>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="space-y-3">
            {getFilteredEvents().map((item) => (
              <div 
                key={`${item.type}-${item.id}`} 
                className={`flex items-center justify-between p-4 border rounded-lg cursor-pointer hover:bg-slate-50 transition-all duration-200 ${
                  item.severity === "high" 
                    ? 'border-red-300 bg-red-50/30' 
                    : item.unread 
                      ? 'border-slate-200 bg-slate-50/30' 
                      : 'border-slate-200 bg-white'
                }`}
                onClick={() => {
                  if ('videoUrl' in item) {
                    handleReviewClick(item.id)
                  }
                }}
              >
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-1.5 bg-slate-100 rounded-md">
                      {'videoUrl' in item ? (
                        <Video className="h-4 w-4 text-slate-600" />
                      ) : (
                        <AlertTriangle className="h-4 w-4 text-slate-600" />
                      )}
                    </div>
                    <Badge
                      variant="outline"
                      className={`text-xs px-2 py-1 font-medium border-2 ${
                        item.severity === "high"
                          ? "bg-red-50 text-red-700 border-red-300"
                          : item.severity === "medium"
                            ? "bg-yellow-50 text-yellow-700 border-yellow-300"
                            : "bg-green-50 text-green-700 border-green-300"
                      }`}
                    >
                      {item.severity === "high" ? "High" : item.severity === "medium" ? "Medium" : "Low"}
                    </Badge>
                  </div>
                  <div>
                      <span className="font-medium text-slate-900 text-sm">
                        {'driver' in item ? item.driver : item.title}
                      </span>
                    <span className="text-slate-500 text-xs ml-3">{item.time}</span>
                    {'location' in item && (
                      <div className="text-slate-500 text-xs mt-1">
                        📍 {item.location}
                      </div>
                    )}
                    <div className="flex items-center space-x-2 mt-1">
                      <Badge variant="outline" className="text-xs px-2 py-0.5 bg-slate-100 text-slate-700 border-slate-300">
                        {item.eventType}
                      </Badge>
                      <Badge variant="outline" className="text-xs px-2 py-0.5 bg-blue-50 text-blue-700 border-blue-300">
                        {item.group}
                      </Badge>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  {item.unread && (
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e: React.MouseEvent) => {
                      e.stopPropagation()
                      handleMarkAsRead(item.id, 'videoUrl' in item ? "collision" : "system")
                    }}
                    className="h-7 w-7 p-0 text-slate-500 hover:text-slate-700 hover:bg-slate-100"
                  >
                    <EyeOff className="h-4 w-4" />
                  </Button>
                  {'videoUrl' in item && (
                    <ChevronRight className="h-4 w-4 text-slate-400" />
                  )}
                </div>
              </div>
            ))}
          </div>
          
          {getFilteredEvents().length === 0 && (
            <div className="text-center py-8">
              <AlertTriangle className="h-12 w-12 text-slate-400 mx-auto mb-4" />
              <p className="text-slate-500">No notifications found</p>
            </div>
          )}

          {/* High Priority Alert Banner */}
          {hasHighPriorityNotifications && (
            <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="p-1.5 bg-amber-100 rounded-md">
                  <AlertTriangle className="h-4 w-4 text-amber-600" />
                </div>
                <span className="text-sm font-medium text-amber-800">
                  {highCount} high-priority events require immediate attention
                </span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
} 