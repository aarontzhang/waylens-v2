"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { AlertTriangle, ChevronRight } from "lucide-react"
import { useState, useEffect } from "react"

// Mock data for high priority events - matching the notification center data
const mockHighPriorityEvents = [
  { id: 1, type: "Collision", driver: "Mike Chen", severity: "high" },
  { id: 2, type: "Near Miss", driver: "John Doe", severity: "high" },
  { id: 3, type: "Driver Alert", driver: "John Doe", severity: "high" },
]

export function HighPriorityBanner() {
  const router = useRouter()
  const [highPriorityCount, setHighPriorityCount] = useState(0)

  useEffect(() => {
    // Simulate checking for high priority events
    // In a real app, this would be an API call
    setHighPriorityCount(mockHighPriorityEvents.length)
  }, [])

  if (highPriorityCount === 0) {
    return null
  }

  return (
    <div className="bg-red-50 border-b border-red-200">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-2">
          <div className="flex items-center space-x-2">
            <AlertTriangle className="h-4 w-4 text-red-600" />
            <span className="text-red-800 text-sm font-medium">
              {highPriorityCount} high-priority event{highPriorityCount > 1 ? 's' : ''} require{highPriorityCount > 1 ? '' : 's'} immediate review
            </span>
          </div>
          <button 
            onClick={() => router.push('/notifications')}
            className="text-red-700 border border-red-300 bg-white hover:bg-red-50 hover:border-red-400 text-xs h-7 px-3 rounded"
          >
            Review Now <ChevronRight className="h-3 w-3 ml-1 inline" />
          </button>
        </div>
      </div>
    </div>
  )
} 