"use client"

import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertTriangle, TrendingUp, Users, Clock } from "lucide-react"

const safetyRankings = [
  { name: "Sarah Johnson", score: 98, trend: "up" },
  { name: "Mike Chen", score: 95, trend: "up" },
  { name: "David Wilson", score: 92, trend: "stable" },
  { name: "Lisa Brown", score: 88, trend: "down" },
  { name: "John Doe", score: 85, trend: "down" },
]

const collisions = [
  { id: 1, driver: "John Doe", type: "Near Miss", time: "2 hours ago", severity: "medium" },
  { id: 2, driver: "Lisa Brown", type: "Hard Braking", time: "4 hours ago", severity: "low" },
  { id: 3, driver: "Mike Chen", type: "Collision", time: "1 day ago", severity: "high" },
]

export default function SafetyCenter() {
  const router = useRouter()

  const handleReviewClick = (collisionId: number) => {
    router.push(`/clip-review/${collisionId}`)
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Safety Center</h1>
        <p className="text-gray-600 mt-2">Monitor all driver activity and safety metrics</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Safety Rankings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5" />
              <span>Safety Rankings</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {safetyRankings.map((driver, index) => (
                <div key={driver.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <span className="font-semibold text-gray-600">#{index + 1}</span>
                    <span className="font-medium">{driver.name}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant={driver.score >= 90 ? "default" : "secondary"}>{driver.score}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Driver Stats */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Users className="h-5 w-5" />
              <span>Driver Stats</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="text-center p-6 bg-blue-50 rounded-lg">
                <div className="text-3xl font-bold text-blue-600">24</div>
                <div className="text-sm text-gray-600">Active Drivers</div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">18</div>
                  <div className="text-xs text-gray-600">Safe Drivers</div>
                </div>
                <div className="text-center p-4 bg-yellow-50 rounded-lg">
                  <div className="text-2xl font-bold text-yellow-600">6</div>
                  <div className="text-xs text-gray-600">At Risk</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Additional Stats */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="h-5 w-5" />
              <span>Today's Summary</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Miles Driven</span>
                <span className="font-semibold">2,847</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Events Recorded</span>
                <span className="font-semibold">12</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Avg Safety Score</span>
                <span className="font-semibold">91.6</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Collisions Section */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <AlertTriangle className="h-5 w-5" />
            <span>Recent Collisions & Events</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {collisions.map((collision) => (
              <div key={collision.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-4">
                  <Badge
                    variant={
                      collision.severity === "high"
                        ? "destructive"
                        : collision.severity === "medium"
                          ? "default"
                          : "secondary"
                    }
                  >
                    {collision.type}
                  </Badge>
                  <span className="font-medium">{collision.driver}</span>
                  <span className="text-gray-500 text-sm">{collision.time}</span>
                </div>
                <Button variant="outline" size="sm" onClick={() => handleReviewClick(collision.id)}>
                  Review
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
