"use client"

import { Search, X, TrendingUp, Loader } from "lucide-react"
import { useState } from "react"
import { getRandomCompanies } from "@/lib/company-data"

const partnerData = [
  { id: 1, name: "TechCorp India", country: "India", status: "Active", lastDeal: "2025-11-09" },
  { id: 4, name: "Delhi Manufacturers", country: "India", status: "Active", lastDeal: "2025-11-10" },
]

export default function Partners() {
  const [showModal, setShowModal] = useState(false)
  const [randomCompanies, setRandomCompanies] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(false)

  const handleFindPartner = () => {
    setIsLoading(true)
    setShowModal(true)

    setTimeout(() => {
      setRandomCompanies(getRandomCompanies(Math.floor(Math.random() * 11) + 10))
      setIsLoading(false)
    }, 6500) // 6.5 seconds
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-[#2F4F6F]">Partners</h2>
        <button
          onClick={handleFindPartner}
          className="flex items-center gap-2 bg-[#2F4F6F] text-white px-4 py-2 rounded-lg text-sm font-bold hover:shadow-md transition-all duration-300 hover:scale-105"
        >
          <Search size={16} />
          Find Partner
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search size={16} className="absolute left-3 top-3 text-[#B4C5D0]" />
        <input
          type="text"
          placeholder="Search partners..."
          className="w-full pl-10 pr-4 py-2 border border-[#B4C5D0] rounded-lg text-sm focus:outline-none focus:border-[#2F4F6F] transition-all duration-300"
        />
      </div>

      {/* Partners Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-[#F5F7FA] border-b border-[#B4C5D0]">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-bold text-[#2F4F6F]">Company Name</th>
              <th className="px-4 py-3 text-left text-xs font-bold text-[#2F4F6F]">Country</th>
              <th className="px-4 py-3 text-left text-xs font-bold text-[#2F4F6F]">Status</th>
              <th className="px-4 py-3 text-left text-xs font-bold text-[#2F4F6F]">Last Deal</th>
            </tr>
          </thead>
          <tbody>
            {partnerData.map((partner, idx) => (
              <tr
                key={partner.id}
                className={`border-b border-[#B4C5D0] hover:bg-[#F5F7FA] transition-all duration-300 ${idx === partnerData.length - 1 ? "border-b-0" : ""}`}
              >
                <td className="px-4 py-3 text-xs text-[#2C2C2C] font-medium">{partner.name}</td>
                <td className="px-4 py-3 text-xs text-[#2C2C2C]">{partner.country}</td>
                <td className="px-4 py-3 text-xs font-bold">
                  <span
                    className={`px-3 py-1 rounded text-xs ${partner.status === "Active" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"}`}
                  >
                    {partner.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-xs text-[#2C2C2C]">{partner.lastDeal}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl shadow-lg max-h-96 overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-[#2F4F6F]">Available Partners ({randomCompanies.length})</h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-[#B4C5D0] hover:text-[#2F4F6F] transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-12">
                <Loader size={40} className="text-[#2F4F6F] animate-spin mb-3" />
                <p className="text-sm text-[#2C2C2C] font-medium">Searching for partners...</p>
                <div className="flex gap-1 mt-4">
                  <div
                    className="w-2 h-2 bg-[#2F4F6F] rounded-full animate-bounce"
                    style={{ animationDelay: "0s" }}
                  ></div>
                  <div
                    className="w-2 h-2 bg-[#2F4F6F] rounded-full animate-bounce"
                    style={{ animationDelay: "0.2s" }}
                  ></div>
                  <div
                    className="w-2 h-2 bg-[#2F4F6F] rounded-full animate-bounce"
                    style={{ animationDelay: "0.4s" }}
                  ></div>
                </div>
              </div>
            ) : (
              <>
                {/* Companies List */}
                <div className="space-y-3">
                  {randomCompanies.map((company) => (
                    <div
                      key={company.id}
                      className="border border-[#B4C5D0] rounded-lg p-4 hover:bg-[#F5F7FA] transition-all duration-300"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <h4 className="font-bold text-sm text-[#2F4F6F]">{company.name}</h4>
                          <p className="text-xs text-[#2C2C2C] mt-1">{company.industry}</p>
                        </div>
                        <div className="flex items-center gap-1 bg-[#2F4F6F] text-white px-3 py-1 rounded-full text-xs font-bold">
                          <TrendingUp size={14} />
                          {company.score}/10
                        </div>
                      </div>
                      <p className="text-xs text-[#2C2C2C] line-clamp-2">{company.profile}</p>
                      <div className="flex items-center justify-between mt-3">
                        <span className="text-xs text-[#B4C5D0]">{company.state}, India</span>
                        <button className="text-xs bg-[#2F4F6F] text-white px-3 py-1 rounded hover:shadow-md transition-all">
                          View Details
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 pt-4 border-t border-[#B4C5D0]">
                  <button
                    onClick={() => {
                      setIsLoading(true)
                      setTimeout(() => {
                        setRandomCompanies(getRandomCompanies(Math.floor(Math.random() * 11) + 10))
                        setIsLoading(false)
                      }, 6500)
                    }}
                    className="flex-1 px-3 py-2 bg-[#B4C5D0] text-[#2F4F6F] rounded-lg text-xs font-bold hover:bg-[#A0B0C0] transition-all duration-300"
                  >
                    Refresh List
                  </button>
                  <button
                    onClick={() => setShowModal(false)}
                    className="flex-1 px-3 py-2 bg-[#2F4F6F] text-white rounded-lg text-xs font-bold hover:shadow-md transition-all duration-300"
                  >
                    Close
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
