"use client"

import { TrendingUp } from "lucide-react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const chartData = [
  { month: "Jan", value: 40 },
  { month: "Feb", value: 50 },
  { month: "Mar", value: 45 },
  { month: "Apr", value: 70 },
  { month: "May", value: 85 },
  { month: "Jun", value: 90 },
]

const recentActivity = [
  { id: 1, company: "TechCorp India", date: "2025-11-10", value: "$150,000" },
  { id: 2, company: "Berlin Industries", date: "2025-11-09", value: "$200,000" },
  { id: 3, company: "Munich Export", date: "2025-11-08", value: "$120,000" },
  { id: 4, company: "Hamburg Trading", date: "2025-11-07", value: "$180,000" },
]

export default function Dashboard() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-[#2F4F6F] mb-2">Welcome back, TechVision GmbH</h2>
        <p className="text-sm text-[#2C2C2C]">Here's an overview of your business activity</p>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow p-4 border-l-4 border-[#2F4F6F] transition-all duration-300 hover:shadow-md">
          <p className="text-xs text-[#2C2C2C] font-semibold mb-2">Last Deal</p>
          <p className="text-2xl font-bold text-[#2F4F6F] mb-2">$250K</p>
          <p className="text-sm text-[#2C2C2C]">Berlin Steel Corp</p>
          <p className="text-xs text-[#B4C5D0] mt-1">Nov 9, 2025</p>
        </div>

        <div className="bg-white rounded-lg shadow p-4 border-l-4 border-[#B4C5D0] transition-all duration-300 hover:shadow-md">
          <p className="text-xs text-[#2C2C2C] font-semibold mb-2">Company Growth</p>
          <div className="flex items-center justify-between">
            <p className="text-2xl font-bold text-[#2F4F6F]">+28%</p>
            <TrendingUp size={24} className="text-[#2F4F6F]" />
          </div>
          <p className="text-xs text-[#B4C5D0] mt-2">vs last quarter</p>
        </div>

        <div className="bg-white rounded-lg shadow p-4 border-l-4 border-[#2F4F6F] transition-all duration-300 hover:shadow-md">
          <p className="text-xs text-[#2C2C2C] font-semibold mb-2">Verified Documents</p>
          <p className="text-2xl font-bold text-[#2F4F6F] mb-2">47</p>
          <p className="text-xs text-[#B4C5D0]">All documents verified</p>
        </div>

        <div className="bg-white rounded-lg shadow p-4 border-l-4 border-[#B4C5D0] transition-all duration-300 hover:shadow-md">
          <p className="text-xs text-[#2C2C2C] font-semibold mb-2">Pending Requests</p>
          <p className="text-2xl font-bold text-[#2F4F6F] mb-2">3</p>
          <p className="text-xs text-[#B4C5D0]">Awaiting approval</p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-4">
          <h3 className="text-lg font-bold text-[#2F4F6F] mb-4">Trust Score Over Time</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#B4C5D0" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#F5F7FA",
                  border: "1px solid #2F4F6F",
                  borderRadius: "6px",
                  fontSize: "12px",
                }}
              />
              <Line type="monotone" dataKey="value" stroke="#2F4F6F" strokeWidth={2} dot={{ fill: "#2F4F6F", r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-lg shadow p-4">
          <h3 className="text-lg font-bold text-[#2F4F6F] mb-4">Company Growth</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#B4C5D0" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#F5F7FA",
                  border: "1px solid #2F4F6F",
                  borderRadius: "6px",
                  fontSize: "12px",
                }}
              />
              <Line type="monotone" dataKey="value" stroke="#B4C5D0" strokeWidth={2} dot={{ fill: "#B4C5D0", r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity Table */}
      <div className="bg-white rounded-lg shadow p-4">
        <h3 className="text-lg font-bold text-[#2F4F6F] mb-4">Recent Activity</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#B4C5D0]">
                <th className="px-3 py-2 text-left text-xs font-bold text-[#2F4F6F]">Company</th>
                <th className="px-3 py-2 text-left text-xs font-bold text-[#2F4F6F]">Date</th>
                <th className="px-3 py-2 text-left text-xs font-bold text-[#2F4F6F]">Deal Value</th>
              </tr>
            </thead>
            <tbody>
              {recentActivity.map((activity) => (
                <tr
                  key={activity.id}
                  className="border-b border-[#B4C5D0] hover:bg-[#F5F7FA] transition-all duration-300"
                >
                  <td className="px-3 py-2 text-xs text-[#2C2C2C] font-medium">{activity.company}</td>
                  <td className="px-3 py-2 text-xs text-[#2C2C2C]">{activity.date}</td>
                  <td className="px-3 py-2 text-xs font-bold text-[#2F4F6F]">{activity.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
