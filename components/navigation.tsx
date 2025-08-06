"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { LayoutDashboard, Video, Map, User, Settings, Bell, Menu, X } from "lucide-react"
import { useState } from "react"

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard, description: "Overview & Analytics" },
  { href: "/videos", label: "Videos", icon: Video, description: "Event Recordings" },
  { href: "/map", label: "Map", icon: Map, description: "Fleet Tracking" },
  { href: "/driver/john-doe", label: "Driver Profile", icon: User, description: "Driver Details" },
]

export function Navigation() {
  const pathname = usePathname()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <>
      {/* Top Navigation Bar */}
      <nav className="bg-sidebar text-white border-b border-gray-700 shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo and Brand */}
            <div className="flex items-center">
              <div className="flex-shrink-0 flex items-center">
                <img src="/logo-black.png" alt="Logo" className="h-8 w-auto object-contain" />
              </div>
              
              {/* Desktop Navigation Items */}
              <div className="hidden md:ml-10 md:flex md:space-x-1">
                {navItems.map((item) => {
                  const Icon = item.icon
                  const isActive =
                    pathname === item.href || (item.href === "/driver/john-doe" && pathname.startsWith("/driver/"))

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "group flex items-center px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 relative hover:scale-105",
                        isActive 
                          ? "bg-blue-600 text-white shadow-lg" 
                          : "text-gray-300 hover:bg-gray-700 hover:text-white"
                      )}
                    >
                      <Icon className={cn(
                        "h-4 w-4 mr-2 transition-colors duration-200",
                        isActive ? "text-white" : "text-gray-400 group-hover:text-gray-300"
                      )} />
                      <span>{item.label}</span>
                    </Link>
                  )
                })}
              </div>
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center space-x-3">
              {/* Notifications */}
              <Link
                href="/notifications"
                className="relative p-2 text-gray-300 hover:text-white hover:bg-gray-700 rounded-lg transition-all duration-200 group hover:scale-105"
              >
                <Bell className="h-5 w-5" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                <span className="sr-only">Notifications</span>
              </Link>

              {/* Settings */}
              <Link
                href="/settings"
                className="p-2 text-gray-300 hover:text-white hover:bg-gray-700 rounded-lg transition-all duration-200 hover:scale-105"
              >
                <Settings className="h-5 w-5" />
                <span className="sr-only">Settings</span>
              </Link>

              {/* User Profile */}
              <div className="hidden md:flex items-center space-x-3 pl-3 border-l border-gray-600">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center shadow-sm">
                  <User className="h-4 w-4 text-white" />
                </div>
                <div className="hidden lg:block">
                  <div className="text-sm font-medium text-white">Safety Manager</div>
                  <div className="text-xs text-gray-400">admin@fleet.com</div>
                </div>
              </div>

              {/* Mobile menu button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 text-gray-300 hover:text-white hover:bg-gray-700 rounded-lg transition-all duration-200"
              >
                {isMobileMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
                <span className="sr-only">Toggle mobile menu</span>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-700 bg-sidebar shadow-lg animate-in slide-in-from-top-2 duration-200">
            <div className="px-4 py-3 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon
                const isActive =
                  pathname === item.href || (item.href === "/driver/john-doe" && pathname.startsWith("/driver/"))

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={cn(
                      "flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200",
                      isActive 
                        ? "bg-blue-600 text-white" 
                        : "text-gray-300 hover:bg-gray-700 hover:text-white"
                    )}
                  >
                    <Icon className={cn(
                      "h-4 w-4 mr-3 transition-colors duration-200",
                      isActive ? "text-white" : "text-gray-400"
                    )} />
                    <div>
                      <div>{item.label}</div>
                      <div className={cn(
                        "text-xs transition-colors duration-200",
                        isActive ? "text-white/70" : "text-gray-500"
                      )}>
                        {item.description}
                      </div>
                    </div>
                  </Link>
                )
              })}
              
              {/* Mobile User Profile */}
              <div className="pt-4 mt-4 border-t border-gray-700">
                <div className="flex items-center space-x-3 px-4 py-3">
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                    <User className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-white">Safety Manager</div>
                    <div className="text-xs text-gray-400">admin@fleet.com</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  )
}
