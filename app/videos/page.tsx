"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Play, Calendar, User, Video, AlertTriangle, ChevronRight, Filter, Clock } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState } from "react"

// List of available video files
const VIDEO_FILES = [
  "/1003272161328267264_8B500397_32768.mp4",
  "/1011424779137351680_6B2D88LA_32768.mp4",
  "/1011237004568059904_2B306J9K_32.mp4",
  "/1010823223467728896_8B5003K5_32768.mp4",
  "/1008479659983257600_2B3051Y6_32.mp4",
  "/1006178978911903744_2B306JT1_32.mp4",
  "/1006169454293442560_2B2CJL3A_32.mp4",
  "/1001559000946475008_8B300192_32768.mp4",
  "/992687561669500928_2B300XCZ_32.mp4",
  "/986192252055461888_2B306HRC_32.mp4",
]

const videoEvents = [
  {
    id: 1,
    driver: "John Doe",
    event: "Hard Braking",
    time: "10:30 AM",
    date: "Today",
    severity: "medium",
    duration: "0:45",
    location: "Main St & 5th Ave",
  },
  {
    id: 2,
    driver: "Sarah Johnson",
    event: "Speeding",
    time: "09:15 AM",
    date: "Today",
    severity: "low",
    duration: "1:20",
    location: "Highway 101, Mile 45",
  },
  {
    id: 3,
    driver: "Mike Chen",
    event: "Near Miss",
    time: "08:45 AM",
    date: "Today",
    severity: "high",
    duration: "0:30",
    location: "Downtown Intersection",
  },
  {
    id: 4,
    driver: "Lisa Brown",
    event: "Sharp Turn",
    time: "04:20 PM",
    date: "Yesterday",
    severity: "medium",
    duration: "0:55",
    location: "Industrial District",
  },
  {
    id: 5,
    driver: "David Wilson",
    event: "Collision",
    time: "02:10 PM",
    date: "Yesterday",
    severity: "high",
    duration: "2:15",
    location: "I-95, Exit 23",
  },
  {
    id: 6,
    driver: "John Doe",
    event: "Distracted Driving",
    time: "11:30 AM",
    date: "Yesterday",
    severity: "high",
    duration: "1:05",
    location: "Route 66, Near Bridge",
  },
  {
    id: 7,
    driver: "Sarah Johnson",
    event: "Following Too Close",
    time: "09:00 AM",
    date: "2 days ago",
    severity: "medium",
    duration: "0:40",
    location: "Speedway Blvd",
  },
  {
    id: 8,
    driver: "Mike Chen",
    event: "Lane Departure",
    time: "03:45 PM",
    date: "2 days ago",
    severity: "medium",
    duration: "0:50",
    location: "Highway 101, Mile 45",
  },
  {
    id: 9,
    driver: "Lisa Brown",
    event: "Hard Acceleration",
    time: "01:20 PM",
    date: "2 days ago",
    severity: "low",
    duration: "0:35",
    location: "Industrial District",
  },
]

export default function VideosPage() {
  const router = useRouter()
  const [filter, setFilter] = useState("all")

  const handleVideoClick = (videoId: number) => {
    router.push(`/clip-review/${videoId}`)
  }

  const getFilteredEvents = () => {
    let filteredEvents = videoEvents
    if (filter !== "all") {
      filteredEvents = videoEvents.filter(event => event.severity === filter)
    }
    
    // Sort by priority: high first, then medium, then low
    return filteredEvents.sort((a, b) => {
      const priorityOrder = { high: 3, medium: 2, low: 1 }
      return priorityOrder[b.severity as keyof typeof priorityOrder] - priorityOrder[a.severity as keyof typeof priorityOrder]
    })
  }

  const highCount = videoEvents.filter(e => e.severity === "high").length
  const mediumCount = videoEvents.filter(e => e.severity === "medium").length
  const lowCount = videoEvents.filter(e => e.severity === "low").length
  const totalCount = videoEvents.length

  return (
    <div className="p-6 bg-slate-50 min-h-screen">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-slate-900 mb-2">Video Events</h1>
        <p className="text-slate-600">Review all recorded safety events and incidents</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Video Events Grid */}
        <Card className="lg:col-span-3 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="pb-6">
            <CardTitle className="flex items-center justify-between text-lg">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-slate-100 rounded-lg">
                  <Video className="h-5 w-5 text-slate-600" />
                </div>
                <span>Recent Events</span>
                <Badge variant="default" className="text-xs px-2 py-1">
                  {totalCount} Total
                </Badge>
              </div>
              <Button variant="ghost" size="sm" onClick={() => router.push('/')} className="text-slate-600 hover:text-slate-900 hover:bg-slate-100 px-3 py-2">
                Dashboard <ChevronRight className="h-4 w-4 ml-2" />
              </Button>
            </CardTitle>
            <p className="text-slate-500 text-sm">Review and analyze recorded safety incidents</p>
          </CardHeader>
          <CardContent className="pt-0">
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
                    { key: "high", label: "High" },
                    { key: "medium", label: "Medium" },
                    { key: "low", label: "Low" }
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

            {/* Video Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {getFilteredEvents().map((video, idx) => (
                <div
                  key={video.id}
                  className="border border-slate-200 rounded-lg overflow-hidden hover:shadow-md transition-all duration-200 cursor-pointer bg-white"
                  onClick={() => handleVideoClick(video.id)}
                >
                  <div className="relative bg-black aspect-video flex items-center justify-center">
                    <video
                      src={VIDEO_FILES[idx % VIDEO_FILES.length]}
                      className="w-full h-full object-cover"
                      controls={false}
                      muted
                      preload="metadata"
                      style={{ pointerEvents: 'none' }}
                    />
                    <Play className="h-8 w-8 text-white opacity-80 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
                    <div className="absolute top-2 right-2">
                      <Badge
                        variant="outline"
                        className={`text-xs px-2 py-1 font-medium border-2 ${
                          video.severity === "high"
                            ? "bg-red-50 text-red-700 border-red-300"
                            : video.severity === "medium"
                              ? "bg-yellow-50 text-yellow-700 border-yellow-300"
                              : "bg-green-50 text-green-700 border-green-300"
                        }`}
                      >
                        {video.severity === "high" ? "High" : video.severity === "medium" ? "Medium" : "Low"}
                      </Badge>
                    </div>
                    <div className="absolute bottom-2 left-2">
                      <div className="bg-black/70 text-white text-xs px-2 py-1 rounded">
                        {video.duration}
                      </div>
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <User className="h-4 w-4 text-slate-500" />
                        <span className="font-medium text-slate-900 text-sm">{video.driver}</span>
                      </div>
                      <ChevronRight className="h-4 w-4 text-slate-400" />
                    </div>
                    <div className="flex items-center space-x-2 text-xs text-slate-500 mb-2">
                      <Calendar className="h-3 w-3" />
                      <span>{video.date} at {video.time}</span>
                    </div>
                    <div className="text-xs text-slate-600">
                      📍 {video.location}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Event Summary Sidebar */}
        <Card className="border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="pb-6">
            <CardTitle className="flex items-center space-x-3 text-lg">
              <div className="p-2 bg-slate-100 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-slate-600" />
              </div>
              <span>Event Summary</span>
            </CardTitle>
            <p className="text-slate-500 text-sm">Safety event statistics and insights</p>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-5">
              {/* Event Counts */}
              <div>
                <h3 className="font-medium text-slate-900 mb-3 flex items-center text-base">
                  <div className="p-1.5 bg-slate-100 rounded-md mr-2">
                    <AlertTriangle className="h-4 w-4 text-slate-600" />
                  </div>
                  Event Severity
                </h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-3 border border-red-200 bg-red-50/30 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <span className="text-sm font-medium text-slate-900">High Priority</span>
                    </div>
                    <Badge variant="outline" className="text-xs px-2 py-1 font-medium text-red-700 bg-red-50 border-red-300">{highCount}</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border border-yellow-200 bg-yellow-50/30 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      <span className="text-sm font-medium text-slate-900">Medium Priority</span>
                    </div>
                    <Badge variant="outline" className="text-xs px-2 py-1 font-medium text-yellow-700 bg-yellow-50 border-yellow-300">{mediumCount}</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border border-green-200 bg-green-50/30 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span className="text-sm font-medium text-slate-900">Low Priority</span>
                    </div>
                    <Badge variant="outline" className="text-xs px-2 py-1 font-medium text-green-700 bg-green-50 border-green-300">{lowCount}</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border border-slate-200 bg-white rounded-lg">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-slate-400 rounded-full"></div>
                      <span className="text-sm font-medium text-slate-900">Total Events</span>
                    </div>
                    <Badge variant="secondary" className="text-xs px-2 py-1 font-medium text-white bg-blue-600 border-blue-600">{totalCount}</Badge>
                  </div>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="pt-3 border-t border-slate-200">
                <h3 className="font-medium text-slate-900 mb-3 flex items-center text-base">
                  <div className="p-1.5 bg-slate-100 rounded-md mr-2">
                    <Clock className="h-4 w-4 text-slate-600" />
                  </div>
                  Recent Activity
                </h3>
                <div className="space-y-2">
                  {videoEvents.slice(0, 3).map((event) => (
                    <div key={event.id} className="flex items-start space-x-3 p-2 rounded-lg hover:bg-slate-50 transition-colors">
                      <div className="p-1 bg-slate-100 rounded-md mt-0.5">
                        <Video className="h-3 w-3 text-slate-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-slate-900">{event.driver}</p>
                        <p className="text-xs text-slate-600">{event.event}</p>
                        <p className="text-xs text-slate-500">{event.date} at {event.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Summary Alert */}
              {highCount > 0 && (
                <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="p-1.5 bg-amber-100 rounded-md">
                      <AlertTriangle className="h-4 w-4 text-amber-600" />
                    </div>
                    <span className="text-sm font-medium text-amber-800">
                      {highCount} high-priority events require immediate review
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
