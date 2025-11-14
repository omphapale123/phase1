"use client"

import { Upload, File, Download, Edit, Trash2 } from "lucide-react"

const documents = [
  { id: 1, name: "Company Certificate.pdf", type: "PDF", status: "Verified", date: "2025-11-10" },
  { id: 2, name: "Trade License.docx", type: "DOCX", status: "Verified", date: "2025-11-09" },
  { id: 3, name: "Bank Statement.pdf", type: "PDF", status: "Pending", date: "2025-11-08" },
  { id: 4, name: "Invoice Template.xlsx", type: "XLSX", status: "Verified", date: "2025-11-07" },
]

export default function Documents() {
  return (
    <div className="p-4 space-y-4">
      <h2 className="text-2xl font-bold text-[#2F4F6F]">Documents</h2>

      {/* Upload Area */}
      <div className="border-2 border-dashed border-[#B4C5D0] rounded-lg p-6 text-center hover:bg-[#F5F7FA] transition-all duration-300 cursor-pointer">
        <Upload size={32} className="mx-auto text-[#2F4F6F] mb-3" />
        <p className="text-lg font-bold text-[#2F4F6F] mb-1">Drag and drop your files</p>
        <p className="text-sm text-[#2C2C2C]">or click to browse</p>
      </div>

      {/* Buttons */}
      <div className="flex gap-3">
        <button className="px-4 py-2 bg-[#2F4F6F] text-white rounded-lg text-sm font-bold hover:shadow-lg transition-all duration-300 hover:scale-105">
          Upload New
        </button>
      </div>

      {/* Documents Table */}
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-[#F5F7FA] border-b border-[#B4C5D0]">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-bold text-[#2F4F6F]">File Name</th>
              <th className="px-4 py-3 text-left text-xs font-bold text-[#2F4F6F]">Type</th>
              <th className="px-4 py-3 text-left text-xs font-bold text-[#2F4F6F]">Status</th>
              <th className="px-4 py-3 text-left text-xs font-bold text-[#2F4F6F]">Last Updated</th>
              <th className="px-4 py-3 text-left text-xs font-bold text-[#2F4F6F]">Actions</th>
            </tr>
          </thead>
          <tbody>
            {documents.map((doc, idx) => (
              <tr
                key={doc.id}
                className={`border-b border-[#B4C5D0] hover:bg-[#F5F7FA] transition-all duration-300 ${idx === documents.length - 1 ? "border-b-0" : ""}`}
              >
                <td className="px-4 py-3 text-xs text-[#2C2C2C] font-medium flex items-center gap-2">
                  <File size={16} className="text-[#B4C5D0]" />
                  {doc.name}
                </td>
                <td className="px-4 py-3 text-xs text-[#2C2C2C]">{doc.type}</td>
                <td className="px-4 py-3 text-xs font-bold">
                  <span
                    className={`px-3 py-1 text-xs rounded-lg ${doc.status === "Verified" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}
                  >
                    {doc.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-xs text-[#2C2C2C]">{doc.date}</td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <button className="p-1 hover:bg-[#F5F7FA] rounded-lg transition-all duration-300">
                      <Download size={16} className="text-[#2F4F6F]" />
                    </button>
                    <button className="p-1 hover:bg-[#F5F7FA] rounded-lg transition-all duration-300">
                      <Edit size={16} className="text-[#B4C5D0]" />
                    </button>
                    <button className="p-1 hover:bg-[#F5F7FA] rounded-lg transition-all duration-300">
                      <Trash2 size={16} className="text-red-500" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
