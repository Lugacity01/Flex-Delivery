'use client'

import { useState, useEffect, useRef } from 'react'
import { MoreHorizontal } from 'lucide-react'
import { DeliveryDetailsModal } from '@/components/delivery-details-modal'

export function MarketplaceTable() {
  const [currentPage, setCurrentPage] = useState(1)
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [showDetails, setShowDetails] = useState(false)

  const itemsPerPage = 10
  const totalItems = 50

  const menuRef = useRef(null)

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: any) => {
      if (menuRef.current && !(menuRef.current as any).contains(event.target)) {
        setOpenMenu(null)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const toggleMenu = (id: string) => {
    setOpenMenu(openMenu === id ? null : id)
  }

  const listings = [
    { id: '3', seller: 'Justin Igwe', price: '₦1,000', location: 'Egbeda', mode: 'P. Protection, D. Contact', title: 'Used Iphone 12', date: '12th Oct. 2025', status: 'Pending' },
    { id: '556', seller: 'Yinka Adebiyi', price: '₦1,000', location: 'Egbeda', mode: 'P. Protection, D. Contact', title: 'New Fan Bosch', date: '12th Oct. 2025', status: 'Pending' },
    { id: '88', seller: 'Jude Abaga', price: '₦1,000', location: 'Egbeda', mode: 'Payment Protection', title: 'Fairly Used phone', date: '12th Oct. 2025', status: 'Pending' },
    { id: '89', seller: 'Bright Eyegheleme', price: '₦1,000', location: 'Egbeda', mode: 'P. Protection, D. Contact', title: 'Car Tyres', date: '12th Oct. 2025', status: 'Pending' },
    { id: '8', seller: 'Bright Eyegheleme', price: '₦1,000', location: 'Egbeda', mode: 'Direct Contact', title: "Children's Cloth", date: '12th Oct. 2025', status: 'Pending' },
    { id: '9', seller: 'Bright Eyegheleme', price: '₦1,000', location: 'Egbeda', mode: 'P. Protection, D. Contact', title: 'Used Curtains', date: '12th Oct. 2025', status: 'Pending' },
    { id: '97', seller: 'Bright Eyegheleme', price: '₦1,000', location: 'Egbeda', mode: 'Payment Protection', title: 'Used Fridge', date: '12th Oct. 2025', status: 'Pending' },
    { id: '4', seller: 'Bright Eyegheleme', price: '₦1,000', location: 'Egbeda', mode: 'Payment Protection', title: 'New Freezer', date: '12th Oct. 2025', status: 'Pending' },
    { id: '76', seller: 'Bright Eyegheleme', price: '₦1,000', location: 'Egbeda', mode: 'Payment Protection', title: 'New Iphone XR', date: '12th Oct. 2025', status: 'Pending' },
    { id: '78', seller: 'Bright Eyegheleme', price: '₦1,000', location: 'Egbeda', mode: 'Direct Contact', title: 'New Watch', date: '12th Oct. 2025', status: 'Pending' },
  ]

  return (
    <>
      <section
        className="bg-white border rounded-xl shadow-sm p-0 overflow-hidden"
        style={{ borderColor: 'rgba(228,231,236,0.8)' }}
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            {/* TABLE HEADER */}
            <thead>
              <tr
                className="border-b"
                style={{ borderColor: 'rgba(228,231,236,0.9)' }}
              >
                <th className="px-4 py-4 text-[13px] font-semibold text-[#0F172A] w-10">
                  <input type="checkbox" className="h-4 w-4" />
                </th>
                <th className="px-4 py-4 text-left text-[13px] font-semibold text-[#0F172A]">
                  Ad ID
                </th>
                <th className="px-4 py-4 text-left text-[13px] font-semibold text-[#0F172A]">
                  Seller Name
                </th>
                <th className="px-4 py-4 text-left text-[13px] font-semibold text-[#0F172A]">
                  Asking Price
                </th>
                <th className="px-4 py-4 text-left text-[13px] font-semibold text-[#0F172A]">
                  Item Location
                </th>
                <th className="px-4 py-4 text-left text-[13px] font-semibold text-[#0F172A]">
                  Selling Mode
                </th>
                <th className="px-4 py-4 text-left text-[13px] font-semibold text-[#0F172A]">
                  Ad Title
                </th>
                <th className="px-4 py-4 text-left text-[13px] font-semibold text-[#0F172A]">
                  Creation Date
                </th>
                <th className="px-4 py-4 text-left text-[13px] font-semibold text-[#0F172A]">
                  Status
                </th>
                <th className="px-4 py-4 text-left text-[13px] font-semibold text-[#0F172A]">
                  Actions
                </th>
              </tr>
            </thead>

            {/* TABLE BODY */}
            <tbody>
              {listings.map((listing) => (
                <tr
                  key={listing.id}
                  className="border-b hover:bg-[#F9FAFB] transition"
                  style={{ borderColor: 'rgba(228,231,236,0.5)' }}
                >
                  <td className="px-4 py-5 w-10">
                    <input type="checkbox" className="h-4 w-4" />
                  </td>

                  <td className="px-4 py-5 text-sm font-medium text-[#0F172A]">
                    {listing.id}
                  </td>
                  <td className="px-4 py-5 text-sm text-[#0F172A]">
                    {listing.seller}
                  </td>
                  <td className="px-4 py-5 text-sm font-semibold text-[#0F172A]">
                    {listing.price}
                  </td>
                  <td className="px-4 py-5 text-sm text-[#0F172A]">
                    {listing.location}
                  </td>
                  <td className="px-4 py-5 text-sm text-[#475467]">
                    {listing.mode}
                  </td>
                  <td className="px-4 py-5 text-sm text-[#0F172A]">
                    {listing.title}
                  </td>
                  <td className="px-4 py-5 text-sm text-[#475467]">
                    {listing.date}
                  </td>

                  {/* STATUS */}
                  <td className="px-4 py-5">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-[#FEC84B] rounded-full"></span>
                      <span className="text-sm text-[#B54708] font-medium">
                        {listing.status}
                      </span>
                    </div>
                  </td>

                  {/* ACTIONS + MENU */}
                  <td className="px-4 py-5 relative">
                    <button
                      onClick={() => toggleMenu(listing.id)}
                      className="p-2 hover:bg-[#F2F4F7] rounded-md transition"
                    >
                      <MoreHorizontal size={18} className="text-[#475467]" />
                    </button>

                    {/* DROPDOWN MENU */}
                    {openMenu === listing.id && (
                      <div
                        ref={menuRef}
                        className="absolute right-0 mt-2 w-48 bg-white border rounded-lg shadow-lg py-2 z-50"
                        style={{ borderColor: 'rgba(228,231,236,0.9)' }}
                      >
                        {/* <button className="w-full text-left px-4 py-2 text-sm hover:bg-[#F9FAFB]">
                          View Details
                        </button> */}

                        <button
                          onClick={() => {
                            toggleMenu(listing.id)
                            setShowDetails(true)
                          }}
                          className="w-full text-left px-4 py-2 text-sm hover:bg-[#F9FAFB]"
                        >
                          View Details
                        </button>
{/* 
                        <button className="w-full text-left px-4 py-2 text-sm hover:bg-[#F9FAFB]">
                          Edit Ad
                        </button>

                        <button className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-[#FFF1F1]">
                          Delete
                        </button> */}
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* PAGINATION */}
        <div
          className="flex flex-col md:flex-row md:items-center md:justify-between px-6 py-4 gap-3 border-t"
          style={{ borderColor: 'rgba(228,231,236,0.9)' }}
        >
          <p className="text-sm text-[#475467]">
            Items per page:{' '}
            <span className="font-semibold">10</span> • 1–10 of {totalItems}
          </p>

          <div className="flex items-center gap-2">
            {['First', '<', '>', 'Last'].map((label, i) => (
              <button
                key={i}
                className="px-3 py-1.5 border rounded-md text-sm font-medium text-[#0F172A] hover:bg-[#F2F4F7]"
                style={{ borderColor: 'rgba(228,231,236,0.9)' }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* DELIVERY MODAL */}
      <DeliveryDetailsModal
        isOpen={showDetails}
        onClose={() => setShowDetails(false)}
      />
    </>
  )
}
