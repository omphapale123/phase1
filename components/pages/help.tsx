"use client"

import { ChevronDown, MessageSquare } from "lucide-react"
import { useState } from "react"

const faqs = [
  {
    question: "How do I add a new partner?",
    answer:
      'Navigate to the Partners section and click "Add New Partner". Fill in the company information and submit. Your partner will receive an invitation email.',
  },
  {
    question: "What document formats are accepted?",
    answer: "We accept PDF, DOCX, XLSX, and JPG formats. All documents are verified and stored securely in our system.",
  },
  {
    question: "How often is my trust score updated?",
    answer:
      "Your trust score updates daily based on completed transactions, document verification, and partner feedback.",
  },
  {
    question: "Can I export my data?",
    answer:
      "Yes, you can export your data from the Documents section. All exports are encrypted and comply with GDPR standards.",
  },
  {
    question: "How do I contact support?",
    answer:
      'Click the "Contact Support" button below or email us at support@offshorbrucke.de. We respond within 24 hours.',
  },
]

export default function Help() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-2xl font-bold text-[#2F4F6F]">Help & Support</h2>

      {/* FAQ Accordion */}
      <div className="space-y-2">
        <h3 className="text-lg font-bold text-[#2F4F6F] mb-3">Frequently Asked Questions</h3>
        {faqs.map((faq, index) => (
          <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden">
            <button
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="w-full px-4 py-3 flex items-center justify-between hover:bg-[#F5F7FA] transition-all duration-300"
            >
              <h4 className="text-sm font-bold text-[#2F4F6F] text-left">{faq.question}</h4>
              <ChevronDown
                size={18}
                className={`text-[#2F4F6F] transition-transform duration-300 ${
                  openIndex === index ? "rotate-180" : ""
                }`}
              />
            </button>
            {openIndex === index && (
              <div className="px-4 py-3 border-t border-[#B4C5D0] bg-[#F5F7FA]">
                <p className="text-xs text-[#2C2C2C] leading-relaxed">{faq.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Contact Support */}
      <div className="bg-gradient-to-r from-[#2F4F6F] to-[#1B3A52] rounded-lg shadow-lg p-6 text-white">
        <div className="flex items-center gap-3 mb-3">
          <MessageSquare size={24} />
          <h3 className="text-lg font-bold">Still need help?</h3>
        </div>
        <p className="text-sm mb-4">Contact our support team and we'll get back to you within 24 hours.</p>
        <button className="px-6 py-2 bg-white text-[#2F4F6F] rounded-lg text-sm font-bold hover:shadow-lg transition-all duration-300 hover:scale-105">
          Contact Support
        </button>
      </div>
    </div>
  )
}
