"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Navigation } from "lucide-react"
import { useRouter } from "next/navigation"
import { GoogleMap, useJsApiLoader, Marker, Polyline } from "@react-google-maps/api"
import React from "react"

// Helper to generate a random lat/lng near a base point
function randomNearby(base: { lat: number; lng: number }, offset = 0.02) {
  return {
    lat: base.lat + (Math.random() - 0.5) * offset,
    lng: base.lng + (Math.random() - 0.5) * offset,
  }
}

// Helper to generate a wavy route between two points
function generateRoute(start: { lat: number; lng: number }, end: { lat: number; lng: number }, numPoints = 5) {
  const route = [start]
  for (let i = 1; i < numPoints - 1; i++) {
    const t = i / (numPoints - 1)
    // Linear interpolation
    let lat = start.lat + (end.lat - start.lat) * t
    let lng = start.lng + (end.lng - start.lng) * t
    // Add a small random offset for waviness
    lat += (Math.random() - 0.5) * 0.01
    lng += (Math.random() - 0.5) * 0.01
    route.push({ lat, lng })
  }
  route.push(end)
  return route
}

const baseCenter = { lat: 37.7749, lng: -122.4194 } // San Francisco

// Define fixed, realistic city-driving routes for each driver
const drivers = [
  {
    id: 1,
    name: "John Doe",
    status: "active",
    location: "Downtown",
    score: 85,
    // Start at Mission Dolores Park, turn at 16th St, end at Union Square
    route: [
      { lat: 37.7596, lng: -122.4269 }, // Mission Dolores Park
      { lat: 37.7650, lng: -122.4194 }, // 16th St & Mission
      { lat: 37.7880, lng: -122.4075 }, // Union Square
    ],
  },
  {
    id: 2,
    name: "Sarah Johnson",
    status: "active",
    location: "Highway 101",
    score: 98,
    // Start at Japantown, turn at Van Ness, end at Ferry Building
    route: [
      { lat: 37.7850, lng: -122.4324 }, // Japantown
      { lat: 37.7890, lng: -122.4220 }, // Van Ness Ave
      { lat: 37.7955, lng: -122.3937 }, // Ferry Building
    ],
  },
  {
    id: 3,
    name: "Mike Chen",
    status: "break",
    location: "Rest Stop A",
    score: 95,
    // Start at Civic Center, turn at Market St, end at Oracle Park
    route: [
      { lat: 37.7793, lng: -122.4192 }, // Civic Center
      { lat: 37.7763, lng: -122.4145 }, // Market St
      { lat: 37.7786, lng: -122.3893 }, // Oracle Park
    ],
  },
  {
    id: 4,
    name: "Lisa Brown",
    status: "active",
    location: "Industrial District",
    score: 88,
    // Start at Mission Bay, turn at 7th St, end at Chinatown
    route: [
      { lat: 37.7700, lng: -122.3917 }, // Mission Bay
      { lat: 37.7767, lng: -122.4030 }, // 7th St
      { lat: 37.7941, lng: -122.4078 }, // Chinatown
    ],
  },
  {
    id: 5,
    name: "David Wilson",
    status: "offline",
    location: "Depot",
    score: 92,
    // Start at Golden Gate Park, turn at Haight St, end at City Hall
    route: [
      { lat: 37.7694, lng: -122.4862 }, // Golden Gate Park
      { lat: 37.7705, lng: -122.4469 }, // Haight St
      { lat: 37.7793, lng: -122.4192 }, // City Hall
    ],
  },
].map((driver) => ({
  ...driver,
  position: driver.route[driver.route.length - 1], // Current location is the end of the route
}))

const containerStyle = {
  width: "100%",
  height: "400px",
}

const center = {
  lat: 37.7749, // San Francisco latitude
  lng: -122.4194, // San Francisco longitude
}

export default function MapPage() {
  const router = useRouter()

  // Use the useJsApiLoader hook to load the Google Maps script only once
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY!,
  })

  const handleDriverClick = (driverId: number) => {
    const driver = drivers.find((d) => d.id === driverId)
    if (driver) {
      router.push(`/driver/${driver.name.toLowerCase().replace(" ", "-")}`)
    }
  }

  return (
    <div className="p-2">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Map</h1>
        <p className="text-gray-600 mt-2">Track driver locations and routes in real-time</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Map Area */}
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MapPin className="h-5 w-5" />
              <span>Live Driver Locations</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="bg-gray-200 rounded-lg flex items-center justify-center relative overflow-hidden" style={{ height: 400 }}>
              {/* Only render the map when the Google Maps script is loaded */}
              {isLoaded && (
                <GoogleMap
                  mapContainerStyle={containerStyle}
                  center={center}
                  zoom={12}
                >
                  {/* Only show drivers who are active or on break */}
                  {drivers.filter(driver => driver.status === "active" || driver.status === "break").map((driver) => (
                    <React.Fragment key={driver.id}>
                      <Polyline
                        key={driver.id + "-route"}
                        path={driver.route}
                        options={{
                          strokeColor: "#4285F4",
                          strokeOpacity: 0.8,
                          strokeWeight: 4,
                        }}
                      />
                      <Marker
                        key={driver.id + "-marker"}
                        position={driver.position}
                        label={driver.name[0]}
                      />
                    </React.Fragment>
                  ))}
                </GoogleMap>
              )}
              <div className="absolute bottom-4 left-4 bg-white p-2 rounded shadow">
                <div className="flex items-center space-x-2 text-sm">
                  <Navigation className="h-4 w-4" />
                  <span>Real-time tracking active</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Drivers List */}
        <Card>
          <CardHeader>
            <CardTitle>Drivers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {drivers.map((driver) => (
                <div
                  key={driver.id}
                  className="p-3 border rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                  onClick={() => handleDriverClick(driver.id)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">{driver.name}</span>
                    <Badge
                      variant={
                        driver.status === "active" ? "default" : driver.status === "break" ? "secondary" : "outline"
                      }
                    >
                      {driver.status}
                    </Badge>
                  </div>
                  <div className="text-sm text-gray-600 mb-1">{driver.location}</div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">Safety Score</span>
                    <span className="text-sm font-semibold">{driver.score}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
