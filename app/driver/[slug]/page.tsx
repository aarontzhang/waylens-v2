"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { TrendingUp, Phone, Mail, User, Award, AlertCircle, ChevronRight, Clock, Target, BarChart3, Car, Shield, AlertTriangle } from "lucide-react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { use } from "react"
import { useRouter } from "next/navigation"

// Event types and their icons for detailed performance breakdown
const eventTypes = [
  { key: "hardBraking", label: "Hard Braking", icon: Car, color: "text-orange-600", description: "Sudden deceleration events" },
  { key: "stopSignViolation", label: "Stop Sign Violation", icon: AlertTriangle, color: "text-red-600", description: "Failure to stop at stop signs" },
  { key: "seatbeltViolation", label: "Seatbelt Violation", icon: Shield, color: "text-amber-600", description: "Not wearing seatbelt properly" },
  { key: "cellPhoneViolation", label: "Cell Phone Violation", icon: Phone, color: "text-red-600", description: "Using phone while driving" },
  { key: "speeding", label: "Speeding", icon: Car, color: "text-yellow-600", description: "Exceeding speed limits" },
  { key: "laneDeparture", label: "Lane Departure", icon: Car, color: "text-blue-600", description: "Unintentional lane changes" },
  { key: "closeFollowing", label: "Close Following", icon: Car, color: "text-purple-600", description: "Following too closely" },
  { key: "distractedDriving", label: "Distracted Driving", icon: AlertTriangle, color: "text-red-600", description: "General distracted behavior" },
]

// Mock data for all drivers with detailed event scores (from scoreboard)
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

// Generate realistic historical score data for each driver
const generateDriverScoreHistory = (driver: typeof allDrivers[0]) => {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
  const currentScore = driver.score
  
  // Generate realistic trend based on driver's current score and trend direction
  let baseScore: number
  let trend: number
  
  if (driver.trend === "up") {
    // For improving drivers, start lower and trend up
    baseScore = Math.max(currentScore - 8, 60)
    trend = (currentScore - baseScore) / (months.length - 1)
  } else if (driver.trend === "down") {
    // For declining drivers, start higher and trend down
    baseScore = Math.min(currentScore + 8, 95)
    trend = (currentScore - baseScore) / (months.length - 1)
  } else {
    // For stable drivers, small variations around current score
    baseScore = currentScore
    trend = 0
  }
  
  // Add some realistic month-to-month variation
  const variation = Math.max(2, Math.floor(currentScore * 0.05)) // 5% variation
  
  return months.map((month, index) => {
    let monthScore: number
    
    if (driver.trend === "stable") {
      // Stable drivers have small random variations
      monthScore = baseScore + (Math.random() - 0.5) * variation
    } else {
      // Trending drivers follow the trend with some variation
      monthScore = baseScore + (trend * index) + (Math.random() - 0.5) * variation
    }
    
    // Ensure the last month (Jun) matches the current score exactly
    if (index === months.length - 1) {
      monthScore = currentScore
    }
    
    // Clamp scores to realistic range (45-100)
    monthScore = Math.max(45, Math.min(100, Math.round(monthScore)))
    
    return { date: month, score: monthScore }
  })
}

export default function DriverProfile({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const router = useRouter()
  const driverName = slug.replace("-", " ").replace(/\b\w/g, (l) => l.toUpperCase())

  // Find the specific driver data from the scoreboard
  const driver = allDrivers.find(d => 
    d.name.toLowerCase().replace(' ', '-') === slug
  ) || allDrivers[0] // Fallback to first driver if not found

  // Generate personalized insights based on driver performance
  const generateInsights = (driver: typeof allDrivers[0]) => {
    const insights = []
    
    // Overall performance insight
    if (driver.score >= 90) {
      insights.push("Excellent safety performance - maintaining high standards across all metrics")
    } else if (driver.score >= 80) {
      insights.push("Good safety performance with room for improvement in specific areas")
    } else if (driver.score >= 70) {
      insights.push("Safety performance needs attention - focus on improving critical areas")
    } else {
      insights.push("Critical safety concerns - immediate action required across multiple areas")
    }



    // Trend insight
    if (driver.trend === "up") {
      insights.push("Performance is improving - keep up the good work and maintain momentum")
    } else if (driver.trend === "down") {
      insights.push("Performance has declined - review recent events and adjust driving habits")
    }

    // Event frequency insight
    if (driver.totalEvents > 10) {
      insights.push("High event frequency suggests need for defensive driving techniques")
    } else if (driver.totalEvents < 5) {
      insights.push("Low event frequency indicates good driving awareness and habits")
    }

    return insights
  }

  // Generate personalized safety actions based on performance
  const generateSafetyActions = (driver: typeof allDrivers[0]) => {
    const actions: Array<{
      title: string
      description: string
      priority: "high" | "medium" | "low"
      dueDate: string
      status: "pending" | "completed"
      eventType: string
    }> = []
    
    // Check each event type and create actions for low scores
    eventTypes.forEach(event => {
      const score = driver[event.key as keyof typeof driver] as number
      if (score < 70) {
        actions.push({
          title: `Improve ${event.label}`,
          description: `Focus on ${event.description.toLowerCase()} to raise score from ${score} to target of 85+`,
          priority: "high",
          dueDate: "2024-01-15",
          status: "pending",
          eventType: event.key
        })
      } else if (score < 85) {
        actions.push({
          title: `Enhance ${event.label}`,
          description: `Refine ${event.description.toLowerCase()} to achieve excellent performance`,
          priority: "medium",
          dueDate: "2024-01-20",
          status: "pending",
          eventType: event.key
        })
      }
    })

    // Add general improvement actions
    if (driver.score < 80) {
      actions.push({
        title: "Defensive Driving Course",
        description: "Complete comprehensive defensive driving training to improve overall safety awareness",
        priority: "high",
        dueDate: "2024-01-10",
        status: "pending",
        eventType: "general"
      })
    }

    if (driver.criticalEvents > 0) {
      actions.push({
        title: "Critical Event Review",
        description: "Schedule one-on-one coaching session to review critical events and prevention strategies",
        priority: "high",
        dueDate: "2024-01-12",
        status: "pending",
        eventType: "general"
      })
    }

    // Add some completed actions for demonstration
    if (driver.score >= 85) {
      actions.push({
        title: "Safety Training Completed",
        description: "Basic safety training has been completed successfully",
        priority: "low",
        dueDate: "2024-01-05",
        status: "completed",
        eventType: "general"
      })
    }

    return actions
  }

  const insights = generateInsights(driver)
  const safetyActions = generateSafetyActions(driver)
  const pendingActions = safetyActions.filter(a => a.status === "pending").length
  const completedActions = safetyActions.filter(a => a.status === "completed").length



  return (
    <div className="p-6 bg-slate-50 min-h-screen">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-slate-900 mb-2">Driver Profile</h1>
        <p className="text-slate-600">Detailed safety information for {driver.name}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Driver Info & Stats */}
        <Card className="lg:col-span-2 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="pb-6">
            <CardTitle className="flex items-center justify-between text-lg">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-slate-100 rounded-lg">
                  <User className="h-5 w-5 text-slate-600" />
                </div>
                <span>Driver Information</span>
                <Badge variant="default" className="text-xs px-2 py-1">
                  {driver.isOutlier ? "Outlier" : "Active"}
                </Badge>
              </div>
              <Button variant="ghost" size="sm" onClick={() => router.push('/driver-scoreboard')} className="text-slate-600 hover:text-slate-900 hover:bg-slate-100 px-3 py-2">
                Scoreboard <ChevronRight className="h-4 w-4 ml-2" />
              </Button>
            </CardTitle>
            <p className="text-slate-500 text-sm">Personal details and current safety status</p>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-6">
              {/* Driver Header */}
              <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg bg-white">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center">
                    <span className="text-xl font-bold text-slate-600">
                      {driver.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-slate-900">{driver.name}</h2>
                    <div className="flex items-center space-x-4 text-slate-600 mt-1">
                      <span className="text-sm bg-slate-100 px-3 py-1 rounded-full">{driver.group}</span>
                      <div className="flex items-center space-x-2 text-sm">
                        <span className={`${
                          driver.trend === "up" ? "text-green-600" : 
                          driver.trend === "down" ? "text-red-600" : "text-slate-600"
                        }`}>
                          {driver.improvement || driver.regression || "0"}
                        </span>
                        {driver.trend === "up" ? (
                          <TrendingUp className="h-4 w-4 text-green-600" />
                        ) : driver.trend === "down" ? (
                          <TrendingUp className="h-4 w-4 text-red-600 rotate-180" />
                        ) : (
                          <div className="w-4 h-4 bg-slate-300 rounded-full"></div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`text-3xl font-bold ${
                    driver.score >= 90 ? "text-green-600" :
                    driver.score >= 80 ? "text-blue-600" :
                    driver.score >= 70 ? "text-yellow-600" : "text-red-600"
                  }`}>
                    {driver.score}
                  </div>
                  <div className="text-sm text-slate-600">Safety Score</div>
                  <div className="text-xs text-slate-500 mt-1">
                    {driver.totalEvents} events • {driver.criticalEvents} critical
                  </div>
                </div>
              </div>

              {/* Driver Score Chart */}
              <div>
                <h3 className="font-medium text-slate-900 mb-3 flex items-center text-base">
                  <div className="p-1.5 bg-slate-100 rounded-md mr-2">
                    <BarChart3 className="h-4 w-4 text-slate-600" />
                  </div>
                  Safety Score Trend
                </h3>
                <div className="p-4 border border-slate-200 rounded-lg bg-white">
                  <div className="h-48">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={generateDriverScoreHistory(driver)}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                        <XAxis dataKey="date" stroke="#64748b" fontSize={12} />
                        <YAxis domain={[45, 100]} stroke="#64748b" fontSize={12} />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'white', 
                            border: '1px solid #e2e8f0',
                            borderRadius: '8px'
                          }} 
                        />
                        <Line
                          type="monotone"
                          dataKey="score"
                          stroke="#3b82f6"
                          strokeWidth={3}
                          dot={{ fill: "#3b82f6", strokeWidth: 2, r: 4 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              {/* Performance Breakdown - Improved alignment and structure */}
              <div className="mt-6">
                <h3 className="font-medium text-slate-900 mb-3 flex items-center text-base">
                  <div className="p-1.5 bg-slate-100 rounded-md mr-2">
                    <BarChart3 className="h-4 w-4 text-slate-600" />
                  </div>
                  Performance Breakdown
                </h3>
                {/* Structured grid with perfect alignment for icons, labels, and scores */}
                <div className="bg-white border border-slate-200 rounded-lg p-6">
                  <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-8 justify-items-center">
                  {eventTypes.map((event) => {
                    const score = driver[event.key as keyof typeof driver] as number
                    
                    return (
                      <div 
                        key={event.key} 
                        className="flex flex-col items-center justify-start space-y-4 min-w-[100px] sm:min-w-[120px] lg:min-w-[140px]"
                      >
                        {/* Icon Container - Fixed size for perfect alignment */}
                        <div className="w-14 h-14 flex items-center justify-center bg-slate-50 rounded-xl border-2 border-slate-200 shadow-sm">
                          <event.icon className={`h-7 w-7 ${event.color}`} />
                        </div>
                        
                        {/* Label - Centered with consistent width and height */}
                        <div className="w-full text-center h-8 flex items-center justify-center">
                          <span className="text-xs text-slate-600 leading-tight font-medium px-1">
                            {event.label}
                          </span>
                        </div>
                        
                        {/* Score Badge - Centered below label with consistent sizing */}
                        <div className="w-full flex justify-center">
                          <Badge 
                            variant="outline"
                            className={`text-sm px-4 py-2 font-bold border-2 min-w-[60px] justify-center ${
                              score >= 90 ? "bg-green-50 text-green-700 border-green-300" :
                              score >= 70 ? "bg-yellow-50 text-yellow-700 border-yellow-300" :
                              "bg-red-50 text-red-700 border-red-300"
                            }`}
                          >
                            {score}
                          </Badge>
                        </div>
                      </div>
                    )
                  })}
                  </div>
                </div>
              </div>

              {/* Safety Actions */}
              <div>
                <h3 className="font-medium text-slate-900 mb-3 flex items-center text-base">
                  <div className="p-1.5 bg-slate-100 rounded-md mr-2">
                    <Target className="h-4 w-4 text-slate-600" />
                  </div>
                  Safety Actions ({pendingActions} pending)
                </h3>
                <div className="space-y-2">
                  {safetyActions.map((action, index) => (
                    <div 
                      key={index} 
                      className="flex items-center justify-between p-3 border border-slate-200 bg-white rounded-lg hover:bg-slate-50 transition-all duration-200"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="p-1.5 bg-slate-100 rounded-md">
                          <Target className="h-4 w-4 text-slate-600" />
                        </div>
                        <div>
                          <span className="font-medium text-slate-900 text-sm">{action.title}</span>
                          <span className="text-slate-500 text-xs block">{action.description}</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge
                          variant={
                            action.priority === "high" ? "destructive" :
                            action.priority === "medium" ? "default" : "secondary"
                          }
                          className="text-xs px-2 py-1"
                        >
                          {action.priority}
                        </Badge>
                        <Button size="sm" variant="outline" className="text-xs">
                          {action.status === "completed" ? "Completed" : "Start"}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>


            </div>
          </CardContent>
        </Card>

        {/* Insights & Recent Activity */}
        <Card className="border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="pb-6">
            <CardTitle className="flex items-center space-x-3 text-lg">
              <div className="p-2 bg-slate-100 rounded-lg">
                <TrendingUp className="h-5 w-5 text-slate-600" />
              </div>
              <span>Insights & Activity</span>
            </CardTitle>
            <p className="text-slate-500 text-sm">Performance insights and recent events</p>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-5">
              {/* Key Insights */}
              <div>
                <h3 className="font-medium text-slate-900 mb-3 flex items-center text-base">
                  <div className="p-1.5 bg-slate-100 rounded-md mr-2">
                    <Award className="h-4 w-4 text-slate-600" />
                  </div>
                  Key Insights
                </h3>
                <div className="space-y-2">
                  {insights.map((insight, index) => (
                    <div key={index} className="flex items-start space-x-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                      <TrendingUp className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-blue-800">{insight}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Performance Summary */}
              <div className="pt-3 border-t border-slate-200">
                <h3 className="font-medium text-slate-900 mb-3 flex items-center text-base">
                  <div className="p-1.5 bg-slate-100 rounded-md mr-2">
                    <Clock className="h-4 w-4 text-slate-600" />
                  </div>
                  Performance Summary
                </h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-2 bg-green-50 border border-green-200 rounded-lg">
                    <span className="text-sm font-medium text-green-800">Overall Score</span>
                    <Badge variant="outline" className="text-xs border-green-300 text-green-700 bg-green-50 px-2 py-1">
                      {driver.score}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-blue-50 border border-blue-200 rounded-lg">
                    <span className="text-sm font-medium text-blue-800">Total Events</span>
                    <Badge variant="outline" className="text-xs border-blue-300 text-blue-700 bg-blue-50 px-2 py-1">
                      {driver.totalEvents}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-orange-50 border border-orange-200 rounded-lg">
                    <span className="text-sm font-medium text-orange-800">Critical Events</span>
                    <Badge variant="outline" className="text-xs border-orange-300 text-orange-700 bg-orange-50 px-2 py-1">
                      {driver.criticalEvents}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-purple-50 border border-purple-200 rounded-lg">
                    <span className="text-sm font-medium text-purple-800">Last Event</span>
                    <Badge variant="outline" className="text-xs border-purple-300 text-purple-700 bg-purple-50 px-2 py-1">
                      {driver.lastEvent}
                    </Badge>
                  </div>
                </div>
              </div>



              {/* Summary Alert */}
              {pendingActions > 0 && (
                <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="p-1.5 bg-amber-100 rounded-md">
                      <Target className="h-4 w-4 text-amber-600" />
                    </div>
                    <span className="text-sm font-medium text-amber-800">
                      {pendingActions} safety actions require attention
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
