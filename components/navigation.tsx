"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Shield, Video, Map, User } from "lucide-react"

const navItems = [
  { href: "/", label: "Safety Center", icon: Shield },
  { href: "/videos", label: "Videos", icon: Video },
  { href: "/map", label: "Map", icon: Map },
  { href: "/driver/john-doe", label: "Driver Profile", icon: User },
]

export function Navigation() {
  const pathname = usePathname()

  return (
    <nav className="w-64 bg-sidebar text-white p-6">
      <div className="w-full flex items-center justify-center mb-4" style={{ height: 72 }}>
        {/* Smaller logo and less space below for a more compact sidebar */}
        <img src="/logo-black.png" alt="Logo" className="h-full max-h-12 w-auto object-contain" />
      </div>

      <ul className="space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive =
            pathname === item.href || (item.href === "/driver/john-doe" && pathname.startsWith("/driver/"))

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  "flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors",
                  isActive ? "bg-blue-600 text-white" : "text-gray-300 hover:bg-gray-700 hover:text-white",
                )}
              >
                <Icon className="h-5 w-5" />
                <span>{item.label}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
