"use client"

import { LayoutDashboard, Users, FileText, Settings, HelpCircle } from "lucide-react"

interface SidebarProps {
  currentPage: string
  onPageChange: (page: string) => void
}

export default function Sidebar({ currentPage, onPageChange }: SidebarProps) {
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "partners", label: "Partners", icon: Users },
    { id: "documents", label: "Documents", icon: FileText },
    { id: "settings", label: "Settings", icon: Settings },
    { id: "help", label: "Help", icon: HelpCircle },
  ]

  return (
    <aside className="w-56 bg-[#1B1B1B] text-white shadow-lg">
      <div className="p-4">
        <div className="mb-6">
          <h2 className="text-lg font-bold text-[#B4C5D0]">Menu</h2>
        </div>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = currentPage === item.id
            return (
              <button
                key={item.id}
                onClick={() => onPageChange(item.id)}
                className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-300 ${
                  isActive ? "bg-[#2F4F6F] text-white shadow-md" : "text-[#B4C5D0] hover:bg-[#2F4F6F] hover:text-white"
                }`}
              >
                <Icon size={18} />
                {item.label}
              </button>
            )
          })}
        </nav>
      </div>
    </aside>
  )
}
