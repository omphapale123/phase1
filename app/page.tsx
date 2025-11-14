"use client"

import { useState } from "react"
import Sidebar from "@/components/sidebar"
import Navbar from "@/components/navbar"
import Dashboard from "@/components/pages/dashboard"
import Partners from "@/components/pages/partners"
import Documents from "@/components/pages/documents"
import Settings from "@/components/pages/settings"
import Help from "@/components/pages/help"

export default function Home() {
  const [currentPage, setCurrentPage] = useState("dashboard")

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <Dashboard />
      case "partners":
        return <Partners />
      case "documents":
        return <Documents />
      case "settings":
        return <Settings />
      case "help":
        return <Help />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="flex h-screen bg-[#F5F7FA]">
      <Sidebar currentPage={currentPage} onPageChange={setCurrentPage} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-auto">{renderPage()}</main>
      </div>
    </div>
  )
}
