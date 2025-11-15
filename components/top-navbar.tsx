'use client'

import { Search, Bell, ChevronDown, Menu, X, ArrowLeft } from 'lucide-react'
import { useState } from 'react'
import Link from 'next/link'


export function TopNavbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isProfileOpen, setIsProfileOpen] = useState(false)

  return (
    <nav className="sticky top-0 left-0 right-0 h-16 bg-white border-b border-[#E7E8E9] z-40 flex items-center px-4 md:px-6">
      <div className="w-full flex items-center justify-between gap-4">

        {/* LEFT SECTION */}
        <div className="flex items-center gap-4 shrink-0">

          {/* Logo */}
          <Link href="/marketplace" className="flex items-center gap-2">
            <img
              src={"/logo.png"}
              alt="logo"
              className="w-36 h-auto object-contain"
            />
          </Link>

          {/* Back Button */}
          <button className="p-2 rounded-lg border border-[#E7E8E9] hover:bg-[#F7F8F9] transition">
            <ArrowLeft size={20} className="text-[#0C1821]" />
          </button>
        </div>

        {/* SEARCH BAR */}
        <div className="hidden md:flex flex-1 max-w-xl items-center gap-2 px-4 py-2 bg-[#F7F8F9] border border-[#E7E8E9] rounded-lg shadow-sm">
          <Search size={18} className="text-[#6D747A]" />
          <input
            type="text"
            placeholder="Search for anything"
            className="w-full bg-transparent text-sm text-[#0C1821] placeholder:text-[#999999] outline-none"
          />
        </div>

        {/* RIGHT SECTION */}
        <div className="hidden md:flex items-center gap-6">

          {/* QUICK ACTIONS */}
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-1 text-[#0C1821] text-sm font-medium hover:bg-[#F7F8F9] px-2 py-1 rounded-lg transition">
              <ChevronDown size={16} className="text-[#0C1821]" />
              <span>Quick actions</span>
            </button>

            {/* Vertical Divider */}
            <div className="w-px h-6 bg-[#E7E8E9]"></div>
          </div>

          {/* Notifications */}
          <button className="relative p-2 hover:bg-[#F7F8F9] rounded-lg transition">
            <Bell size={20} className="text-[#0C1821]" />
            <span className="absolute top-1 right-1 w-4 h-4 bg-[#F97316] text-white text-xs font-bold rounded-full flex items-center justify-center">
              2
            </span>
          </button>

          {/* USER AVATARS */}
          <div className="flex items-center -space-x-3">
            {[
              "https://randomuser.me/api/portraits/women/44.jpg",
              "https://randomuser.me/api/portraits/women/45.jpg",
              "https://randomuser.me/api/portraits/women/46.jpg",
              "https://randomuser.me/api/portraits/women/47.jpg",
            ].map((src, i) => (
              <img
                key={i}
                src={src}
                alt="user"
                className="w-8 h-8 rounded-full border-2 border-white object-cover cursor-pointer hover:z-10 transition"
              />
            ))}
          </div>

          {/* PROFILE */}
          <div className="relative">
            <button
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex items-center gap-2 px-2 py-1 hover:bg-[#F7F8F9] rounded-lg transition group"
            >
              <div className="w-8 h-8 rounded-full bg-[#F7F8F9] border border-[#E7E8E9] flex items-center justify-center">
                <span className="text-[#0C1821] text-xs font-bold">BE</span>
              </div>

              <div className="text-left">
                <p className="text-sm font-semibold text-[#0C1821]">
                  Bright Eyegheleme
                </p>
                <p className="text-xs text-[#6D747A]">ADMIN</p>
              </div>

              <ChevronDown
                size={16}
                className="text-[#6D747A] group-hover:text-[#0C1821]"
              />
            </button>

            {/* DROPDOWN */}
            {isProfileOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white border border-[#E7E8E9] shadow-xl rounded-lg">
                <a className="block px-4 py-2 hover:bg-[#F7F8F9]">Profile</a>
                <a className="block px-4 py-2 hover:bg-[#F7F8F9]">Settings</a>
                <a className="block px-4 py-2 border-t border-[#E7E8E9] hover:bg-[#F7F8F9]">Logout</a>
              </div>
            )}
          </div>
        </div>

        {/* MOBILE MENU TOGGLE */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 hover:bg-[#F7F8F9] rounded-lg"
        >
          {isOpen ? (
            <X size={24} className="text-[#0C1821]" />
          ) : (
            <Menu size={24} className="text-[#0C1821]" />
          )}
        </button>
      </div>
    </nav>
  )
}
