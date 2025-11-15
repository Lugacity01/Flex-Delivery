"use client";

import { ChevronDown, Download, Package, Truck, FileText } from "lucide-react";
import Image from "next/image";

export function DeliveryDetails() {
  return (
    <div className="p-6 md:p-8 space-y-8">
      {/* HEADER */}
      <div
        className="flex items-center justify-between border-b pb-4"
        style={{ borderColor: "#E4E7EC" }}
      >
        <h1 className="text-2xl font-semibold text-[#0F172A]">
          Delivery Details
        </h1>

        <button
          className="flex items-center gap-2 px-4 py-2 bg-white border rounded-lg hover:bg-gray-50 transition shadow-sm"
          style={{ borderColor: "#E4E7EC" }}
        >
          <Download size={18} />
          <span className="text-sm font-medium">Export</span>
        </button>
      </div>

      {/* Sell Ad Info */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-[#475467]">
          Sell Ad: <span className="font-semibold text-[#0F172A]">AD-1258</span>
          <span className="ml-2 inline-block text-green-600 font-medium">
            ● Active
          </span>
        </p>
        <ChevronDown size={20} className="text-[#98A2B3]" />
      </div>

      {/* TOP 3 SECTIONS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* PACKAGE IMAGES SECTION */}
        <div
          className="border rounded-xl p-6 shadow-sm"
          style={{ borderColor: "#E4E7EC" }}
        >
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2 h-2 bg-[#FEC84B] rounded-full"></span>
            <p className="text-sm text-[#475467]">25 Views</p>
          </div>

          <div className="w-full h-56 bg-[#F5F6F8] rounded-lg flex items-center justify-center">
            <Image
              src="/box.png"
              width={240}
              height={200}
              alt="Package"
              className="object-contain"
            />
          </div>

          <div className="grid grid-cols-4 gap-3 mt-4">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="h-20 bg-[#F5F6F8] rounded-lg flex items-center justify-center"
              >
                <Image
                  src="/box.png"
                  width={60}
                  height={60}
                  alt="Small box"
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </div>

        {/* PICK UP & DELIVERY DETAILS */}
        <div
          className="border rounded-xl p-6 shadow-sm space-y-4"
          style={{ borderColor: "#E4E7EC" }}
        >
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <Truck size={18} /> Pick up & Delivery Details
          </h2>

          <div className="space-y-2 text-sm">
            <p>
              <span className="text-[#98A2B3]">Created at:</span> 25th Aug 2025
            </p>
            <p>
              <span className="text-[#98A2B3]">Ad Expiry date:</span> 25th Aug
              2027
            </p>
            <p>
              <span className="text-[#98A2B3]">Pickup Type:</span> From Sender’s
              location
            </p>
            <p>
              <span className="text-[#98A2B3]">Delivery Type:</span> PP, Direct
              Contact
            </p>
          </div>

          <div className="pt-2">
            <h3 className="font-semibold mb-2">Pick up Details:</h3>
            <div className="space-y-1 text-sm">
              <p>
                <span className="text-[#98A2B3]">Name:</span> Adebayo Ojoba
              </p>
              <p>
                <span className="text-[#98A2B3]">Address:</span> 24 Akonwonjo
                Road, Egbeda
              </p>
              <p>
                <span className="text-[#98A2B3]">Phone:</span> +2348037456908
              </p>
            </div>
          </div>
        </div>

        {/* PACKAGE DETAILS */}
        <div
          className="border rounded-xl p-6 shadow-sm"
          style={{ borderColor: "#E4E7EC" }}
        >
          <h2 className="text-lg font-semibold flex items-center gap-2 mb-3">
            <Package size={18} /> Package Details
          </h2>

          <div className="text-sm space-y-2">
            {/* <p><span className="text-[#98A2B3]">Title:</span> New Samsung Galaxy S10</span></p> */}
            <p>
              <span className="text-[#98A2B3]">Category:</span> Electronics
            </p>
            <p>
              <span className="text-[#98A2B3]">Product Category:</span> Multi
              Category
            </p>
            <p>
              <span className="text-[#98A2B3]">Package Weight:</span> 5kg
            </p>
            <p>
              <span className="text-[#98A2B3]">Monetary Worth:</span> ₦60,000
            </p>
            <p>
              <span className="text-[#98A2B3]">Pickup Preference:</span> No
              Vehicle
            </p>
            <p>
              <span className="text-[#98A2B3]">Invoice Recipient:</span> Sender
            </p>
          </div>
        </div>
      </div>

      {/* SELLER • BUYER • DISPATCH SECTION */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* SELLER CARD */}
        <div
          className="border bg-[#FBFCFE]  rounded-xl p-6 shadow-sm"
          style={{ borderColor: "#E4E7EC" }}
        >
          <h3 className="text-sm font-semibold text-[#0F172A] mb-3">Seller</h3>

          <div className="flex bg-white shadow-lg p-2 rounded-2xl items-start gap-3">
            <Image
              src="https://randomuser.me/api/portraits/women/44.jpg"
              width={48}
              height={48}
              className="rounded-full"
              alt="seller"
            />

            <div>
              <p className="font-semibold text-[#0F172A]">
                Bright Azu – Sender
              </p>

              {/* Rating */}
              <p className="text-sm text-[#98A2B3] mt-1">★★★★★ 4.6</p>

              {/* Contact Icons */}
              <div className="flex items-center gap-3 mt-3 text-[#475467]">
                <button className="flex items-center gap-1 text-xs hover:text-[#0F172A]">
                  📞
                </button>
                <button className="flex items-center gap-1 text-xs hover:text-[#0F172A]">
                  💬
                </button>
                <button className="flex items-center gap-1 text-xs hover:text-[#0F172A]">
                  📍
                </button>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3 mt-3">
            <h2 className="text-sm text-[#98A2B3] whitespace-nowrap">
              Dispatch Views
            </h2>
            <div className="flex-1 h-px bg-[#E4E7EC]"></div>
          </div>
        </div>

        {/* BUYER CARD */}
        <div
          className="border bg-[#FBFCFE] rounded-xl p-6 shadow-sm"
          style={{ borderColor: "#E4E7EC" }}
        >
          <h3 className="text-sm font-semibold text-[#0F172A] mb-3">Buyer</h3>

          <div className="flex bg-white shadow-lg p-2 rounded-2xl items-start gap-3">
            <Image
              src="https://randomuser.me/api/portraits/women/45.jpg"
              width={48}
              height={48}
              className="rounded-full"
              alt="buyer"
            />

            <div>
              <p className="font-semibold text-[#0F172A]">
                Bright Azu – Receiver
              </p>

              {/* Rating */}
              <p className="text-sm text-[#98A2B3] mt-1">★★★★★ 4.6</p>
              {/* Contact Icons */}
              <div className="flex items-center gap-3 mt-3 text-[#475467]">
                <button className="flex items-center gap-1 text-xs hover:text-[#0F172A]">
                  📞
                </button>
                <button className="flex items-center gap-1 text-xs hover:text-[#0F172A]">
                  💬
                </button>
                <button className="flex items-center gap-1 text-xs hover:text-[#0F172A]">
                  📍
                </button>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3 mt-3">
            <h2 className="text-sm text-[#98A2B3] whitespace-nowrap">
              Dispatch Views
            </h2>
            <div className="flex-1 h-px bg-[#E4E7EC]"></div>
          </div>

          <div className="mt-3 text-sm space-y-1">
            <p className="flex justify-between items-center">
              <span className="text-[#98A2B3]">Purchase Date:</span> 25th Aug
              2025
            </p>
            <p className="flex justify-between items-center">
              <span className="text-[#98A2B3]">Purchase Mode:</span> Purchase
              Protection
            </p>
            <p className="flex justify-between items-center">
              <span className="text-[#98A2B3]">Linked Delivery Job:</span>{" "}
              PP-5698
            </p>
          </div>
        </div>

        {/* DISPATCH CARD */}
        <div
          className="border rounded-xl p-6 shadow-sm"
          style={{ borderColor: "#E4E7EC" }}
        >
         
        </div>
      </div>

  
    </div>
  );
}
