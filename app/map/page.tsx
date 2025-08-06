"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Navigation, Users, Clock, TrendingUp, Car, Shield, AlertTriangle, ChevronRight, Award, AlertCircle, Play, Pause, RotateCcw, Maximize2, ChevronLeft } from "lucide-react"
import { useRouter } from "next/navigation"
import { GoogleMap, useJsApiLoader, Polyline, Marker } from "@react-google-maps/api"
import React, { useState, useEffect, useRef } from "react"

                const center = {
  lat: 33.46475333, // Route starting point
  lng: -117.6716025,
}

// Route data interface
interface RoutePoint {
  lat: number
  lng: number
  speed: number
  heading: number
  timestamp: number
  time: string
}

// Active drivers with current locations and status
const activeDrivers = [
  { id: 1, name: "John Doe", status: "active", location: "Downtown", score: 85, time: "2 min ago", icon: Car },
  { id: 2, name: "Sarah Johnson", status: "active", location: "Highway 101", score: 98, time: "5 min ago", icon: Car },
  { id: 3, name: "Mike Chen", status: "break", location: "Rest Stop A", score: 95, time: "8 min ago", icon: Shield },
  { id: 4, name: "Lisa Brown", status: "active", location: "Industrial District", score: 88, time: "12 min ago", icon: Car },
  { id: 5, name: "David Wilson", status: "offline", location: "Depot", score: 92, time: "15 min ago", icon: AlertTriangle },
]

// Fleet performance metrics
const fleetMetrics = [
  { label: "Active Drivers", value: "12", trend: "+2", isPositive: true },
  { label: "On Route", value: "8", trend: "stable", isPositive: true },
  { label: "Avg. Trip Time", value: "2.3h", trend: "-0.2h", isPositive: true },
  { label: "Safety Score", value: "94", trend: "+3", isPositive: true },
]

// Recent fleet events
const fleetEvents = [
  { id: 1, driver: "John Doe", event: "Started route", time: "2 min ago", severity: "info", icon: Car },
  { id: 2, driver: "Sarah Johnson", event: "Completed delivery", time: "5 min ago", severity: "success", icon: Award },
  { id: 3, driver: "Mike Chen", event: "Break started", time: "8 min ago", severity: "warning", icon: Clock },
  { id: 4, driver: "Lisa Brown", event: "Route updated", time: "12 min ago", severity: "info", icon: Navigation },
  { id: 5, driver: "David Wilson", event: "Vehicle check", time: "15 min ago", severity: "info", icon: Shield },
]

export default function MapPage() {
  const router = useRouter()
  const videoRef = useRef<HTMLVideoElement>(null)
  const [routeData, setRouteData] = useState<RoutePoint[]>([])
  const [currentPointIndex, setCurrentPointIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
            const [showVideo, setShowVideo] = useState(false)
          const [mapCenter, setMapCenter] = useState(center)
          const [mapZoom, setMapZoom] = useState(15)

  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '',
  })

  const handleDriverClick = (driverId: number) => {
    const driver = activeDrivers.find(d => d.id === driverId)
    if (driver) {
      // Navigate to route analysis page for this driver
      router.push('/route-analysis')
    }
  }

  const activeCount = activeDrivers.filter(d => d.status === "active").length
  const breakCount = activeDrivers.filter(d => d.status === "break").length

  // Load and parse CSV data
  useEffect(() => {
    const loadRouteData = async () => {
      try {
        const response = await fetch('/6B301LZQ_783040345393995776_gps copy.csv')
        const csvText = await response.text()
        
        // Parse CSV (skip header)
        const lines = csvText.split('\n').slice(1)
        const parsedData: RoutePoint[] = []
        
        lines.forEach(line => {
          if (line.trim()) {
            const columns = line.split(',')
            if (columns.length >= 9) {
              const lat = parseFloat(columns[7])
              const lng = parseFloat(columns[8])
              const speed = parseFloat(columns[3])
              const heading = parseFloat(columns[4])
              const timestamp = parseInt(columns[2])
              
              // Convert timestamp to readable time
              const date = new Date(timestamp)
              const time = date.toLocaleTimeString()
              
              if (!isNaN(lat) && !isNaN(lng)) {
                parsedData.push({
                  lat,
                  lng,
                  speed,
                  heading,
                  timestamp,
                  time
                })
              }
            }
          }
        })
        
        setRouteData(parsedData)
        setIsLoading(false)
      } catch (error) {
        console.error('Error loading route data:', error)
        setIsLoading(false)
        // Set some sample data for demonstration if CSV fails to load
        setRouteData([
          { lat: 33.46475333, lng: -117.6716025, speed: 65, heading: 40, timestamp: 1675712309000, time: '12:00:00' },
          { lat: 33.46488903, lng: -117.6714762, speed: 67, heading: 39, timestamp: 1675712310000, time: '12:00:01' },
          { lat: 33.4650295, lng: -117.6713402, speed: 72, heading: 39, timestamp: 1675712311000, time: '12:00:02' },
        ])
      }
    }
    
    loadRouteData()
  }, [])

            // Handle event marker click to show video
          const handleEventClick = () => {
            setShowVideo(true)
          }





  // Handle video time updates to sync with map
  const handleVideoTimeUpdate = () => {
    if (videoRef.current && routeData.length > 0) {
      const currentTime = videoRef.current.currentTime
      const videoDuration = videoRef.current.duration
      
      // Calculate which route point to show based on video progress
      const progress = currentTime / videoDuration
      const pointIndex = Math.floor(progress * (routeData.length - 1))
      
      if (pointIndex !== currentPointIndex && pointIndex < routeData.length) {
        setCurrentPointIndex(pointIndex)
        
        // Update map center to current position
        const currentPoint = routeData[pointIndex]
        setMapCenter({ lat: currentPoint.lat, lng: currentPoint.lng })
      }
    }
  }

  // Handle play/pause
  const togglePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  // Handle reset
  const resetVideo = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0
      setCurrentPointIndex(0)
      if (routeData.length > 0) {
        setMapCenter({ lat: routeData[0].lat, lng: routeData[0].lng })
      }
    }
  }

  // Handle fullscreen
  const toggleFullscreen = () => {
    if (videoRef.current) {
      if (document.fullscreenElement) {
        document.exitFullscreen()
      } else {
        videoRef.current.requestFullscreen()
      }
    }
  }

  // Handle back to fleet view
  const handleBackToFleet = () => {
    setShowVideo(false)
    setCurrentPointIndex(0)
    setMapCenter(center)
  }

  // Create polyline path for the route
  const routePath = routeData.map(point => ({
    lat: point.lat,
    lng: point.lng
  }))

            // Get current route point
          const currentPoint = routeData[currentPointIndex] || null

          // Map configuration
          const containerStyle = {
            width: "100%",
            height: showVideo ? "384px" : "600px", // Match video height when active
          }

          return (
    <div className="p-6 bg-slate-50 min-h-screen">
              <div className="mb-8">
          <h1 className="text-2xl font-semibold text-slate-900 mb-2">Fleet Operations</h1>
          <p className="text-slate-600">Monitor fleet locations and operational status</p>
        </div>

                      <div className={`grid gap-6 ${showVideo ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1 lg:grid-cols-5'}`}>
                {/* Live Fleet Map */}
                <Card className={`border border-slate-200 shadow-sm hover:shadow-md transition-shadow ${showVideo ? 'lg:col-span-1' : 'lg:col-span-4'}`}>
            <CardHeader className="pb-6">
              <CardTitle className="flex items-center justify-between text-lg">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-slate-100 rounded-lg">
                    <MapPin className="h-5 w-5 text-slate-600" />
                  </div>
                  <span>Live Fleet Map</span>
                  <Badge variant="default" className="text-xs px-2 py-1">
                    {activeCount} Active
                  </Badge>
                </div>
                <Button variant="ghost" size="sm" onClick={() => router.push('/')} className="text-slate-600 hover:text-slate-900 hover:bg-slate-100 px-3 py-2">
                  Dashboard <ChevronRight className="h-4 w-4 ml-2" />
                </Button>
              </CardTitle>
              <p className="text-slate-500 text-sm">Real-time fleet tracking and location monitoring</p>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="relative">
                {loadError ? (
                  <div className="w-full h-[600px] bg-slate-100 flex items-center justify-center">
                    <div className="text-center">
                      <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                        <p className="text-red-800 font-medium mb-2">Google Maps API Error</p>
                        <p className="text-red-600 text-sm mb-3">Please add your Google Maps API key to the environment variables.</p>
                        <p className="text-red-500 text-xs">Create a .env.local file with: NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_api_key_here</p>
                      </div>
                    </div>
                  </div>
                ) : isLoaded ? (
                  <GoogleMap
                    mapContainerStyle={containerStyle}
                    center={mapCenter}
                    zoom={mapZoom}
                    options={{
                      disableDefaultUI: false,
                      zoomControl: true,
                      mapTypeControl: true,
                      scaleControl: true,
                      streetViewControl: true,
                      rotateControl: true,
                      fullscreenControl: true,
                      styles: [
                        {
                          featureType: "poi",
                          elementType: "labels",
                          stylers: [{ visibility: "off" }]
                        },
                        {
                          featureType: "transit",
                          elementType: "labels",
                          stylers: [{ visibility: "off" }]
                        }
                      ]
                    }}
                  >
                    {/* Route line */}
                    {routePath.length > 1 && (
                      <Polyline
                        path={routePath}
                        options={{
                          strokeColor: "#3B82F6",
                          strokeOpacity: 0.8,
                          strokeWeight: 4,
                          clickable: false,
                        }}
                      />
                    )}
                    
                    {/* Event marker at the end of route */}
                    {routePath.length > 1 && (
                      <Marker
                        position={routePath[routePath.length - 1]}
                        onClick={handleEventClick}
                        icon={{
                          url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
                            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <circle cx="16" cy="16" r="14" fill="#EF4444" stroke="white" stroke-width="2"/>
                              <circle cx="16" cy="16" r="8" fill="white"/>
                              <text x="16" y="20" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#EF4444">!</text>
                            </svg>
                          `)}`,
                          scaledSize: isLoaded ? new window.google.maps.Size(32, 32) : undefined,
                          anchor: isLoaded ? new window.google.maps.Point(16, 16) : undefined,
                        }}
                      />
                    )}
                    
                    {/* Current position marker */}
                    {currentPoint && showVideo && (
                      <Marker
                        position={{ lat: currentPoint.lat, lng: currentPoint.lng }}
                        icon={{
                          url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <circle cx="12" cy="12" r="8" fill="#EF4444" stroke="white" stroke-width="2"/>
                              <circle cx="12" cy="12" r="3" fill="white"/>
                            </svg>
                          `)}`,
                          scaledSize: isLoaded ? new window.google.maps.Size(24, 24) : undefined,
                          anchor: isLoaded ? new window.google.maps.Point(12, 12) : undefined,
                        }}
                      />
                    )}
                  </GoogleMap>
                ) : (
                  <div className="w-full h-[600px] bg-slate-100 flex items-center justify-center">
                    <div className="text-center">
                      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-600 mx-auto mb-4"></div>
                      <p className="text-slate-600">Loading map...</p>
                    </div>
                  </div>
                )}
                
                {/* Map status overlay */}
                {showVideo && currentPoint ? (
                  <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-lg shadow-lg p-3 border border-slate-200">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2 text-sm">
                        <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                        <span className="text-slate-700 font-medium">Current Position</span>
                      </div>
                      <div className="text-xs text-slate-600">
                        Speed: {currentPoint.speed.toFixed(1)} mph | Time: {currentPoint.time}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-lg shadow-lg p-3 border border-slate-200">
                    <div className="flex items-center space-x-2 text-sm">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-slate-700 font-medium">Live tracking active</span>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

                                {/* Side Panel - Fleet Status or Video Player */}
                <Card className={`border shadow-sm hover:shadow-md transition-all duration-300 ${showVideo ? 'lg:col-span-1 border-blue-300 shadow-lg bg-blue-50/20' : 'lg:col-span-1 border-slate-200'}`}>
          {showVideo ? (
            // Video Player View
            <>
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center justify-between text-base">
                  <div className="flex items-center space-x-2">
                    <div className="p-1.5 bg-slate-100 rounded-md">
                      <Car className="h-4 w-4 text-slate-600" />
                    </div>
                    <span>Route Video</span>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={handleBackToFleet}
                    className="text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-4">
                  {/* Video Player */}
                  <div className="relative bg-black rounded-lg overflow-hidden">
                    <video
                      ref={videoRef}
                      className="w-full h-96 object-cover"
                      onTimeUpdate={handleVideoTimeUpdate}
                      onPlay={() => setIsPlaying(true)}
                      onPause={() => setIsPlaying(false)}
                      onEnded={() => setIsPlaying(false)}
                      onError={(e) => {
                        console.error('Video loading error:', e)
                        // Show a placeholder if video fails to load
                        const videoElement = e.target as HTMLVideoElement
                        videoElement.style.display = 'none'
                        const parent = videoElement.parentElement
                        if (parent) {
                          const placeholder = document.createElement('div')
                          placeholder.className = 'w-full h-48 bg-slate-200 flex items-center justify-center text-slate-600'
                          placeholder.innerHTML = '<div class="text-center"><p class="text-sm">Video file not found</p><p class="text-xs">Check if the video file exists in the public folder</p></div>'
                          parent.appendChild(placeholder)
                        }
                      }}
                    >
                      <source src="/6B301LZQ_783040345393995776_video copy.mp4" type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                    
                    {/* Video Controls Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={togglePlayPause}
                            className="text-white hover:bg-white/20"
                          >
                            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={resetVideo}
                            className="text-white hover:bg-white/20"
                          >
                            <RotateCcw className="h-4 w-4" />
                          </Button>
                        </div>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={toggleFullscreen}
                          className="text-white hover:bg-white/20"
                        >
                          <Maximize2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Route Information */}
                  <div className="space-y-3">
                    <h3 className="font-medium text-slate-900 text-sm">Route Details</h3>
                    
                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3 bg-slate-50 rounded-lg">
                        <div className="flex items-center space-x-2 mb-1">
                          <Clock className="h-3 w-3 text-slate-600" />
                          <span className="text-xs text-slate-600">Duration</span>
                        </div>
                        <span className="text-sm font-medium text-slate-900">
                          {routeData.length > 0 ? `${Math.round((routeData[routeData.length - 1].timestamp - routeData[0].timestamp) / 1000 / 60)} min` : 'N/A'}
                        </span>
                      </div>
                      
                      <div className="p-3 bg-slate-50 rounded-lg">
                        <div className="flex items-center space-x-2 mb-1">
                          <TrendingUp className="h-3 w-3 text-slate-600" />
                          <span className="text-xs text-slate-600">Avg Speed</span>
                        </div>
                        <span className="text-sm font-medium text-slate-900">
                          {routeData.length > 0 ? `${(routeData.reduce((sum, point) => sum + point.speed, 0) / routeData.length).toFixed(1)} mph` : 'N/A'}
                        </span>
                      </div>
                    </div>

                    {/* Current Position Info */}
                    {currentPoint && (
                      <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                        <div className="flex items-center space-x-2 mb-2">
                          <Navigation className="h-3 w-3 text-blue-600" />
                          <span className="text-xs font-medium text-blue-800">Current Position</span>
                        </div>
                        <div className="space-y-1 text-xs">
                          <div className="flex justify-between">
                            <span className="text-slate-600">Speed:</span>
                            <span className="font-medium text-slate-900">{currentPoint.speed.toFixed(1)} mph</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-600">Heading:</span>
                            <span className="font-medium text-slate-900">{currentPoint.heading.toFixed(1)}°</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-600">Time:</span>
                            <span className="font-medium text-slate-900">{currentPoint.time}</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Progress Indicator */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs text-slate-600">
                        <span>Route Progress</span>
                        <span>{currentPointIndex + 1} / {routeData.length}</span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${routeData.length > 0 ? ((currentPointIndex + 1) / routeData.length) * 100 : 0}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </>
          ) : (
            // Fleet Status View
            <>
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center justify-between text-base">
                  <div className="flex items-center space-x-2">
                    <div className="p-1.5 bg-slate-100 rounded-md">
                      <Users className="h-4 w-4 text-slate-600" />
                    </div>
                    <span>Fleet Status</span>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-4">
                  {/* Active Drivers */}
                  <div>
                    <h3 className="font-medium text-slate-900 mb-2 flex items-center text-sm">
                      <div className="p-1 bg-slate-100 rounded-md mr-2">
                        <Car className="h-3 w-3 text-slate-600" />
                      </div>
                      Active ({activeCount})
                    </h3>
                    <div className="space-y-1.5">
                      {activeDrivers.filter(d => d.status === "active").map((driver) => {
                        const Icon = driver.icon
                        return (
                          <div 
                            key={driver.id} 
                            className="flex items-center justify-between p-2 border border-slate-200 bg-white rounded-md cursor-pointer hover:bg-slate-50 transition-all duration-200"
                            onClick={() => handleDriverClick(driver.id)}
                          >
                            <div className="flex items-center space-x-2">
                              <div className="p-1 bg-slate-100 rounded-md">
                                <Icon className="h-3 w-3 text-slate-600" />
                              </div>
                              <div>
                                <span className="font-medium text-slate-900 text-xs">{driver.name}</span>
                                <span className="text-slate-500 text-xs block">{driver.time}</span>
                              </div>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Badge variant="default" className="text-xs bg-green-600 hover:bg-green-700 px-1.5 py-0.5">{driver.score}</Badge>
                              <ChevronRight className="h-3 w-3 text-slate-400" />
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  {/* Drivers on Break */}
                  <div>
                    <h3 className="font-medium text-slate-900 mb-2 flex items-center text-sm">
                      <div className="p-1 bg-slate-100 rounded-md mr-2">
                        <Clock className="h-3 w-3 text-slate-600" />
                      </div>
                      On Break ({breakCount})
                    </h3>
                    <div className="space-y-1.5">
                      {activeDrivers.filter(d => d.status === "break").map((driver) => {
                        const Icon = driver.icon
                        return (
                          <div 
                            key={driver.id} 
                            className="flex items-center justify-between p-2 border border-slate-200 bg-white rounded-md cursor-pointer hover:bg-slate-50 transition-all duration-200"
                            onClick={() => handleDriverClick(driver.id)}
                          >
                            <div className="flex items-center space-x-2">
                              <div className="p-1 bg-slate-100 rounded-md">
                                <Icon className="h-3 w-3 text-slate-600" />
                              </div>
                              <div>
                                <span className="font-medium text-slate-900 text-xs">{driver.name}</span>
                                <span className="text-slate-500 text-xs block">{driver.time}</span>
                              </div>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Badge variant="secondary" className="text-xs bg-orange-100 text-orange-700 border-orange-200 px-1.5 py-0.5">{driver.score}</Badge>
                              <ChevronRight className="h-3 w-3 text-slate-400" />
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  {/* Recent Fleet Events */}
                  <div className="pt-2 border-t border-slate-200">
                    <h3 className="font-medium text-slate-900 mb-2 flex items-center text-sm">
                      <div className="p-1 bg-slate-100 rounded-md mr-2">
                        <AlertTriangle className="h-3 w-3 text-slate-600" />
                      </div>
                      Recent Events
                    </h3>
                    <div className="space-y-1.5">
                      {fleetEvents.slice(0, 2).map((event) => {
                        const Icon = event.icon
                        return (
                          <div key={event.id} className="flex items-start space-x-2 p-1.5 rounded-md hover:bg-slate-50 transition-colors">
                            <div className="p-0.5 bg-slate-100 rounded-md mt-0.5">
                              <Icon className="h-2.5 w-2.5 text-slate-600" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-medium text-slate-900">{event.driver}</p>
                              <p className="text-xs text-slate-600">{event.event}</p>
                              <p className="text-xs text-slate-500">{event.time}</p>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  {/* Fleet Summary Alert */}
                  {(activeCount > 0 || breakCount > 0) && (
                    <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-md">
                      <div className="flex items-center space-x-2">
                        <div className="p-1 bg-blue-100 rounded-md">
                          <Navigation className="h-3 w-3 text-blue-600" />
                        </div>
                        <span className="text-xs font-medium text-blue-800">
                          {activeCount} active, {breakCount} on break
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </>
          )}
        </Card>
      </div>
    </div>
  )
}
