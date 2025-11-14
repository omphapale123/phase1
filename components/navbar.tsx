"use client"

import { Bell, User, ChevronDown } from "lucide-react"
import { useState } from "react"
import OffshoreBrückeLogo from "./navbar-logo"

export default function Navbar() {
  const [showDropdown, setShowDropdown] = useState(false)

  return (
    <nav className="bg-white border-b border-[#B4C5D0] shadow-sm">
      <div className="px-4 py-3 flex items-center justify-between">
        <div className="flex items-center">
          <OffshoreBrückeLogo />
        </div>

        <div className="flex items-center gap-4">
          <button className="relative p-2 hover:bg-[#F5F7FA] rounded-lg transition-all duration-300">
            <Bell size={18} className="text-[#2F4F6F]" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          <div className="relative">
            <button
              onClick={() => setShowDropdown(!showDropdown)}
              className="flex items-center gap-2 px-2 py-2 hover:bg-[#F5F7FA] rounded-lg transition-all duration-300"
            >
              <div className="w-8 h-8 bg-gradient-to-br from-[#2F4F6F] to-[#B4C5D0] rounded-full flex items-center justify-center">
                <User size={16} className="text-white" />
              </div>
              <ChevronDown size={14} className="text-[#2C2C2C]" />
            </button>

            {showDropdown && (
              <div className="absolute right-0 mt-2 w-36 bg-white rounded-lg shadow-md border border-[#B4C5D0] overflow-hidden z-50">
                <button className="w-full px-3 py-2 text-left text-sm text-[#2C2C2C] hover:bg-[#F5F7FA] transition-all duration-300 font-medium">
                  Profile
                </button>
                <button className="w-full px-3 py-2 text-left text-sm text-[#2C2C2C] hover:bg-[#F5F7FA] transition-all duration-300 font-medium border-t border-[#B4C5D0]">
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
