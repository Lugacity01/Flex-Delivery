"use client";
import React, { useState } from "react";
import { Filter, ArrowUpDown, Columns, Calendar } from "lucide-react";

export function MarketplaceFilters() {
  const [showAdvanced, setShowAdvanced] = useState(true);

  return (
    <section className="mb-6">
      {/* Top Toolbar */}
      <div className="flex flex-col md:flex-row items-start mb-5 md:items-center justify-between gap-4">
        {/* Search */}
        <div className="w-full md:w-auto md:flex-1">
          <div
            className="flex items-center gap-3 px-3 py-2 rounded-md 
              bg-[#F9FAFB] border"
            style={{ borderColor: "rgba(228,231,236,0.9)" }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              className="text-[#98A2B3]"
            >
              <path
                d="M21 21l-4.35-4.35"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <circle
                cx="11"
                cy="11"
                r="6"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>
            <input
              placeholder="Search assets"
              className="w-full bg-transparent outline-none text-sm text-[#0F172A]"
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 text-sm text-[#475467]">
          <button className="px-2 py-1 rounded hover:bg-[#F7F8F9]">
            Reset
          </button>

          <button className="flex items-center gap-2 px-2 py-1 rounded hover:bg-[#F7F8F9]">
            <ArrowUpDown size={16} />
            Sort
          </button>

          <button
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="flex items-center gap-2 px-2 py-1 rounded hover:bg-[#F7F8F9]"
          >
            <Filter size={16} />
            Advanced filter
          </button>

          <button className="flex items-center gap-2 px-2 py-1 rounded hover:bg-[#F7F8F9]">
            <Columns size={16} />
            Select Columns
          </button>

          <button className="flex items-center gap-2 px-2 py-1 rounded hover:bg-[#F7F8F9]">
            <Calendar size={16} />
            Date
          </button>
        </div>
      </div>


      <div
        className="bg-[#FBFCFE] border rounded-xl p-5 shadow-sm"
        style={{ borderColor: "rgba(228,231,236,0.8)" }}
      >
        <h2 className="font-bold">Filter Advance</h2>
        {/* Advanced Filter */}
        {showAdvanced && (
          <div
            className="mt-4 pt-2"
            style={{ borderColor: "rgba(228,231,236,0.8)" }}
          >
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[
                ["Item Title", "Any"],
                ["Location", "Any"],
                ["Ad Selling Mode", "Any"],
                ["Status", "Any"],
              ].map(([label, defaultOption], i) => (
                <div key={i}>
                  <label className="block text-xs text-[#475467] mb-2">
                    {label}
                  </label>
                  <select
                    className="w-full px-3 py-2 border rounded bg-white
                    text-sm"
                    style={{ borderColor: "rgba(228,231,236,0.9)" }}
                  >
                    <option>{defaultOption}</option>
                  </select>
                </div>
              ))}

              {/* Price + Date Inputs */}
              {[
                "From: Minimum Amount",
                "To: Maximum Amount",
                "From dd/mm/yyyy",
                "To dd/mm/yyyy",
              ].map((label, i) => (
                <div key={i}>
                  <label className="block text-xs text-[#475467] mb-2">
                    {label}
                  </label>
                  <input
                    placeholder={label}
                    className="w-full px-3 py-2 border rounded bg-white text-sm"
                    style={{ borderColor: "rgba(228,231,236,0.9)" }}
                  />
                </div>
              ))}
            </div>

            <div className="mt-4 flex gap-2">
              <button
                className="px-4 py-2 border rounded text-sm"
                style={{ borderColor: "rgba(228,231,236,0.9)" }}
              >
                Reset
              </button>
              <button className="px-4 py-2 rounded text-sm bg-[#F04438] text-white">
                Apply filter
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
