"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Play, Pause, SkipBack, SkipForward, Volume2, Calendar, MapPin, User, AlertTriangle } from "lucide-react"
import { useState, use } from "react"

const eventData = {
  1: {
    driver: "John Doe",
    event: "Hard Braking",
    severity: "medium",
    date: "Today at 10:30 AM",
    location: "Main St & 5th Ave",
    description: "Driver applied brakes suddenly when vehicle ahead stopped unexpectedly",
    speed: "35 mph",
    gForce: "0.8g",
    weather: "Clear",
    recommendations: [
      "Maintain greater following distance",
      "Anticipate traffic patterns ahead",
      "Review defensive driving techniques",
    ],
  },
}

// List of available video files (copied from videos page)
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
];

export default function ClipReview({ params }: { params: Promise<{ id: string }> }) {
  // Unwrap the params Promise using React's use()
  const { id } = use(params);
  const [isPlaying, setIsPlaying] = useState(false)
  const eventId = Number.parseInt(id)
  const event = eventData[eventId as keyof typeof eventData] || eventData[1]

  // Use the id param to select the correct video file
  const VIDEO_SRC = VIDEO_FILES[(eventId - 1) % VIDEO_FILES.length];

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Clip Review</h1>
        <p className="text-gray-600 mt-2">Review safety event details and footage</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Video Player */}
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Event Footage</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-black rounded-lg aspect-video flex items-center justify-center relative">
              <video
                src={VIDEO_SRC}
                className="w-full h-full object-cover rounded-lg"
                controls
                autoPlay
              />
            </div>
          </CardContent>
        </Card>

        {/* Event Details */}
        <Card>
          <CardHeader>
            <CardTitle>Event Details</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <Badge
                  variant={
                    event.severity === "high" ? "destructive" : event.severity === "medium" ? "default" : "secondary"
                  }
                  className="mb-2"
                >
                  {event.event}
                </Badge>
                <p className="text-sm text-gray-600">{event.description}</p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <User className="h-4 w-4 text-gray-500" />
                  <span className="text-sm">{event.driver}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4 text-gray-500" />
                  <span className="text-sm">{event.date}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-gray-500" />
                  <span className="text-sm">{event.location}</span>
                </div>
              </div>

              <div className="border-t pt-4">
                <h4 className="font-semibold mb-2">Event Metrics</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Speed:</span>
                    <span>{event.speed}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">G-Force:</span>
                    <span>{event.gForce}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Weather:</span>
                    <span>{event.weather}</span>
                  </div>
                </div>
              </div>

              <div className="border-t pt-4">
                <h4 className="font-semibold mb-2 flex items-center space-x-2">
                  <AlertTriangle className="h-4 w-4" />
                  <span>Recommendations</span>
                </h4>
                <ul className="space-y-1 text-sm">
                  {event.recommendations.map((rec, index) => (
                    <li key={index} className="text-gray-600">
                      • {rec}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex space-x-2 pt-4">
                <Button size="sm" className="flex-1">
                  Mark Reviewed
                </Button>
                <Button size="sm" variant="outline" className="flex-1">
                  Flag Issue
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
