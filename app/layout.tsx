import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Navigation } from "@/components/navigation"
import { HighPriorityBanner } from "@/components/high-priority-banner"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Fleet Dashboard",
  description: "Monitor and manage fleet driver safety",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-gray-100">
          <Navigation />
          <HighPriorityBanner />
          <main className="flex-1">{children}</main>
        </div>
      </body>
    </html>
  )
}
