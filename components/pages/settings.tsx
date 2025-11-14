"use client"

import { Save, Moon, Sun } from "lucide-react"
import { useState } from "react"

export default function Settings() {
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [companyName, setCompanyName] = useState("TechVision GmbH")
  const [email, setEmail] = useState("contact@techvision.de")
  const [phone, setPhone] = useState("+49 30 123456")

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-2xl font-bold text-[#2F4F6F]">Settings</h2>

      {/* Dark Mode Toggle */}
      <div className="bg-white rounded-lg shadow-lg p-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-[#2F4F6F] mb-1">Dark Mode</h3>
            <p className="text-sm text-[#2C2C2C]">Toggle dark mode theme</p>
          </div>
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className={`relative w-12 h-12 rounded-full transition-all duration-300 flex items-center justify-center ${
              isDarkMode ? "bg-[#2F4F6F]" : "bg-[#B4C5D0]"
            }`}
          >
            {isDarkMode ? <Moon size={20} className="text-white" /> : <Sun size={20} className="text-white" />}
          </button>
        </div>
      </div>

      {/* Company Settings */}
      <div className="bg-white rounded-lg shadow-lg p-4 space-y-3">
        <h3 className="text-lg font-bold text-[#2F4F6F]">Company Information</h3>

        <div>
          <label className="block text-sm font-bold text-[#2F4F6F] mb-2">Company Name</label>
          <input
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            className="w-full px-3 py-2 border border-[#B4C5D0] rounded-lg text-xs focus:outline-none focus:border-[#2F4F6F] transition-all duration-300"
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-[#2F4F6F] mb-2">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3 py-2 border border-[#B4C5D0] rounded-lg text-xs focus:outline-none focus:border-[#2F4F6F] transition-all duration-300"
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-[#2F4F6F] mb-2">Phone Number</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full px-3 py-2 border border-[#B4C5D0] rounded-lg text-xs focus:outline-none focus:border-[#2F4F6F] transition-all duration-300"
          />
        </div>

        <button className="flex items-center gap-2 bg-[#2F4F6F] text-white px-4 py-2 rounded-lg text-sm font-bold hover:shadow-lg transition-all duration-300 hover:scale-105">
          <Save size={16} />
          Save Changes
        </button>
      </div>

      {/* Security Section */}
      <div className="bg-white rounded-lg shadow-lg p-4">
        <h3 className="text-lg font-bold text-[#2F4F6F] mb-3">Security</h3>
        <button className="px-4 py-2 bg-[#B4C5D0] text-[#2F4F6F] rounded-lg text-sm font-bold hover:shadow-lg transition-all duration-300">
          Change Password
        </button>
      </div>
    </div>
  )
}
