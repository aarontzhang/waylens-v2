"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Play, Calendar, User } from "lucide-react"
import { useRouter } from "next/navigation"

const VIDEO_SRC = "/1003272161328267264_8B500397_32768.mp4"; // Path to the uploaded video file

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
];

const videoEvents = [
  {
    id: 1,
    driver: "John Doe",
    event: "Hard Braking",
    time: "10:30 AM",
    date: "Today",
    thumbnail: "/placeholder.svg?height=120&width=200",
  },
  {
    id: 2,
    driver: "Sarah Johnson",
    event: "Speeding",
    time: "09:15 AM",
    date: "Today",
    thumbnail: "/placeholder.svg?height=120&width=200",
  },
  {
    id: 3,
    driver: "Mike Chen",
    event: "Near Miss",
    time: "08:45 AM",
    date: "Today",
    thumbnail: "/placeholder.svg?height=120&width=200",
  },
  {
    id: 4,
    driver: "Lisa Brown",
    event: "Sharp Turn",
    time: "04:20 PM",
    date: "Yesterday",
    thumbnail: "/placeholder.svg?height=120&width=200",
  },
  {
    id: 5,
    driver: "David Wilson",
    event: "Collision",
    time: "02:10 PM",
    date: "Yesterday",
    thumbnail: "/placeholder.svg?height=120&width=200",
  },
  {
    id: 6,
    driver: "John Doe",
    event: "Distracted Driving",
    time: "11:30 AM",
    date: "Yesterday",
    thumbnail: "/placeholder.svg?height=120&width=200",
  },
  {
    id: 7,
    driver: "Sarah Johnson",
    event: "Following Too Close",
    time: "09:00 AM",
    date: "2 days ago",
    thumbnail: "/placeholder.svg?height=120&width=200",
  },
  {
    id: 8,
    driver: "Mike Chen",
    event: "Lane Departure",
    time: "03:45 PM",
    date: "2 days ago",
    thumbnail: "/placeholder.svg?height=120&width=200",
  },
  {
    id: 9,
    driver: "Lisa Brown",
    event: "Hard Acceleration",
    time: "01:20 PM",
    date: "2 days ago",
    thumbnail: "/placeholder.svg?height=120&width=200",
  },
]

export default function VideosPage() {
  const router = useRouter()

  const handleVideoClick = (videoId: number) => {
    router.push(`/clip-review/${videoId}`)
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Videos</h1>
        <p className="text-gray-600 mt-2">Review all recorded safety events and incidents</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Events</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {videoEvents.map((video, idx) => (
              <div
                key={video.id}
                className="border rounded-lg overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() => handleVideoClick(video.id)}
              >
                <div className="relative bg-black aspect-video flex items-center justify-center">
                  {/* Use a different video file for each event, cycling if more events than files */}
                  <video
                    src={VIDEO_FILES[idx % VIDEO_FILES.length]}
                    className="w-full h-full object-cover"
                    controls={false}
                    muted
                    preload="metadata"
                    style={{ pointerEvents: 'none' }}
                  />
                  <Play className="h-12 w-12 text-white opacity-80 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
                  <div className="absolute top-2 right-2">
                    <Badge variant="secondary">{video.event}</Badge>
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <User className="h-4 w-4 text-gray-500" />
                    <span className="font-medium">{video.driver}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-500">
                    <Calendar className="h-4 w-4" />
                    <span>
                      {video.date} at {video.time}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
