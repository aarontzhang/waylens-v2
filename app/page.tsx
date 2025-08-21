"use client"

import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AlertTriangle, TrendingUp, TrendingDown, Users, Video, Award, AlertCircle, BarChart3, Brain, Phone, Car, Shield, ChevronRight, Eye, EyeOff, Calendar, MapPin } from "lucide-react"
import { useState, useEffect } from "react"

// Data for different time periods and groups
const dataSets: Record<string, Record<string, {
  collisionEvents: Array<{
    id: number
    driver: string
    type: string
    time: string
    severity: string
    unread: boolean
    videoUrl: string
  }>
  topDrivers: Array<{
    name: string
    score: number
    trend: string
    improvement: string
    isOutlier: boolean
  }>
  bottomDrivers: Array<{
    name: string
    score: number
    trend: string
    regression?: string
    improvement?: string
    isOutlier: boolean
  }>
  safetyTrends: Array<{
    eventType: string
    riskLevel: string
    currentWeek: number
    previousWeek: number
    change: string
    trend: string
    icon: any
    isOutlier: boolean
  }>
  coachingAnalysis: Array<{
    eventType: string
    alarmCount: number
    eventCount: number
    effectiveness: number
    trend: string
    icon: any
    isOutlier: boolean
  }>
}>> = {
  "24h": {
    "all": {
      collisionEvents: [
        { id: 1, driver: "John Doe", type: "Hard Braking", time: "2 hours ago", severity: "medium", unread: true, videoUrl: "/1001559000946475008_8B300192_32768.mp4" },
        { id: 2, driver: "Sarah Johnson", type: "Speeding", time: "4 hours ago", severity: "low", unread: true, videoUrl: "/1003272161328267264_8B500397_32768.mp4" },
        { id: 3, driver: "Mike Chen", type: "Near Miss", time: "6 hours ago", severity: "high", unread: false, videoUrl: "/1006169454293442560_2B2CJL3A_32.mp4" },
      ],
      topDrivers: [
        { name: "Sarah Johnson", score: 95, trend: "up", improvement: "+3", isOutlier: true },
        { name: "Mike Chen", score: 92, trend: "up", improvement: "+2", isOutlier: false },
        { name: "David Wilson", score: 88, trend: "stable", improvement: "0", isOutlier: false },
      ],
      bottomDrivers: [
        { name: "John Doe", score: 65, trend: "down", regression: "-5", isOutlier: true },
        { name: "Lisa Brown", score: 72, trend: "down", regression: "-2", isOutlier: false },
      ],
      safetyTrends: [
        { eventType: "Cell Phone Use", riskLevel: "critical", currentWeek: 12, previousWeek: 8, change: "+50.0%", trend: "up", icon: Phone, isOutlier: true },
        { eventType: "Hard Braking", riskLevel: "medium", currentWeek: 25, previousWeek: 30, change: "-16.7%", trend: "down", icon: Car, isOutlier: false },
      ],
      coachingAnalysis: [
        { eventType: "Cell Phone Use", alarmCount: 15, eventCount: 3, effectiveness: 80, trend: "up", icon: Phone, isOutlier: true },
        { eventType: "Hard Braking", alarmCount: 28, eventCount: 8, effectiveness: 71, trend: "up", icon: Car, isOutlier: false },
      ]
    },
    "group1": {
      collisionEvents: [
        { id: 1, driver: "Alex Thompson", type: "Lane Departure", time: "1 hour ago", severity: "medium", unread: true, videoUrl: "/1001559000946475008_8B300192_32768.mp4" },
        { id: 2, driver: "Emma Davis", type: "Hard Braking", time: "3 hours ago", severity: "medium", unread: true, videoUrl: "/1003272161328267264_8B500397_32768.mp4" },
      ],
      topDrivers: [
        { name: "Alex Thompson", score: 96, trend: "up", improvement: "+4", isOutlier: true },
        { name: "Emma Davis", score: 94, trend: "up", improvement: "+1", isOutlier: false },
        { name: "Ryan Miller", score: 91, trend: "stable", improvement: "0", isOutlier: false },
      ],
      bottomDrivers: [
        { name: "Chris Wilson", score: 68, trend: "down", regression: "-3", isOutlier: true },
        { name: "Jessica Lee", score: 75, trend: "down", regression: "-1", isOutlier: false },
      ],
      safetyTrends: [
        { eventType: "Lane Departure", riskLevel: "high", currentWeek: 8, previousWeek: 5, change: "+60.0%", trend: "up", icon: Car, isOutlier: true },
        { eventType: "Hard Braking", riskLevel: "medium", currentWeek: 18, previousWeek: 22, change: "-18.2%", trend: "down", icon: Car, isOutlier: false },
      ],
      coachingAnalysis: [
        { eventType: "Lane Departure", alarmCount: 12, eventCount: 2, effectiveness: 83, trend: "up", icon: Car, isOutlier: true },
        { eventType: "Hard Braking", alarmCount: 22, eventCount: 6, effectiveness: 73, trend: "up", icon: Car, isOutlier: false },
      ]
    },
    "group2": {
      collisionEvents: [
        { id: 1, driver: "Maria Garcia", type: "Speeding", time: "2 hours ago", severity: "low", unread: true, videoUrl: "/1001559000946475008_8B300192_32768.mp4" },
        { id: 2, driver: "Carlos Rodriguez", type: "Near Miss", time: "5 hours ago", severity: "high", unread: true, videoUrl: "/1003272161328267264_8B500397_32768.mp4" },
      ],
      topDrivers: [
        { name: "Maria Garcia", score: 97, trend: "up", improvement: "+5", isOutlier: true },
        { name: "Carlos Rodriguez", score: 93, trend: "up", improvement: "+2", isOutlier: false },
        { name: "Ana Martinez", score: 89, trend: "stable", improvement: "0", isOutlier: false },
      ],
      bottomDrivers: [
        { name: "Luis Hernandez", score: 62, trend: "down", regression: "-4", isOutlier: true },
        { name: "Sofia Torres", score: 78, trend: "down", regression: "-2", isOutlier: false },
      ],
      safetyTrends: [
        { eventType: "Speeding", riskLevel: "medium", currentWeek: 15, previousWeek: 10, change: "+50.0%", trend: "up", icon: Car, isOutlier: true },
        { eventType: "Near Miss", riskLevel: "high", currentWeek: 6, previousWeek: 8, change: "-25.0%", trend: "down", icon: Car, isOutlier: false },
      ],
      coachingAnalysis: [
        { eventType: "Speeding", alarmCount: 18, eventCount: 4, effectiveness: 78, trend: "up", icon: Car, isOutlier: true },
        { eventType: "Near Miss", alarmCount: 10, eventCount: 2, effectiveness: 80, trend: "up", icon: Car, isOutlier: false },
      ]
    },
    "group3": {
      collisionEvents: [
        { id: 1, driver: "James Wilson", type: "Collision", time: "1 hour ago", severity: "high", unread: true, videoUrl: "/1001559000946475008_8B300192_32768.mp4" },
        { id: 2, driver: "Jennifer Brown", type: "Hard Braking", time: "4 hours ago", severity: "medium", unread: true, videoUrl: "/1003272161328267264_8B500397_32768.mp4" },
      ],
      topDrivers: [
        { name: "James Wilson", score: 94, trend: "up", improvement: "+3", isOutlier: true },
        { name: "Jennifer Brown", score: 90, trend: "up", improvement: "+1", isOutlier: false },
        { name: "Michael Taylor", score: 87, trend: "stable", improvement: "0", isOutlier: false },
      ],
      bottomDrivers: [
        { name: "Robert Johnson", score: 58, trend: "down", regression: "-6", isOutlier: true },
        { name: "Amanda White", score: 71, trend: "down", regression: "-3", isOutlier: false },
      ],
      safetyTrends: [
        { eventType: "Collision", riskLevel: "critical", currentWeek: 3, previousWeek: 1, change: "+200.0%", trend: "up", icon: Car, isOutlier: true },
        { eventType: "Hard Braking", riskLevel: "medium", currentWeek: 20, previousWeek: 25, change: "-20.0%", trend: "down", icon: Car, isOutlier: false },
      ],
      coachingAnalysis: [
        { eventType: "Collision", alarmCount: 8, eventCount: 1, effectiveness: 88, trend: "up", icon: Car, isOutlier: true },
        { eventType: "Hard Braking", alarmCount: 25, eventCount: 7, effectiveness: 72, trend: "up", icon: Car, isOutlier: false },
      ]
    },
    "group4": {
      collisionEvents: [
        { id: 1, driver: "David Kim", type: "Distracted Driving", time: "2 hours ago", severity: "high", unread: true, videoUrl: "/1001559000946475008_8B300192_32768.mp4" },
        { id: 2, driver: "Lisa Park", type: "Lane Departure", time: "6 hours ago", severity: "medium", unread: true, videoUrl: "/1003272161328267264_8B500397_32768.mp4" },
      ],
      topDrivers: [
        { name: "David Kim", score: 98, trend: "up", improvement: "+6", isOutlier: true },
        { name: "Lisa Park", score: 92, trend: "up", improvement: "+2", isOutlier: false },
        { name: "Kevin Chen", score: 88, trend: "stable", improvement: "0", isOutlier: false },
      ],
      bottomDrivers: [
        { name: "Steve Wong", score: 55, trend: "down", regression: "-7", isOutlier: true },
        { name: "Grace Lee", score: 69, trend: "down", regression: "-4", isOutlier: false },
      ],
      safetyTrends: [
        { eventType: "Distracted Driving", riskLevel: "high", currentWeek: 10, previousWeek: 6, change: "+66.7%", trend: "up", icon: Phone, isOutlier: true },
        { eventType: "Lane Departure", riskLevel: "medium", currentWeek: 14, previousWeek: 18, change: "-22.2%", trend: "down", icon: Car, isOutlier: false },
      ],
      coachingAnalysis: [
        { eventType: "Distracted Driving", alarmCount: 14, eventCount: 3, effectiveness: 79, trend: "up", icon: Phone, isOutlier: true },
        { eventType: "Lane Departure", alarmCount: 20, eventCount: 5, effectiveness: 75, trend: "up", icon: Car, isOutlier: false },
      ]
    },
    "group5": {
      collisionEvents: [
        { id: 1, driver: "Tom Anderson", type: "Seatbelt Violation", time: "3 hours ago", severity: "medium", unread: true, videoUrl: "/1001559000946475008_8B300192_32768.mp4" },
        { id: 2, driver: "Rachel Green", type: "Close Following", time: "7 hours ago", severity: "high", unread: true, videoUrl: "/1003272161328267264_8B500397_32768.mp4" },
      ],
      topDrivers: [
        { name: "Tom Anderson", score: 95, trend: "up", improvement: "+4", isOutlier: true },
        { name: "Rachel Green", score: 91, trend: "up", improvement: "+1", isOutlier: false },
        { name: "Mark Johnson", score: 86, trend: "stable", improvement: "0", isOutlier: false },
      ],
      bottomDrivers: [
        { name: "Paul Smith", score: 61, trend: "down", regression: "-5", isOutlier: true },
        { name: "Sarah Wilson", score: 73, trend: "down", regression: "-2", isOutlier: false },
      ],
      safetyTrends: [
        { eventType: "Seatbelt Violation", riskLevel: "medium", currentWeek: 12, previousWeek: 8, change: "+50.0%", trend: "up", icon: Shield, isOutlier: true },
        { eventType: "Close Following", riskLevel: "high", currentWeek: 8, previousWeek: 12, change: "-33.3%", trend: "down", icon: Car, isOutlier: false },
      ],
      coachingAnalysis: [
        { eventType: "Seatbelt Violation", alarmCount: 16, eventCount: 3, effectiveness: 81, trend: "up", icon: Shield, isOutlier: true },
        { eventType: "Close Following", alarmCount: 12, eventCount: 2, effectiveness: 83, trend: "up", icon: Car, isOutlier: false },
      ]
    }
  },
  "7d": {
    // Default data for 7 days - using the original data
    "all": {
      collisionEvents: [
        { id: 3, driver: "Mike Chen", type: "Collision", time: "1 day ago", severity: "high", unread: true, videoUrl: "/1006169454293442560_2B2CJL3A_32.mp4" },
        { id: 1, driver: "John Doe", type: "Near Miss", time: "2 hours ago", severity: "high", unread: true, videoUrl: "/1001559000946475008_8B300192_32768.mp4" },
        { id: 2, driver: "Lisa Brown", type: "Hard Braking", time: "4 hours ago", severity: "medium", unread: true, videoUrl: "/1003272161328267264_8B500397_32768.mp4" },
        { id: 4, driver: "Sarah Johnson", type: "Lane Departure", time: "2 days ago", severity: "medium", unread: false, videoUrl: "/1006178978911903744_2B306JT1_32.mp4" },
        { id: 5, driver: "David Wilson", type: "Speeding", time: "3 days ago", severity: "low", unread: false, videoUrl: "/1008479659983257600_2B3051Y6_32.mp4" },
      ],
      topDrivers: [
        { name: "Sarah Johnson", score: 98, trend: "up", improvement: "+5", isOutlier: true },
        { name: "Mike Chen", score: 95, trend: "up", improvement: "+3", isOutlier: false },
        { name: "David Wilson", score: 92, trend: "stable", improvement: "0", isOutlier: false },
        { name: "Emily Davis", score: 90, trend: "up", improvement: "+2", isOutlier: false },
        { name: "James Miller", score: 88, trend: "down", improvement: "-1", isOutlier: false },
      ],
      bottomDrivers: [
        { name: "John Doe", score: 45, trend: "down", regression: "-8", isOutlier: true },
        { name: "Lisa Brown", score: 52, trend: "down", regression: "-5", isOutlier: true },
        { name: "Michael Taylor", score: 58, trend: "down", regression: "-3", isOutlier: false },
        { name: "Christopher Lee", score: 62, trend: "up", improvement: "+2", isOutlier: false },
        { name: "Daniel Wilson", score: 65, trend: "stable", improvement: "0", isOutlier: false },
      ],
      safetyTrends: [
        { eventType: "Cell Phone Use", riskLevel: "critical", currentWeek: 45, previousWeek: 32, change: "+40.6%", trend: "up", icon: Phone, isOutlier: true },
        { eventType: "Close Following", riskLevel: "high", currentWeek: 28, previousWeek: 35, change: "-20.0%", trend: "down", icon: Car, isOutlier: false },
        { eventType: "Seatbelt Violation", riskLevel: "medium", currentWeek: 15, previousWeek: 12, change: "+25.0%", trend: "up", icon: Shield, isOutlier: true },
      ],
      coachingAnalysis: [
        { eventType: "Cell Phone Use", alarmCount: 32, eventCount: 8, effectiveness: 75, trend: "up", icon: Phone, isOutlier: true },
        { eventType: "Close Following", alarmCount: 45, eventCount: 12, effectiveness: 73, trend: "up", icon: Car, isOutlier: true },
        { eventType: "Seatbelt Violation", alarmCount: 18, eventCount: 6, effectiveness: 67, trend: "down", icon: Shield, isOutlier: false },
      ]
    }
  },
  "30d": {
    "all": {
      collisionEvents: [
        { id: 1, driver: "Robert Smith", type: "Hard Braking", time: "1 week ago", severity: "medium", unread: true, videoUrl: "/1001559000946475008_8B300192_32768.mp4" },
        { id: 2, driver: "Jennifer Lee", type: "Speeding", time: "2 weeks ago", severity: "low", unread: true, videoUrl: "/1003272161328267264_8B500397_32768.mp4" },
        { id: 3, driver: "Thomas Brown", type: "Near Miss", time: "3 weeks ago", severity: "high", unread: false, videoUrl: "/1006169454293442560_2B2CJL3A_32.mp4" },
        { id: 4, driver: "William Davis", type: "Lane Departure", time: "1 week ago", severity: "medium", unread: true, videoUrl: "/1006178978911903744_2B306JT1_32.mp4" },
        { id: 5, driver: "Patricia Wilson", type: "Hard Braking", time: "2 weeks ago", severity: "medium", unread: false, videoUrl: "/1008479659983257600_2B3051Y6_32.mp4" },
        { id: 6, driver: "Michael Johnson", type: "Speeding", time: "3 weeks ago", severity: "low", unread: true, videoUrl: "/992687561669500928_2B300XCZ_32.mp4" },
        { id: 7, driver: "Elizabeth Taylor", type: "Distracted Driving", time: "1 week ago", severity: "high", unread: true, videoUrl: "/986192252055461888_2B306HRC_32.mp4" },
        { id: 8, driver: "David Anderson", type: "Close Following", time: "2 weeks ago", severity: "medium", unread: false, videoUrl: "/1010823223467728896_8B5003K5_32768.mp4" },
      ],
      topDrivers: [
        { name: "Robert Smith", score: 96, trend: "up", improvement: "+4", isOutlier: true },
        { name: "Jennifer Lee", score: 93, trend: "up", improvement: "+2", isOutlier: false },
        { name: "Thomas Brown", score: 89, trend: "stable", improvement: "0", isOutlier: false },
        { name: "Elizabeth Taylor", score: 87, trend: "up", improvement: "+3", isOutlier: false },
        { name: "David Anderson", score: 85, trend: "down", improvement: "-1", isOutlier: false },
      ],
      bottomDrivers: [
        { name: "William Davis", score: 67, trend: "down", regression: "-4", isOutlier: true },
        { name: "Patricia Wilson", score: 74, trend: "down", regression: "-1", isOutlier: false },
        { name: "Michael Johnson", score: 71, trend: "down", regression: "-3", isOutlier: false },
        { name: "Sarah Clark", score: 76, trend: "up", improvement: "+1", isOutlier: false },
        { name: "James Lewis", score: 73, trend: "stable", improvement: "0", isOutlier: false },
      ],
      safetyTrends: [
        { eventType: "Hard Braking", riskLevel: "medium", currentWeek: 35, previousWeek: 28, change: "+25.0%", trend: "up", icon: Car, isOutlier: true },
        { eventType: "Speeding", riskLevel: "low", currentWeek: 22, previousWeek: 25, change: "-12.0%", trend: "down", icon: Car, isOutlier: false },
        { eventType: "Distracted Driving", riskLevel: "high", currentWeek: 18, previousWeek: 15, change: "+20.0%", trend: "up", icon: Phone, isOutlier: true },
        { eventType: "Lane Departure", riskLevel: "medium", currentWeek: 12, previousWeek: 10, change: "+20.0%", trend: "up", icon: Car, isOutlier: false },
      ],
      coachingAnalysis: [
        { eventType: "Hard Braking", alarmCount: 42, eventCount: 10, effectiveness: 76, trend: "up", icon: Car, isOutlier: true },
        { eventType: "Speeding", alarmCount: 28, eventCount: 6, effectiveness: 79, trend: "up", icon: Car, isOutlier: false },
        { eventType: "Distracted Driving", alarmCount: 22, eventCount: 4, effectiveness: 82, trend: "up", icon: Phone, isOutlier: true },
        { eventType: "Lane Departure", alarmCount: 15, eventCount: 3, effectiveness: 80, trend: "up", icon: Car, isOutlier: false },
      ]
    }
  },
  "90d": {
    "all": {
      collisionEvents: [
        { id: 1, driver: "Christopher Anderson", type: "Lane Departure", time: "2 weeks ago", severity: "medium", unread: true, videoUrl: "/1001559000946475008_8B300192_32768.mp4" },
        { id: 2, driver: "Amanda Taylor", type: "Hard Braking", time: "1 month ago", severity: "medium", unread: true, videoUrl: "/1003272161328267264_8B500397_32768.mp4" },
        { id: 3, driver: "Steven Johnson", type: "Collision", time: "2 months ago", severity: "high", unread: false, videoUrl: "/1006169454293442560_2B2CJL3A_32.mp4" },
        { id: 4, driver: "Nancy Martinez", type: "Speeding", time: "3 weeks ago", severity: "low", unread: true, videoUrl: "/1006178978911903744_2B306JT1_32.mp4" },
        { id: 5, driver: "Kevin Garcia", type: "Near Miss", time: "1 month ago", severity: "high", unread: true, videoUrl: "/1008479659983257600_2B3051Y6_32.mp4" },
        { id: 6, driver: "Lisa Rodriguez", type: "Hard Braking", time: "2 months ago", severity: "medium", unread: false, videoUrl: "/992687561669500928_2B300XCZ_32.mp4" },
        { id: 7, driver: "Mark Wilson", type: "Distracted Driving", time: "3 weeks ago", severity: "high", unread: true, videoUrl: "/986192252055461888_2B306HRC_32.mp4" },
        { id: 8, driver: "Rachel Davis", type: "Lane Departure", time: "1 month ago", severity: "medium", unread: false, videoUrl: "/1010823223467728896_8B5003K5_32768.mp4" },
        { id: 9, driver: "Daniel Thompson", type: "Seatbelt Violation", time: "2 months ago", severity: "medium", unread: true, videoUrl: "/1011237004568059904_2B306J9K_32.mp4" },
        { id: 10, driver: "Michelle Brown", type: "Close Following", time: "3 weeks ago", severity: "high", unread: false, videoUrl: "/1011424779137351680_6B2D88LA_32768.mp4" },
        { id: 11, driver: "Jason Lee", type: "Speeding", time: "1 month ago", severity: "low", unread: true, videoUrl: "/1001559000946475008_8B300192_32768.mp4" },
        { id: 12, driver: "Stephanie Clark", type: "Hard Braking", time: "2 months ago", severity: "medium", unread: false, videoUrl: "/1003272161328267264_8B500397_32768.mp4" },
      ],
      topDrivers: [
        { name: "Christopher Anderson", score: 97, trend: "up", improvement: "+6", isOutlier: true },
        { name: "Amanda Taylor", score: 94, trend: "up", improvement: "+3", isOutlier: false },
        { name: "Steven Johnson", score: 90, trend: "stable", improvement: "0", isOutlier: false },
        { name: "Lisa Rodriguez", score: 88, trend: "up", improvement: "+2", isOutlier: false },
        { name: "Rachel Davis", score: 86, trend: "down", improvement: "-1", isOutlier: false },
        { name: "Daniel Thompson", score: 84, trend: "up", improvement: "+1", isOutlier: false },
      ],
      bottomDrivers: [
        { name: "Nancy Martinez", score: 63, trend: "down", regression: "-5", isOutlier: true },
        { name: "Kevin Garcia", score: 70, trend: "down", regression: "-2", isOutlier: false },
        { name: "Mark Wilson", score: 68, trend: "down", regression: "-4", isOutlier: false },
        { name: "Michelle Brown", score: 72, trend: "up", improvement: "+1", isOutlier: false },
        { name: "Jason Lee", score: 69, trend: "stable", improvement: "0", isOutlier: false },
        { name: "Stephanie Clark", score: 71, trend: "down", regression: "-2", isOutlier: false },
      ],
      safetyTrends: [
        { eventType: "Lane Departure", riskLevel: "high", currentWeek: 28, previousWeek: 20, change: "+40.0%", trend: "up", icon: Car, isOutlier: true },
        { eventType: "Collision", riskLevel: "critical", currentWeek: 5, previousWeek: 3, change: "+66.7%", trend: "up", icon: Car, isOutlier: false },
        { eventType: "Hard Braking", riskLevel: "medium", currentWeek: 45, previousWeek: 38, change: "+18.4%", trend: "up", icon: Car, isOutlier: true },
        { eventType: "Distracted Driving", riskLevel: "high", currentWeek: 22, previousWeek: 18, change: "+22.2%", trend: "up", icon: Phone, isOutlier: false },
        { eventType: "Speeding", riskLevel: "low", currentWeek: 35, previousWeek: 42, change: "-16.7%", trend: "down", icon: Car, isOutlier: false },
      ],
      coachingAnalysis: [
        { eventType: "Lane Departure", alarmCount: 35, eventCount: 7, effectiveness: 80, trend: "up", icon: Car, isOutlier: true },
        { eventType: "Collision", alarmCount: 12, eventCount: 2, effectiveness: 83, trend: "up", icon: Car, isOutlier: false },
        { eventType: "Hard Braking", alarmCount: 55, eventCount: 12, effectiveness: 78, trend: "up", icon: Car, isOutlier: true },
        { eventType: "Distracted Driving", alarmCount: 28, eventCount: 6, effectiveness: 79, trend: "up", icon: Phone, isOutlier: false },
        { eventType: "Speeding", alarmCount: 42, eventCount: 8, effectiveness: 81, trend: "up", icon: Car, isOutlier: false },
      ]
    }
  },
  "1y": {
    "all": {
      collisionEvents: [
        { id: 1, driver: "Margaret Rodriguez", type: "Distracted Driving", time: "3 months ago", severity: "high", unread: true, videoUrl: "/1001559000946475008_8B300192_32768.mp4" },
        { id: 2, driver: "Joseph Thompson", type: "Seatbelt Violation", time: "6 months ago", severity: "medium", unread: true, videoUrl: "/1003272161328267264_8B500397_32768.mp4" },
        { id: 3, driver: "Linda White", type: "Close Following", time: "9 months ago", severity: "high", unread: false, videoUrl: "/1006169454293442560_2B2CJL3A_32.mp4" },
        { id: 4, driver: "Donald Clark", type: "Hard Braking", time: "4 months ago", severity: "medium", unread: true, videoUrl: "/1006178978911903744_2B306JT1_32.mp4" },
        { id: 5, driver: "Barbara Lewis", type: "Speeding", time: "7 months ago", severity: "low", unread: true, videoUrl: "/1008479659983257600_2B3051Y6_32.mp4" },
        { id: 6, driver: "Richard Walker", type: "Lane Departure", time: "10 months ago", severity: "medium", unread: false, videoUrl: "/992687561669500928_2B300XCZ_32.mp4" },
        { id: 7, driver: "Susan Hall", type: "Collision", time: "5 months ago", severity: "high", unread: true, videoUrl: "/986192252055461888_2B306HRC_32.mp4" },
        { id: 8, driver: "Michael Young", type: "Near Miss", time: "8 months ago", severity: "high", unread: false, videoUrl: "/1010823223467728896_8B5003K5_32768.mp4" },
        { id: 9, driver: "Jennifer Allen", type: "Distracted Driving", time: "2 months ago", severity: "high", unread: true, videoUrl: "/1011237004568059904_2B306J9K_32.mp4" },
        { id: 10, driver: "David King", type: "Seatbelt Violation", time: "11 months ago", severity: "medium", unread: false, videoUrl: "/1011424779137351680_6B2D88LA_32768.mp4" },
        { id: 11, driver: "Lisa Wright", type: "Hard Braking", time: "6 months ago", severity: "medium", unread: true, videoUrl: "/1001559000946475008_8B300192_32768.mp4" },
        { id: 12, driver: "Robert Scott", type: "Speeding", time: "9 months ago", severity: "low", unread: false, videoUrl: "/1003272161328267264_8B500397_32768.mp4" },
        { id: 13, driver: "Nancy Green", type: "Lane Departure", time: "4 months ago", severity: "medium", unread: true, videoUrl: "/1006169454293442560_2B2CJL3A_32.mp4" },
        { id: 14, driver: "Thomas Baker", type: "Close Following", time: "7 months ago", severity: "high", unread: false, videoUrl: "/1006178978911903744_2B306JT1_32.mp4" },
        { id: 15, driver: "Karen Adams", type: "Collision", time: "10 months ago", severity: "high", unread: true, videoUrl: "/1008479659983257600_2B3051Y6_32.mp4" },
        { id: 16, driver: "Christopher Nelson", type: "Distracted Driving", time: "5 months ago", severity: "high", unread: false, videoUrl: "/992687561669500928_2B300XCZ_32.mp4" },
        { id: 17, driver: "Betty Carter", type: "Seatbelt Violation", time: "8 months ago", severity: "medium", unread: true, videoUrl: "/986192252055461888_2B306HRC_32.mp4" },
        { id: 18, driver: "Edward Mitchell", type: "Hard Braking", time: "11 months ago", severity: "medium", unread: false, videoUrl: "/1010823223467728896_8B5003K5_32768.mp4" },
      ],
      topDrivers: [
        { name: "Margaret Rodriguez", score: 99, trend: "up", improvement: "+8", isOutlier: true },
        { name: "Joseph Thompson", score: 95, trend: "up", improvement: "+4", isOutlier: false },
        { name: "Linda White", score: 91, trend: "stable", improvement: "0", isOutlier: false },
        { name: "Jennifer Allen", score: 89, trend: "up", improvement: "+3", isOutlier: false },
        { name: "Lisa Wright", score: 87, trend: "down", improvement: "-1", isOutlier: false },
        { name: "Nancy Green", score: 85, trend: "up", improvement: "+2", isOutlier: false },
        { name: "Betty Carter", score: 83, trend: "stable", improvement: "0", isOutlier: false },
        { name: "Edward Mitchell", score: 81, trend: "down", improvement: "-2", isOutlier: false },
      ],
      bottomDrivers: [
        { name: "Donald Clark", score: 58, trend: "down", regression: "-7", isOutlier: true },
        { name: "Barbara Lewis", score: 66, trend: "down", regression: "-3", isOutlier: false },
        { name: "Richard Walker", score: 62, trend: "down", regression: "-5", isOutlier: false },
        { name: "Susan Hall", score: 69, trend: "up", improvement: "+1", isOutlier: false },
        { name: "Michael Young", score: 64, trend: "stable", improvement: "0", isOutlier: false },
        { name: "David King", score: 67, trend: "down", regression: "-2", isOutlier: false },
        { name: "Robert Scott", score: 61, trend: "down", regression: "-4", isOutlier: false },
        { name: "Thomas Baker", score: 68, trend: "up", improvement: "+1", isOutlier: false },
      ],
      safetyTrends: [
        { eventType: "Distracted Driving", riskLevel: "high", currentWeek: 18, previousWeek: 12, change: "+50.0%", trend: "up", icon: Phone, isOutlier: true },
        { eventType: "Seatbelt Violation", riskLevel: "medium", currentWeek: 8, previousWeek: 10, change: "-20.0%", trend: "down", icon: Shield, isOutlier: false },
        { eventType: "Hard Braking", riskLevel: "medium", currentWeek: 65, previousWeek: 58, change: "+12.1%", trend: "up", icon: Car, isOutlier: true },
        { eventType: "Collision", riskLevel: "critical", currentWeek: 12, previousWeek: 8, change: "+50.0%", trend: "up", icon: Car, isOutlier: false },
        { eventType: "Lane Departure", riskLevel: "high", currentWeek: 28, previousWeek: 22, change: "+27.3%", trend: "up", icon: Car, isOutlier: false },
        { eventType: "Speeding", riskLevel: "low", currentWeek: 42, previousWeek: 48, change: "-12.5%", trend: "down", icon: Car, isOutlier: false },
      ],
      coachingAnalysis: [
        { eventType: "Distracted Driving", alarmCount: 25, eventCount: 5, effectiveness: 80, trend: "up", icon: Phone, isOutlier: true },
        { eventType: "Seatbelt Violation", alarmCount: 15, eventCount: 3, effectiveness: 80, trend: "up", icon: Shield, isOutlier: false },
        { eventType: "Hard Braking", alarmCount: 78, eventCount: 15, effectiveness: 81, trend: "up", icon: Car, isOutlier: true },
        { eventType: "Collision", alarmCount: 18, eventCount: 3, effectiveness: 83, trend: "up", icon: Car, isOutlier: false },
        { eventType: "Lane Departure", alarmCount: 35, eventCount: 7, effectiveness: 80, trend: "up", icon: Car, isOutlier: false },
        { eventType: "Speeding", alarmCount: 55, eventCount: 10, effectiveness: 82, trend: "up", icon: Car, isOutlier: false },
      ]
    }
  },
  "custom": {
    "all": {
      collisionEvents: [
        { id: 1, driver: "Custom Driver 1", type: "Hard Braking", time: "Custom time", severity: "medium", unread: true, videoUrl: "/1001559000946475008_8B300192_32768.mp4" },
        { id: 2, driver: "Custom Driver 2", type: "Speeding", time: "Custom time", severity: "low", unread: true, videoUrl: "/1003272161328267264_8B500397_32768.mp4" },
      ],
      topDrivers: [
        { name: "Custom Driver 1", score: 85, trend: "up", improvement: "+2", isOutlier: false },
        { name: "Custom Driver 2", score: 82, trend: "stable", improvement: "0", isOutlier: false },
        { name: "Custom Driver 3", score: 79, trend: "down", improvement: "-1", isOutlier: false },
      ],
      bottomDrivers: [
        { name: "Custom Driver 4", score: 45, trend: "down", regression: "-5", isOutlier: true },
        { name: "Custom Driver 5", score: 52, trend: "down", regression: "-2", isOutlier: false },
      ],
      safetyTrends: [
        { eventType: "Custom Event 1", riskLevel: "medium", currentWeek: 15, previousWeek: 12, change: "+25.0%", trend: "up", icon: Car, isOutlier: false },
        { eventType: "Custom Event 2", riskLevel: "low", currentWeek: 8, previousWeek: 10, change: "-20.0%", trend: "down", icon: Car, isOutlier: false },
      ],
      coachingAnalysis: [
        { eventType: "Custom Event 1", alarmCount: 20, eventCount: 5, effectiveness: 75, trend: "up", icon: Car, isOutlier: false },
        { eventType: "Custom Event 2", alarmCount: 12, eventCount: 3, effectiveness: 75, trend: "up", icon: Car, isOutlier: false },
      ]
    }
  }
}

  // Mock data for collision events with read/unread state - ordered by priority (high > medium > low)
const collisionEvents = [
          { id: 3, driver: "Mike Chen", type: "Collision", time: "1 day ago", severity: "high", unread: true, videoUrl: "/1006169454293442560_2B2CJL3A_32.mp4" },
  { id: 1, driver: "John Doe", type: "Near Miss", time: "2 hours ago", severity: "high", unread: true, videoUrl: "/1001559000946475008_8B300192_32768.mp4" },
  { id: 2, driver: "Lisa Brown", type: "Hard Braking", time: "4 hours ago", severity: "medium", unread: true, videoUrl: "/1003272161328267264_8B500397_32768.mp4" },
  { id: 4, driver: "Sarah Johnson", type: "Lane Departure", time: "2 days ago", severity: "medium", unread: false, videoUrl: "/1006178978911903744_2B306JT1_32.mp4" },
  { id: 5, driver: "David Wilson", type: "Speeding", time: "3 days ago", severity: "low", unread: false, videoUrl: "/1008479659983257600_2B3051Y6_32.mp4" },
]

// Expanded driver rankings - Top 10 and Bottom 10
const topDrivers = [
  { name: "Sarah Johnson", score: 98, trend: "up", improvement: "+5", isOutlier: true },
  { name: "Mike Chen", score: 95, trend: "up", improvement: "+3", isOutlier: false },
  { name: "David Wilson", score: 92, trend: "stable", improvement: "0", isOutlier: false },
  { name: "Emily Davis", score: 90, trend: "up", improvement: "+2", isOutlier: false },
  { name: "James Miller", score: 88, trend: "down", improvement: "-1", isOutlier: false },
  { name: "Jennifer Lee", score: 87, trend: "up", improvement: "+4", isOutlier: false },
  { name: "Robert Smith", score: 85, trend: "stable", improvement: "0", isOutlier: false },
  { name: "Amanda White", score: 84, trend: "up", improvement: "+1", isOutlier: false },
  { name: "Thomas Brown", score: 83, trend: "down", improvement: "-2", isOutlier: false },
  { name: "Jessica Garcia", score: 82, trend: "up", improvement: "+3", isOutlier: false },
]

const bottomDrivers = [
  { name: "John Doe", score: 45, trend: "down", regression: "-8", isOutlier: true },
  { name: "Lisa Brown", score: 52, trend: "down", regression: "-5", isOutlier: true },
  { name: "Michael Taylor", score: 58, trend: "down", regression: "-3", isOutlier: false },
  { name: "Christopher Lee", score: 62, trend: "up", improvement: "+2", isOutlier: false },
  { name: "Daniel Wilson", score: 65, trend: "stable", improvement: "0", isOutlier: false },
  { name: "Matthew Davis", score: 68, trend: "down", regression: "-1", isOutlier: false },
  { name: "Anthony Miller", score: 70, trend: "up", improvement: "+1", isOutlier: false },
  { name: "Kevin Johnson", score: 72, trend: "down", regression: "-2", isOutlier: false },
  { name: "Brian Smith", score: 74, trend: "stable", improvement: "0", isOutlier: false },
  { name: "Steven Brown", score: 76, trend: "up", improvement: "+1", isOutlier: false },
]

// Most improved and regressed (outliers only)
const mostImproved = [
  { name: "Sarah Johnson", improvement: "+15", period: "This month", isOutlier: true },
  { name: "Mike Chen", improvement: "+12", period: "This month", isOutlier: true },
  { name: "Emily Davis", improvement: "+8", period: "This month", isOutlier: false },
]

const mostRegressed = [
  { name: "John Doe", regression: "-12", period: "This month", isOutlier: true },
  { name: "Lisa Brown", regression: "-8", period: "This month", isOutlier: true },
  { name: "Michael Taylor", regression: "-6", period: "This month", isOutlier: false },
]

// Safety/risk trending - focus on outliers
const safetyTrends = [
  { 
    eventType: "Cell Phone Use", 
    riskLevel: "critical", 
    currentWeek: 45, 
    previousWeek: 32, 
    change: "+40.6%", 
    trend: "up",
    icon: Phone,
    isOutlier: true
  },
  { 
    eventType: "Close Following", 
    riskLevel: "high", 
    currentWeek: 28, 
    previousWeek: 35, 
    change: "-20.0%", 
    trend: "down",
    icon: Car,
    isOutlier: false
  },
  { 
    eventType: "Seatbelt Violation", 
    riskLevel: "medium", 
    currentWeek: 15, 
    previousWeek: 12, 
    change: "+25.0%", 
    trend: "up",
    icon: Shield,
    isOutlier: true
  },
  { 
    eventType: "Lane Departure", 
    riskLevel: "high", 
    currentWeek: 22, 
    previousWeek: 18, 
    change: "+22.2%", 
    trend: "up",
    icon: Car,
    isOutlier: false
  },
  { 
    eventType: "Hard Braking", 
    riskLevel: "medium", 
    currentWeek: 38, 
    previousWeek: 42, 
    change: "-9.5%", 
    trend: "down",
    icon: Car,
    isOutlier: false
  },
]

// Edge-AI coaching analysis - focus on effectiveness outliers
const coachingAnalysis = [
  {
    eventType: "Cell Phone Use",
    alarmCount: 32,
    eventCount: 8,
    effectiveness: 75,
    trend: "up",
    icon: Phone,
    isOutlier: true
  },
  {
    eventType: "Close Following",
    alarmCount: 45,
    eventCount: 12,
    effectiveness: 73,
    trend: "up",
    icon: Car,
    isOutlier: true
  },
  {
    eventType: "Seatbelt Violation",
    alarmCount: 18,
    eventCount: 6,
    effectiveness: 67,
    trend: "down",
    icon: Shield,
    isOutlier: false
  },
  {
    eventType: "Lane Departure",
    alarmCount: 28,
    eventCount: 10,
    effectiveness: 64,
    trend: "stable",
    icon: Car,
    isOutlier: false
  },
  {
    eventType: "Hard Braking",
    alarmCount: 52,
    eventCount: 20,
    effectiveness: 62,
    trend: "up",
    icon: Car,
    isOutlier: false
  },
]

export default function Dashboard() {
  const router = useRouter()
  const [selectedTimePeriod, setSelectedTimePeriod] = useState("7d")
  const [selectedGroup, setSelectedGroup] = useState("all")

  
  // State for filtered data
  const [events, setEvents] = useState(() => {
    // Sort initial events by priority: high first, then medium, then low
    return [...collisionEvents].sort((a, b) => {
      const priorityOrder = { high: 3, medium: 2, low: 1 }
      return priorityOrder[b.severity as keyof typeof priorityOrder] - priorityOrder[a.severity as keyof typeof priorityOrder]
    })
  })
  const [topDrivers, setTopDrivers] = useState([
    { name: "Sarah Johnson", score: 98, trend: "up", improvement: "+5", isOutlier: true },
    { name: "Mike Chen", score: 95, trend: "up", improvement: "+3", isOutlier: false },
    { name: "David Wilson", score: 92, trend: "stable", improvement: "0", isOutlier: false },
    { name: "Emily Davis", score: 90, trend: "up", improvement: "+2", isOutlier: false },
    { name: "James Miller", score: 88, trend: "down", improvement: "-1", isOutlier: false },
  ])
  const [bottomDrivers, setBottomDrivers] = useState<Array<{
    name: string
    score: number
    trend: string
    regression?: string
    improvement?: string
    isOutlier: boolean
  }>>([
    { name: "John Doe", score: 45, trend: "down", regression: "-8", isOutlier: true },
    { name: "Lisa Brown", score: 52, trend: "down", regression: "-5", isOutlier: true },
    { name: "Michael Taylor", score: 58, trend: "down", regression: "-3", isOutlier: false },
    { name: "Christopher Lee", score: 62, trend: "up", improvement: "+2", isOutlier: false },
    { name: "Daniel Wilson", score: 65, trend: "stable", improvement: "0", isOutlier: false },
  ])
  const [safetyTrends, setSafetyTrends] = useState([
    { eventType: "Cell Phone Use", riskLevel: "critical", currentWeek: 45, previousWeek: 32, change: "+40.6%", trend: "up", icon: Phone, isOutlier: true },
    { eventType: "Close Following", riskLevel: "high", currentWeek: 28, previousWeek: 35, change: "-20.0%", trend: "down", icon: Car, isOutlier: false },
    { eventType: "Seatbelt Violation", riskLevel: "medium", currentWeek: 15, previousWeek: 12, change: "+25.0%", trend: "up", icon: Shield, isOutlier: true },
  ])
  const [coachingAnalysis, setCoachingAnalysis] = useState([
    { eventType: "Cell Phone Use", alarmCount: 32, eventCount: 8, effectiveness: 75, trend: "up", icon: Phone, isOutlier: true },
    { eventType: "Close Following", alarmCount: 45, eventCount: 12, effectiveness: 73, trend: "up", icon: Car, isOutlier: true },
    { eventType: "Seatbelt Violation", alarmCount: 18, eventCount: 6, effectiveness: 67, trend: "down", icon: Shield, isOutlier: false },
  ])

  // Function to get safety score based on time period and group
  const getSafetyScore = (timePeriod: string, group: string) => {
    const scores: Record<string, Record<string, number>> = {
      "24h": {
        "all": 89, "group1": 91, "group2": 88, "group3": 87, "group4": 90, "group5": 86
      },
      "7d": {
        "all": 87, "group1": 89, "group2": 91, "group3": 85, "group4": 88, "group5": 86
      },
      "30d": {
        "all": 85, "group1": 87, "group2": 89, "group3": 83, "group4": 86, "group5": 84
      },
      "90d": {
        "all": 83, "group1": 85, "group2": 87, "group3": 81, "group4": 84, "group5": 82
      },
      "1y": {
        "all": 81, "group1": 83, "group2": 85, "group3": 79, "group4": 82, "group5": 80
      },
      "custom": {
        "all": 87, "group1": 89, "group2": 91, "group3": 85, "group4": 88, "group5": 86
      }
    }
    return scores[timePeriod]?.[group] || 87
  }

  // Function to get score colors based on score value
  const getScoreColors = (score: number) => {
    if (score >= 90) return {
      bg: "from-green-50 to-emerald-50",
      border: "border-green-200",
      textPrimary: "text-green-800",
      textSecondary: "text-green-900",
      textTertiary: "text-green-700"
    }
    if (score >= 85) return {
      bg: "from-amber-50 to-yellow-50",
      border: "border-amber-200",
      textPrimary: "text-amber-800",
      textSecondary: "text-amber-900",
      textTertiary: "text-amber-700"
    }
    if (score >= 80) return {
      bg: "from-orange-50 to-red-50",
      border: "border-orange-200",
      textPrimary: "text-orange-800",
      textSecondary: "text-orange-900",
      textTertiary: "text-orange-700"
    }
    return {
      bg: "from-red-50 to-pink-50",
      border: "border-red-200",
      textPrimary: "text-red-800",
      textSecondary: "text-red-900",
      textTertiary: "text-red-700"
    }
  }

  // Function to update data based on filters
  const updateData = (timePeriod: string, group: string) => {
    const data = dataSets[timePeriod as keyof typeof dataSets]?.[group as keyof typeof dataSets[typeof timePeriod]]
    
    if (data) {
      // Sort events by priority: high first, then medium, then low
      const sortedEvents = [...data.collisionEvents].sort((a, b) => {
        const priorityOrder = { high: 3, medium: 2, low: 1 }
        return priorityOrder[b.severity as keyof typeof priorityOrder] - priorityOrder[a.severity as keyof typeof priorityOrder]
      })
      
      setEvents(sortedEvents)
      setTopDrivers(data.topDrivers)
      setBottomDrivers(data.bottomDrivers)
      setSafetyTrends(data.safetyTrends)
      setCoachingAnalysis(data.coachingAnalysis)
    }
  }

  // Handle filter changes
  const handleTimePeriodChange = (value: string) => {
    setSelectedTimePeriod(value)
    updateData(value, selectedGroup)
  }

  const handleGroupChange = (value: string) => {
    setSelectedGroup(value)
    updateData(selectedTimePeriod, value)
  }

  const handleApplyFilters = () => {
    updateData(selectedTimePeriod, selectedGroup)
  }

  const handleReviewClick = (eventId: number) => {
    router.push(`/clip-review/${eventId}`)
  }

  const handleMarkAsRead = (eventId: number) => {
    setEvents(events.map(event => 
      event.id === eventId ? { ...event, unread: false } : event
    ))
  }

  const unreadCount = events.filter(event => event.unread).length
  const highPriorityEvents = events.filter(event => event.severity === "high").length

  return (
    <div className="p-6 bg-slate-50 min-h-screen">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-slate-900 mb-2">Safety Dashboard</h1>
        <p className="text-slate-600">Monitor fleet safety and driver performance</p>
      </div>

      {/* Dashboard Settings Row */}
      <Card className="mb-6 border border-slate-200 shadow-sm">
        <CardContent className="p-4">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between space-y-4 lg:space-y-0 lg:space-x-4">
            <div className="flex items-center space-x-2">
              <div className="p-2 bg-slate-100 rounded-lg">
                <Calendar className="h-4 w-4 text-slate-600" />
              </div>
              <span className="text-sm font-medium text-slate-700">Dashboard Settings</span>
            </div>
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-6 w-full lg:w-auto">
              {/* Time Period Selector */}
              <div className="flex items-center space-x-3 w-full sm:w-auto">
                <label className="text-sm font-medium text-slate-700 whitespace-nowrap">Time Period:</label>
                <Select value={selectedTimePeriod} onValueChange={handleTimePeriodChange}>
                  <SelectTrigger className="w-32 h-9 bg-white text-slate-900 border-slate-300 hover:bg-slate-50">
                    <SelectValue placeholder="Select time period" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="24h">Last 24h</SelectItem>
                    <SelectItem value="7d">Last 7 days</SelectItem>
                    <SelectItem value="30d">Last 30 days</SelectItem>
                    <SelectItem value="90d">Last 90 days</SelectItem>
                    <SelectItem value="1y">Last year</SelectItem>
                    <SelectItem value="custom">Custom range</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Group Selector */}
              <div className="flex items-center space-x-3 w-full sm:w-auto">
                <label className="text-sm font-medium text-slate-700 whitespace-nowrap">Group:</label>
                <Select value={selectedGroup} onValueChange={handleGroupChange}>
                  <SelectTrigger className="w-40 h-9 bg-white text-slate-900 border-slate-300 hover:bg-slate-50">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Groups</SelectItem>
                    <SelectItem value="group1">Group 1</SelectItem>
                    <SelectItem value="group2">Group 2</SelectItem>
                    <SelectItem value="group3">Group 3</SelectItem>
                    <SelectItem value="group4">Group 4</SelectItem>
                    <SelectItem value="group5">Group 5</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Apply Filters Button */}
              <Button 
                variant="outline" 
                size="sm"
                className="h-9 px-4 bg-white border-slate-300 text-slate-900 hover:bg-slate-50 hover:border-slate-400 w-full sm:w-auto"
                onClick={handleApplyFilters}
              >
                Apply Filters
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Safety Trends - Fleet-wide Safety Score with Group Toggles */}
        <Card className="border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="pb-6">
            <CardTitle className="flex items-center justify-between text-lg">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-slate-100 rounded-lg">
                  <BarChart3 className="h-5 w-5 text-slate-600" />
                </div>
                <span>Safety Trends</span>
              </div>
              <Button variant="ghost" size="sm" onClick={() => router.push('/safety-trends')} className="text-slate-600 hover:text-slate-900 hover:bg-slate-100 px-3 py-2">
                View All <ChevronRight className="h-4 w-4 ml-2" />
              </Button>
            </CardTitle>
            <p className="text-slate-500 text-sm">Fleet-wide safety performance and trends</p>
          </CardHeader>
          <CardContent className="pt-0">
            {/* Fleet Safety Score */}
            <div className={`mb-3 p-2 bg-gradient-to-r ${getScoreColors(getSafetyScore(selectedTimePeriod, selectedGroup)).bg} border ${getScoreColors(getSafetyScore(selectedTimePeriod, selectedGroup)).border} rounded-lg`}>
              <div className="mb-1">
                <span className={`text-xs font-medium ${getScoreColors(getSafetyScore(selectedTimePeriod, selectedGroup)).textPrimary}`}>Fleet Safety Score</span>
              </div>
              <div className="text-center">
                <div className={`text-2xl font-bold ${getScoreColors(getSafetyScore(selectedTimePeriod, selectedGroup)).textSecondary} mb-0.5`}>
                  {getSafetyScore(selectedTimePeriod, selectedGroup)}
                </div>
                <div className={`text-xs ${getScoreColors(getSafetyScore(selectedTimePeriod, selectedGroup)).textTertiary}`}>
                  {selectedTimePeriod === "24h" ? "Last 24 Hours" :
                   selectedTimePeriod === "7d" ? "Last 7 Days" :
                   selectedTimePeriod === "30d" ? "Last 30 Days" :
                   selectedTimePeriod === "90d" ? "Last 90 Days" :
                   selectedTimePeriod === "1y" ? "Last Year" :
                   "Custom Range"}
                  {selectedGroup !== "all" && ` - ${selectedGroup.replace('group', 'Group ')}`}
                </div>
              </div>
            </div>

            {/* Fleet-wide Trend Indicators */}
            <div className="space-y-3">
              <h3 className="font-medium text-slate-900 mb-3 text-sm">Fleet Trends</h3>
              
              {/* Hard Braking Trend */}
              <div className="flex items-center justify-between p-3 border border-slate-200 bg-white rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="p-1.5 bg-orange-100 rounded-md">
                    <Car className="h-4 w-4 text-orange-600" />
                  </div>
                  <span className="text-sm font-medium text-slate-900">Hard Braking</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium text-green-600">+12%</span>
                  <div className="p-1 bg-green-100 rounded-md">
                    <TrendingUp className="h-4 w-4 text-green-600" />
                  </div>
                </div>
              </div>

              {/* Stop Sign Violation Trend */}
              <div className="flex items-center justify-between p-3 border border-slate-200 bg-white rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="p-1.5 bg-red-100 rounded-md">
                    <AlertTriangle className="h-4 w-4 text-red-600" />
                  </div>
                  <span className="text-sm font-medium text-slate-900">Stop Sign Violation</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium text-green-600">+2%</span>
                  <div className="p-1 bg-green-100 rounded-md">
                    <TrendingUp className="h-4 w-4 text-green-600" />
                  </div>
                </div>
              </div>

              {/* Seatbelt Violation Trend */}
              <div className="flex items-center justify-between p-3 border border-slate-200 bg-white rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="p-1.5 bg-amber-100 rounded-md">
                    <Shield className="h-4 w-4 text-amber-600" />
                  </div>
                  <span className="text-sm font-medium text-slate-900">Seatbelt Violation</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium text-red-600">-3%</span>
                  <div className="p-1 bg-red-100 rounded-md">
                    <TrendingDown className="h-4 w-4 text-red-600" />
                  </div>
                </div>
              </div>

              {/* Cell Phone Violation Trend */}
              <div className="flex items-center justify-between p-3 border border-slate-200 bg-white rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="p-1.5 bg-red-100 rounded-md">
                    <Phone className="h-4 w-4 text-red-600" />
                  </div>
                  <span className="text-sm font-medium text-slate-900">Cell Phone Violation</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium text-green-600">+5%</span>
                  <div className="p-1 bg-green-100 rounded-md">
                    <TrendingUp className="h-4 w-4 text-green-600" />
                  </div>
                </div>
              </div>

              {/* Speeding Trend */}
              <div className="flex items-center justify-between p-3 border border-slate-200 bg-white rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="p-1.5 bg-yellow-100 rounded-md">
                    <Car className="h-4 w-4 text-yellow-600" />
                  </div>
                  <span className="text-sm font-medium text-slate-900">Speeding</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium text-green-600">+3%</span>
                  <div className="p-1 bg-green-100 rounded-md">
                    <TrendingUp className="h-4 w-4 text-green-600" />
                  </div>
                </div>
              </div>

              {/* Lane Departure Trend */}
              <div className="flex items-center justify-between p-3 border border-slate-200 bg-white rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="p-1.5 bg-blue-100 rounded-md">
                    <Car className="h-4 w-4 text-blue-600" />
                  </div>
                  <span className="text-sm font-medium text-slate-900">Lane Departure</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium text-green-600">+1%</span>
                  <div className="p-1 bg-green-100 rounded-md">
                    <TrendingUp className="h-4 w-4 text-green-600" />
                  </div>
                </div>
              </div>

              {/* Close Following Trend */}
              <div className="flex items-center justify-between p-3 border border-slate-200 bg-white rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="p-1.5 bg-purple-100 rounded-md">
                    <Car className="h-4 w-4 text-purple-600" />
                  </div>
                  <span className="text-sm font-medium text-slate-900">Close Following</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium text-green-600">+3%</span>
                  <div className="p-1 bg-green-100 rounded-md">
                    <TrendingUp className="h-4 w-4 text-green-600" />
                  </div>
                </div>
              </div>

              {/* Distracted Driving Trend */}
              <div className="flex items-center justify-between p-3 border border-slate-200 bg-white rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="p-1.5 bg-red-100 rounded-md">
                    <AlertTriangle className="h-4 w-4 text-red-600" />
                  </div>
                  <span className="text-sm font-medium text-slate-900">Distracted Driving</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium text-green-600">+4%</span>
                  <div className="p-1 bg-green-100 rounded-md">
                    <TrendingUp className="h-4 w-4 text-green-600" />
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Driver Scoreboard - Focus on Outliers */}
        <Card className="border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="pb-6">
            <CardTitle className="flex items-center justify-between text-lg">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-slate-100 rounded-lg">
                  <Users className="h-5 w-5 text-slate-600" />
                </div>
                <span>Driver Scoreboard</span>
              </div>
              <Button variant="ghost" size="sm" onClick={() => router.push('/driver-scoreboard')} className="text-slate-600 hover:text-slate-900 hover:bg-slate-100 px-3 py-2">
                View All <ChevronRight className="h-4 w-4 ml-2" />
              </Button>
            </CardTitle>
            <p className="text-slate-500 text-sm">Identify coaching and reward opportunities</p>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-5">
              {/* Top Performers - Highlight outliers */}
              <div className="border border-slate-100 rounded-lg p-4 bg-slate-50/30">
                <h3 className="font-medium text-slate-900 mb-3 flex items-center text-base">
                  <div className="p-1.5 bg-slate-100 rounded-md mr-2">
                    <Award className="h-4 w-4 text-slate-600" />
                  </div>
                  Top Performers
                </h3>
                <div className="space-y-2">
                  {topDrivers.slice(0, 5).map((driver, index) => (
                    <div 
                      key={driver.name} 
                      className={`flex items-center justify-between p-3 border rounded-lg cursor-pointer hover:bg-slate-50 transition-all duration-200 ${
                        driver.isOutlier ? 'bg-green-50/20' : 'border-slate-200 bg-white'
                      }`}
                      onClick={() => router.push(`/driver/${driver.name.toLowerCase().replace(' ', '-')}`)}
                    >
                      <div className="flex items-center space-x-3">
                        <span className="font-medium text-slate-600 text-sm">#{index + 1}</span>
                        <span className="font-medium text-slate-900 text-sm">{driver.name}</span>
                        {driver.isOutlier && (
                          <Badge variant="outline" className="text-xs border-green-600 text-green-700 bg-green-100 px-2 py-1 font-medium">Outlier</Badge>
                        )}
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant="default" className="text-xs bg-green-600 hover:bg-green-700 px-2 py-1 font-medium text-white border-green-600">{driver.score}</Badge>
                        <span className={`text-xs font-medium ${driver.improvement.startsWith('+') ? 'text-green-600' : driver.improvement.startsWith('-') ? 'text-red-600' : 'text-slate-600'}`}>
                          {driver.improvement}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Performers - Highlight outliers */}
              <div className="border border-slate-100 rounded-lg p-4 bg-slate-50/30">
                <h3 className="font-medium text-slate-900 mb-3 flex items-center text-base">
                  <div className="p-1.5 bg-slate-100 rounded-md mr-2">
                    <AlertCircle className="h-4 w-4 text-slate-600" />
                  </div>
                  Needs Coaching
                </h3>
                <div className="space-y-2">
                  {bottomDrivers.slice(0, 5).map((driver, index) => (
                    <div 
                      key={driver.name} 
                      className={`flex items-center justify-between p-3 border rounded-lg cursor-pointer hover:bg-slate-50 transition-all duration-200 ${
                        driver.isOutlier ? 'bg-red-50/30' : 'border-slate-200 bg-white'
                      }`}
                      onClick={() => router.push(`/driver/${driver.name.toLowerCase().replace(' ', '-')}`)}
                    >
                      <div className="flex items-center space-x-3">
                        <span className="font-medium text-slate-600 text-sm">#{index + 1}</span>
                        <span className="font-medium text-slate-900 text-sm">{driver.name}</span>
                        {driver.isOutlier && (
                          <Badge variant="outline" className="text-xs border-red-600 text-red-700 bg-red-100 px-2 py-1 font-medium">Critical</Badge>
                        )}
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant="secondary" className="text-xs bg-red-600 text-white border-red-600 px-2 py-1 font-medium">{driver.score}</Badge>
                        <span className={`text-xs font-medium ${driver.improvement ? (driver.improvement.startsWith('+') ? 'text-green-600' : driver.improvement.startsWith('-') ? 'text-red-600' : 'text-slate-600') : driver.regression ? 'text-red-600' : 'text-slate-600'}`}>
                          {driver.improvement || driver.regression || '0'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Trending Outliers */}
              <div className="grid grid-cols-2 gap-4 pt-3 border-t border-slate-200">
                <div>
                  <h4 className="font-medium text-slate-900 mb-2 flex items-center text-sm">
                    <div className="p-1 bg-slate-100 rounded-md mr-2">
                      <TrendingUp className="h-3 w-3 text-slate-600" />
                    </div>
                    Most Improved
                  </h4>
                  <div className="space-y-1">
                    {mostImproved.filter(d => d.isOutlier).map((driver) => (
                      <div key={driver.name} className="text-sm font-medium text-green-700">
                        {driver.name} {driver.improvement}
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-slate-900 mb-2 flex items-center text-sm">
                    <div className="p-1 bg-slate-100 rounded-md mr-2">
                      <TrendingDown className="h-3 w-3 text-slate-600" />
                    </div>
                    Most Regressed
                  </h4>
                  <div className="space-y-1">
                    {mostRegressed.filter(d => d.isOutlier).map((driver) => (
                      <div key={driver.name} className="text-sm font-medium text-red-700">
                        {driver.name} {driver.regression}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Collision Center - Inbox Style */}
        <Card className="border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="pb-6">
            <CardTitle className="flex items-center justify-between text-lg">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-slate-100 rounded-lg">
                  <AlertTriangle className="h-5 w-5 text-slate-600" />
                </div>
                <span>Collision Center</span>
                {unreadCount > 0 && (
                  <Badge variant="destructive" className="animate-pulse text-xs px-2 py-1 font-medium bg-red-600 text-white border-red-600">
                    {unreadCount}
                  </Badge>
                )}
              </div>
              <Button variant="ghost" size="sm" onClick={() => router.push('/videos')} className="text-slate-600 hover:text-slate-900 hover:bg-slate-100 px-3 py-2">
                View All <ChevronRight className="h-4 w-4 ml-2" />
              </Button>
            </CardTitle>
            <p className="text-slate-500 text-sm">Review events by priority level and manage safety incidents</p>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-3">
              {events.slice(0, 5).map((event) => (
                <div 
                  key={event.id} 
                  className={`flex items-center justify-between p-4 border rounded-lg cursor-pointer hover:bg-slate-50 transition-all duration-200 ${
                    event.severity === "high" 
                      ? 'border-red-300 bg-red-50/30' 
                      : event.unread 
                        ? 'border-slate-200 bg-slate-50/30' 
                        : 'border-slate-200 bg-white'
                  }`}
                  onClick={() => handleReviewClick(event.id)}
                >
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-1.5 bg-slate-100 rounded-md">
                        <Video className="h-4 w-4 text-slate-600" />
                      </div>
                      <Badge
                        variant="outline"
                        className={`text-xs px-2 py-1 font-medium border-2 ${
                          event.severity === "high"
                            ? "bg-red-50 text-red-700 border-red-300"
                            : event.severity === "medium"
                              ? "bg-yellow-50 text-yellow-700 border-yellow-300"
                              : "bg-green-50 text-green-700 border-green-300"
                        }`}
                      >
                        {event.severity === "high" ? "High" : event.severity === "medium" ? "Medium" : "Low"}
                      </Badge>
                    </div>
                    <div>
                      <span className="font-medium text-slate-900 text-sm">{event.driver}</span>
                      <span className="text-slate-500 text-xs ml-3">{event.time}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    {event.unread && (
                      <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleMarkAsRead(event.id)
                      }}
                      className="h-7 w-7 p-0 text-slate-500 hover:text-slate-700 hover:bg-slate-100"
                    >
                      <EyeOff className="h-4 w-4" />
                    </Button>
                    <ChevronRight className="h-4 w-4 text-slate-400" />
                  </div>
                </div>
              ))}
            </div>
            {highPriorityEvents > 0 && (
              <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="p-1.5 bg-amber-100 rounded-md">
                    <AlertTriangle className="h-4 w-4 text-amber-600" />
                  </div>
                  <span className="text-sm font-medium text-amber-800">
                    {highPriorityEvents} high-priority events require immediate attention
                  </span>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Edge-AI Coaching Analysis - Focus on Effectiveness Outliers */}
        <Card className="border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="pb-6">
            <CardTitle className="flex items-center space-x-3 text-lg">
              <div className="p-2 bg-slate-100 rounded-lg">
                <Brain className="h-5 w-5 text-slate-600" />
              </div>
              <span>Edge-AI Coaching Analysis</span>
            </CardTitle>
            <p className="text-slate-500 text-sm">DSA warning effectiveness - focus on outliers</p>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-3">
              {coachingAnalysis.filter(analysis => analysis.isOutlier).map((analysis) => {
                const Icon = analysis.icon
                return (
                  <div key={analysis.eventType} className="flex items-center justify-between p-4 border border-slate-200 bg-white rounded-lg hover:bg-slate-50 transition-all duration-200">
                    <div className="flex items-center space-x-3">
                      <div className="p-1.5 bg-slate-100 rounded-md">
                        <Icon className="h-4 w-4 text-slate-600" />
                      </div>
                      <div>
                        <span className="font-medium text-slate-900 text-sm">{analysis.eventType}</span>
                        <div className="text-slate-500 text-xs mt-1">
                          {analysis.alarmCount} warnings → {analysis.eventCount} events
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="text-right">
                        <div className="text-sm font-medium text-slate-900">{analysis.effectiveness}%</div>
                        <div className="text-slate-500 text-xs">effective</div>
                      </div>
                      <div className={`w-3 h-3 rounded-full ${
                        analysis.effectiveness >= 70 ? "bg-green-500" : 
                        analysis.effectiveness >= 50 ? "bg-yellow-500" : "bg-red-500"
                      }`}></div>
                    </div>
                  </div>
                )
              })}
            </div>
            <div className="mt-6 pt-4 border-t border-slate-200">
              <div className="text-xs text-slate-500 mb-3">
                <strong>Formula:</strong> (Warnings - Events) / Warnings × 100
              </div>
              <Button variant="outline" className="w-full border-slate-300 text-slate-700 hover:bg-slate-50 hover:border-slate-400 py-2 text-sm" onClick={() => router.push('/coaching-analysis')}>
                View Coaching Analysis
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
