'use client'

import { X } from "lucide-react"
import { DeliveryDetails } from "@/components/delivery-details"

export function DeliveryDetailsModal({ isOpen, onClose }: any) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex justify-center items-center p-4">
      
      <div 
        className="bg-white w-full max-w-6xl rounded-xl shadow-xl relative flex flex-col"
        style={{ height: "90vh" }}   // FIXED HEIGHT MODAL
      >
        {/* Top Sticky Header + Close Button */}
        <div className="flex justify-between items-center px-6 py-4 border-b sticky top-0 bg-white z-20"
          style={{ borderColor: "#E4E7EC" }}
        >
          <h2 className="text-lg font-semibold text-[#0F172A]">Delivery Details</h2>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100"
          >
            <X size={20} />
          </button>
        </div>

        {/* SCROLLABLE CONTENT */}
        <div className="overflow-y-auto p-0" style={{ scrollbarWidth: "thin" }}>
          <DeliveryDetails />
        </div>

      </div>
    </div>
  )
}
