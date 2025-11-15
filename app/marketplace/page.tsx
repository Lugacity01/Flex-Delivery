
import { MarketplaceStats } from "@/components/marketplace-stats";
import { MarketplaceFilters } from "@/components/marketplace-filters";
import { MarketplaceTable } from "@/components/marketplace-table";
import { Sidebar } from "@/components/sidebar";
import { Upload } from "lucide-react";

export default function MarketplacePage() {
  return (
    <div className="min-h-screen flex bg-[#FBFCFE]">
      {/* Sidebar */}
      <Sidebar />

     <main className="flex-1  pt-20 md:pt-10 md:ml-64 px-4 md:px-8 pb-10">
  
  {/* Marketplace + Export */}
  <div className="mb-6 flex items-center justify-between">
    <h1 className="text-2xl font-bold text-[#0C1821]">Marketplace</h1>

    <button
      className="flex items-center gap-2 px-4 py-2 bg-white border rounded-lg 
                 text-sm font-medium text-[#0F172A] hover:bg-[#F9FAFB] transition"
      style={{ borderColor: "rgba(228,231,236,0.9)" }}
    >
      <Upload size={16} className="text-[#475467]" />
      Export
    </button>
  </div>

  <div className="bg-white border rounded-xl p-6 shadow-sm">

  <MarketplaceStats />
  <MarketplaceFilters />
  <MarketplaceTable />
  </div>

</main>
    </div>
  );
}
