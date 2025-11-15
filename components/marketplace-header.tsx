'use client'

import { Search, Download } from 'lucide-react'
import { useState } from 'react'

export function MarketplaceHeader() {
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <div className="bg-background border-b border-border sticky top-0 z-20">
      <div className="px-4 md:px-8 py-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">
              Marketplace
            </h1>
            <p className="text-muted-foreground text-sm mt-1">
              Manage and view all marketplace listings
            </p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/90 transition-colors w-fit">
            <Download size={18} />
            <span className="text-sm font-medium">Export</span>
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
          <input
            type="text"
            placeholder="Search for anything..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-border rounded-lg bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>
      </div>
    </div>
  )
}
