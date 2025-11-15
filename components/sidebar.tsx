"use client";

import Link from "next/link";
import { useState } from "react";
import {
  LayoutDashboard,
  Users,
  Truck,
  Gift,
  AlertCircle,
  DollarSign,
  Settings,
  HelpCircle,
  Menu,
  X,
  ChevronDown,
  Notebook as LogBook,
} from "lucide-react";

export function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/", badge: null },
    { icon: Users, label: "Users", href: "#", badge: "8" },
    {
      icon: LayoutDashboard,
      label: "All Listings",
      href: "/marketplace",
      badge: null,
      hasDropdown: true,
    },
    { icon: Truck, label: "Delivery Jobs", href: "#", badge: "5" },
    { icon: Gift, label: "Delivery Offers", href: "#", badge: null },
    {
      icon: Gift,
      label: "Marketplace",
      href: "/marketplace",
      badge: "5",
      isActive: true,
    },
    { icon: Gift, label: "Flex Reward", href: "#", badge: null },
    { icon: AlertCircle, label: "Disputes", href: "#", badge: null },
    {
      icon: DollarSign,
      label: "Transactions",
      href: "#",
      badge: null,
      hasDropdown: true,
    },
    { icon: HelpCircle, label: "User Support Ticket", href: "#", badge: null },
    {
      icon: Settings,
      label: "Settings",
      href: "#",
      badge: null,
      hasDropdown: true,
    },
    { icon: HelpCircle, label: "User Support Ticket", href: "#", badge: null },
    { icon: LogBook, label: "Blog & Broadcast", href: "#", badge: null },
    { icon: LayoutDashboard, label: "Templates", href: "#", badge: null },
    { icon: LogBook, label: "Audit Logs", href: "#", badge: null },
  ];

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 left-6 z-50 md:hidden p-2 rounded-lg bg-[#142F7C] text-white hover:bg-[#1E3A8A] transition-colors"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      <div>
        <aside
          className={`lg:fixed md:relative left-0 lg:top-15 md:top-0 h-screen w-64 bg-[#1E3A8A] text-white transition-transform duration-300 md:translate-x-0 overflow-y-auto no-scrollbar ${
            isOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {/* Logo Section - hidden on desktop
          <div className="p-6 border-b border-[#1E3A8A] hidden md:block">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#F97316] rounded-lg flex items-center justify-center font-bold text-white">
                F
              </div>
              <div>
                <h1 className="font-bold text-lg">FLEX</h1>
                <p className="text-xs opacity-90">Delivery</p>
              </div>
            </div>
          </div> */}

            <div className="bg-[#142F7C] m-4 rounded-2xl">

          {/* Main Menu */}
          <nav className="p-4 space-y-2 flex-1 overflow-y-auto">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = item.isActive || item.href === "/marketplace";
              return (
                <div key={item.label}>
                  <Link
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors relative ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "text-white/80 hover:bg-white/10"
                    }`}
                  >
                    <Icon size={20} />
                    <span className="text-sm font-medium flex-1">
                      {item.label}
                    </span>
                    {item.badge && (
                      <span className="bg-[#F97316] text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                        {item.badge}
                      </span>
                    )}
                    {item.hasDropdown && <ChevronDown size={16} />}
                  </Link>
                </div>
              );
            })}
          </nav>

          {/* Bottom Section */}
          <div className="p-4 border-t border-[#1E3A8A]">
            <div className="bg-white/10 rounded-lg p-3 text-center">
              <p className="text-xs font-bold text-white">Dev</p>
              <p className="text-xs text-white/60">v2.0</p>
            </div>
          </div>
            </div>
        </aside>
        {/* Mobile Overlay */}
        {isOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-30 md:hidden"
            onClick={() => setIsOpen(false)}
          />
        )}
      </div>
    </>
  );
}
