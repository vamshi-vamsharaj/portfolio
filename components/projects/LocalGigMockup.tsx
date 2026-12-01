"use client";
import { useState } from "react";
import { MapPin, ShieldCheck } from "lucide-react";

type Category = "All" | "Cleaning" | "Repair" | "Delivery";

const GIGS = [
  {
    category: "Cleaning" as const,
    title: "Garden Cleanup & Trimming",
    location: "Gachibowli, Hyd",
    budget: "₹1,100",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  {
    category: "Repair" as const,
    title: "Home Painting & Wall Patch",
    location: "Madhapur, Hyd",
    budget: "₹2,800",
    badgeClass: "bg-indigo-50 text-indigo-700 border-indigo-200",
  },
  {
    category: "Delivery" as const,
    title: "Same-Day Document Courier",
    location: "Kondapur, Hyd",
    budget: "₹750",
    badgeClass: "bg-amber-50 text-amber-700 border-amber-200",
  },
];

const CATEGORIES: Category[] = ["All", "Cleaning", "Repair", "Delivery"];

export function LocalGigMockup() {
  const [filter, setFilter] = useState<Category>("All");

  const visibleGigs =
    filter === "All" ? GIGS : GIGS.filter((g) => g.category === filter);

  return (
    <div className="relative h-full w-full p-4 sm:p-6 flex items-center justify-center">
      {/* Subtle light aura */}
      <div
        aria-hidden="true"
        className="absolute -top-12 -right-12 w-64 h-64 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.16),transparent_70%)] pointer-events-none"
      />

      <div className="relative z-10 w-full max-w-[520px] rounded-xl bg-white border border-black/[0.08] shadow-[0_20px_50px_rgba(15,23,42,0.09)] overflow-hidden">
        {/* Browser bar */}
        <div className="flex items-center justify-between px-3.5 py-2.5 bg-[#f8f9fb] border-b border-black/[0.07]">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
            </div>
            <span className="font-mono text-[10px] text-slate-500 ml-1">
              localgig.vercel.app / tasks
            </span>
          </div>

          <span className="inline-flex items-center gap-1 font-mono text-[9.5px] text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
            <ShieldCheck className="w-2.5 h-2.5" />
            Verified Auth
          </span>
        </div>

        {/* Dashboard Body */}
        <div className="p-3.5 bg-[#fbfcfe] space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="text-[12.5px] font-semibold text-slate-900">
                LocalGig Marketplace
              </div>
              <div className="text-[10px] text-slate-500">
                Discover nearby gigs &amp; manage applications
              </div>
            </div>
            <span className="text-[10px] font-semibold text-white bg-blue-600 px-2.5 py-1 rounded-md shadow-sm">
              + Post Task
            </span>
          </div>

          {/* Interactive category filter */}
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`text-[10px] font-medium px-2.5 py-1 rounded-full border transition-colors cursor-pointer ${
                  filter === cat
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-white text-slate-600 border-slate-200 hover:border-blue-300"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Filtered cards */}
          <div
            className={`grid gap-2 ${
              visibleGigs.length === 1 ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-3"
            }`}
          >
            {visibleGigs.map((gig) => (
              <div
                key={gig.title}
                className="rounded-lg bg-white border border-slate-200/80 p-2.5 flex flex-col justify-between gap-2 shadow-[0_1px_3px_rgba(0,0,0,0.03)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-1 mb-1.5">
                    <span
                      className={`font-mono text-[8.5px] font-semibold uppercase px-1.5 py-0.5 rounded border ${gig.badgeClass}`}
                    >
                      {gig.category}
                    </span>
                    <span className="text-[11px] font-bold text-slate-900">
                      {gig.budget}
                    </span>
                  </div>
                  <div className="text-[11px] font-semibold text-slate-800 leading-snug">
                    {gig.title}
                  </div>
                  <div className="flex items-center gap-1 text-[9.5px] text-slate-500 mt-1">
                    <MapPin className="w-2.5 h-2.5 shrink-0" />
                    <span className="truncate">{gig.location}</span>
                  </div>
                </div>
                <div className="text-center text-[9.5px] font-semibold text-blue-600 bg-blue-50 rounded py-1">
                  Apply to Gig
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
