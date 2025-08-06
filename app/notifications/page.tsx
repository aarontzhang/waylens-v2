"use client"

import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertTriangle, Video, ChevronRight, Eye, EyeOff, Filter, Clock, User } from "lucide-react"
import { useState } from "react"

// Mock data for collision events with read/unread state - same as dashboard but with more details
const collisionEvents = [
  { id: 3, driver: "Mike Chen", type: "Collision", time: "1 day ago", severity: "critical", unread: true, videoUrl: "/1006169454293442560_2B2CJL3A_32.mp4", location: "I-95, Exit 23", description: "Rear-end collision with minor damage" },
  { id: 1, driver: "John Doe", type: "Near Miss", time: "2 hours ago", severity: "high", unread: true, videoUrl: "/1001559000946475008_8B300192_32768.mp4", location: "Main St & 5th Ave", description: "Close call with pedestrian crossing" },
  { id: 2, driver: "Lisa Brown", type: "Hard Braking", time: "4 hours ago", severity: "medium", unread: true, videoUrl: "/1003272161328267264_8B500397_32768.mp4", location: "Highway 101, Mile 45", description: "Sudden braking to avoid collision" },
  { id: 4, driver: "Sarah Johnson", type: "Lane Departure", time: "2 days ago", severity: "medium", unread: false, videoUrl: "/1006178978911903744_2B306JT1_32.mp4", location: "Route 66, Near Bridge", description: "Unintended lane departure" },
  { id: 5, driver: "David Wilson", type: "Speeding", time: "3 days ago", severity: "low", unread: false, videoUrl: "/1008479659983257600_2B3051Y6_32.mp4", location: "Speedway Blvd", description: "Exceeded speed limit by 15 mph" },
]

// Additional system notifications
const systemNotifications = [
  { id: 6, type: "System Alert", title: "Fleet Maintenance Due", time: "1 hour ago", severity: "medium", unread: true, description: "3 vehicles require scheduled maintenance" },
  { id: 7, type: "Driver Alert", title: "License Expiration", time: "3 hours ago", severity: "high", unread: true, description: "Driver John Doe's license expires in 30 days" },
  { id: 8, type: "Safety Alert", title: "Weather Warning", time: "5 hours ago", severity: "medium", unread: false, description: "Heavy rain expected in operational area" },
]

export default function NotificationsPage() {
  const router = useRouter()
  const [events, setEvents] = useState(collisionEvents)
  const [systemAlerts, setSystemAlerts] = useState(systemNotifications)
  const [filter, setFilter] = useState("all") // all, unread, critical, high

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
    
    if (filter === "unread") {
      filtered = filtered.filter(item => item.unread)
    } else if (filter === "critical") {
      filtered = filtered.filter(item => item.severity === "critical")
    } else if (filter === "high") {
      filtered = filtered.filter(item => item.severity === "high" || item.severity === "critical")
    }
    
    return filtered
  }

  const unreadCount = events.filter(event => event.unread).length + systemAlerts.filter(alert => alert.unread).length
  const criticalCount = events.filter(event => event.severity === "critical").length
  const highPriorityCount = events.filter(event => event.severity === "high").length

  return (
    <div className="p-6 bg-slate-50 min-h-screen">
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

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Card className="border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Unread</p>
                <p className="text-2xl font-bold text-slate-900">{unreadCount}</p>
              </div>
              <div className="p-2 bg-slate-100 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-slate-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Critical</p>
                <p className="text-2xl font-bold text-slate-900">{criticalCount}</p>
              </div>
              <div className="p-2 bg-slate-100 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-slate-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">High Priority</p>
                <p className="text-2xl font-bold text-slate-900">{highPriorityCount}</p>
              </div>
              <div className="p-2 bg-slate-100 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-slate-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Total Events</p>
                <p className="text-2xl font-bold text-slate-900">{events.length + systemAlerts.length}</p>
              </div>
              <div className="p-2 bg-slate-100 rounded-lg">
                <Clock className="h-5 w-5 text-slate-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filter Controls */}
      <div className="mb-6">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-slate-600" />
            <span className="text-sm font-medium text-slate-700">Filter:</span>
          </div>
          <div className="flex space-x-2">
            {[
              { key: "all", label: "All" },
              { key: "unread", label: "Unread" },
              { key: "critical", label: "Critical" },
              { key: "high", label: "High Priority" }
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

      {/* Notifications List */}
      <Card className="border border-slate-200 shadow-sm">
        <CardHeader className="pb-6">
          <CardTitle className="flex items-center space-x-3 text-lg">
            <AlertTriangle className="h-5 w-5 text-slate-600" />
            <span>All Notifications</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="space-y-3">
            {getFilteredEvents().map((item) => (
              <div 
                key={`${item.type}-${item.id}`} 
                className={`flex items-center justify-between p-4 border rounded-lg cursor-pointer hover:bg-slate-50 transition-all duration-200 ${
                  item.unread ? 'border-red-200 bg-red-50/30' : 'border-slate-200 bg-white'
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
                      variant={
                        item.severity === "critical"
                          ? "destructive"
                          : item.severity === "high"
                            ? "default"
                            : "secondary"
                      }
                      className={`text-xs px-2 py-1 font-medium text-white ${
                        item.severity === "critical"
                          ? "bg-red-600 border-red-600"
                          : item.severity === "high"
                            ? "bg-orange-600 border-orange-600"
                            : "bg-blue-600 border-blue-600"
                      }`}
                    >
                      {item.type}
                    </Badge>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <span className="font-medium text-slate-900 text-sm">
                        {'driver' in item ? item.driver : item.title}
                      </span>
                      <span className="text-slate-500 text-xs">{item.time}</span>
                    </div>
                    {'location' in item ? (
                      <div className="text-slate-500 text-xs mt-1">
                        📍 {item.location} • {item.description}
                      </div>
                    ) : (
                      <div className="text-slate-500 text-xs mt-1">
                        {item.description}
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  {item.unread && (
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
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
        </CardContent>
      </Card>
    </div>
  )
} 