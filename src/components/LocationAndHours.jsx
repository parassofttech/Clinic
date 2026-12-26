"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Clock,
  Phone,
  Car,
  Navigation,
  Calendar,
  ArrowUpRight,
  ShieldCheck,
  Copy,
  Check,
  TrainFront,
  Sparkles,
} from "lucide-react";

const BRANCHES = [
  {
    id: "gomti-nagar",
    code: "BRANCH 01",
    badge: "Flagship & NABL Lab",
    name: "Gomti Nagar Flagship",
    area: "Vibhuti Khand, Lucknow",
    address:
      "Plot TC-14, Vibhuti Khand, Near Kathauta Crossing, Gomti Nagar, Lucknow, UP 226010",
    landmark: "Opposite Summit Building · 6 min from Gomti Nagar Metro",
    metro: "Gomti Nagar Metro (6 min)",
    waitTime: "~8 min avg wait",
    phone: "+91 522 400 1234",
    parking: "Basement valet + wheelchair-accessible ramp",
    mapQuery:
      "https://www.google.com/maps/search/?api=1&query=Vibhuti+Khand+Gomti+Nagar+Lucknow",
    image:
      "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1400&q=85",
    hours: [
      { days: "Mon – Sat", time: "8:00 AM – 9:00 PM", note: "OPD + NABL Lab" },
      { days: "Sunday", time: "8:00 AM – 2:00 PM", note: "Urgent OPD + Pickup" },
      {
        days: "Home Collection",
        time: "7:00 AM – 11:00 AM",
        note: "Gomti Nagar & Indira Nagar",
      },
    ],
  },
  {
    id: "hazratganj",
    code: "BRANCH 02",
    badge: "Heritage & Aesthetics",
    name: "Hazratganj Heritage Studio",
    area: "Mahatma Gandhi Marg, Lucknow",
    address:
      "2nd Floor, Heritage Arcade, MG Marg, Hazratganj, Lucknow, UP 226001",
    landmark: "Near Janpath Market · 3 min walk from Hazratganj Metro",
    metro: "Hazratganj Metro (3 min)",
    waitTime: "~6 min avg wait",
    phone: "+91 522 400 5678",
    parking: "Reserved surface bay + direct lift to clinic",
    mapQuery:
      "https://www.google.com/maps/search/?api=1&query=Hazratganj+MG+Marg+Lucknow",
    image:
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1400&q=85",
    hours: [
      {
        days: "Mon – Sat",
        time: "9:00 AM – 8:00 PM",
        note: "OPD + Dermatology Suite",
      },
      { days: "Sunday", time: "Closed", note: "Tele-Review Available" },
      {
        days: "Home Collection",
        time: "7:30 AM – 10:30 AM",
        note: "Hazratganj & Aliganj",
      },
    ],
  },
];

export default function LocationAndHours({ onOpenBooking }) {
  const [selectedId, setSelectedId] = useState("gomti-nagar");
  const [copiedId, setCopiedId] = useState(null);

  const activeBranch =
    BRANCHES.find((b) => b.id === selectedId) || BRANCHES[0];

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(activeBranch.address);
      setCopiedId(activeBranch.id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <section
      id="contact"
      className="w-full bg-[#FAFAFA] text-[#111827] border-b border-[#111827]/12"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* SECTION HEADER */}
        <div className="px-5 sm:px-8 lg:px-12 py-14 lg:py-16 border-b border-[#111827]/12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#0F4C3A]" />
              </span>
              <span className="text-[11px] uppercase tracking-[0.18em] text-[#4B5563] font-semibold">
                Locations &amp; OPD Hours · Lucknow
              </span>
            </div>

            <h2 className="font-serif text-[36px] sm:text-[48px] lg:text-[56px] leading-[1.04] tracking-[-0.03em] text-[#111827]">
              Two calm addresses,{" "}
              <span className="italic text-[#0F4C3A]">zero guesswork.</span>
            </h2>

            <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.65] text-[#4B5563] max-w-[54ch]">
              Built around Lucknow&apos;s metro corridors and main arteries—with
              predictable OPD windows, valet access, and morning home-sample
              routes.
            </p>
          </div>

          {/* SHARP BRANCH SWITCHER */}
          <div className="grid grid-cols-2 border border-[#111827]/20 bg-white self-start lg:self-end divide-x divide-[#111827]/15">
            {BRANCHES.map((branch) => {
              const isActive = branch.id === selectedId;
              const cityLabel = branch.area.split(",")[0];
              return (
                <button
                  key={branch.id}
                  type="button"
                  onClick={() => setSelectedId(branch.id)}
                  className={`px-5 py-3 text-left transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#111827] text-white"
                      : "bg-white text-[#111827] hover:bg-[#FAFAFA]"
                  }`}
                >
                  <span className="block text-[9.5px] uppercase tracking-[0.16em] opacity-70">
                    {branch.code}
                  </span>
                  <span className="block text-[12px] uppercase tracking-[0.1em] font-semibold mt-0.5">
                    {cityLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* MAIN ARCHITECTURAL SPLIT */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* LEFT: DETAILS, COPYABLE ADDRESS & TIMINGS */}
          <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 bg-white border-b lg:border-b-0 lg:border-r border-[#111827]/12 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeBranch.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
              >
                {/* Top Meta Strip */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#111827]/10">
                  <div className="inline-flex items-center gap-2 text-[10.5px] uppercase tracking-[0.16em] text-[#0F4C3A] font-semibold">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{activeBranch.badge}</span>
                  </div>
                  <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.12em] font-semibold text-[#111827]">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    <span>{activeBranch.waitTime}</span>
                  </div>
                </div>

                {/* Branch Heading */}
                <h3 className="mt-6 font-serif text-[32px] sm:text-[40px] leading-[1.08] tracking-[-0.02em] text-[#111827]">
                  {activeBranch.name}
                </h3>

                {/* Address + Metro + Parking */}
                <div className="mt-7 space-y-5 text-[14px] text-[#374151]">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <div className="w-9 h-9 rounded-full border border-[#111827]/15 bg-[#FAFAFA] flex items-center justify-center text-[#0F4C3A] shrink-0 mt-0.5">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="font-medium text-[#111827] leading-snug">
                          {activeBranch.address}
                        </p>
                        <p className="text-[12px] text-[#6B7280] mt-1">
                          {activeBranch.landmark}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopyAddress}
                      className="shrink-0 inline-flex items-center gap-1.5 border border-[#111827]/20 bg-[#FAFAFA] hover:bg-[#111827] hover:text-white px-3 h-8 text-[10.5px] uppercase tracking-[0.12em] font-medium transition-colors cursor-pointer"
                    >
                      {copiedId === activeBranch.id ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-400" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                    <div className="flex items-start gap-3 border border-[#111827]/10 bg-[#FAFAFA] p-3.5">
                      <TrainFront className="w-4 h-4 text-[#0F4C3A] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.14em] text-[#6B7280] font-semibold">
                          Transit
                        </p>
                        <p className="text-[12.5px] font-medium text-[#111827] mt-0.5">
                          {activeBranch.metro}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 border border-[#111827]/10 bg-[#FAFAFA] p-3.5">
                      <Car className="w-4 h-4 text-[#0F4C3A] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.14em] text-[#6B7280] font-semibold">
                          Parking
                        </p>
                        <p className="text-[12.5px] font-medium text-[#111827] mt-0.5">
                          {activeBranch.parking}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* SHARP HOURS TABLE */}
                <div className="mt-8 border border-[#111827]/15 divide-y divide-[#111827]/12 bg-[#FAFAFA]">
                  <div className="px-4 py-2.5 bg-[#111827] text-white flex items-center justify-between text-[10.5px] uppercase tracking-[0.16em] font-semibold">
                    <span className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-emerald-400" />
                      OPD &amp; Sample Windows
                    </span>
                    <span className="text-emerald-400">IST</span>
                  </div>
                  {activeBranch.hours.map((row) => (
                    <div
                      key={row.days}
                      className="px-4 py-3.5 grid grid-cols-12 items-center gap-2 text-[13px]"
                    >
                      <span className="col-span-4 font-semibold text-[#111827]">
                        {row.days}
                      </span>
                      <span className="col-span-4 text-[#0F4C3A] font-medium">
                        {row.time}
                      </span>
                      <span className="col-span-4 text-right text-[11.5px] text-[#6B7280]">
                        {row.note}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* ACTION BAR */}
            <div className="mt-8 pt-6 border-t border-[#111827]/12 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  onOpenBooking?.({
                    branch: activeBranch.area.split(",")[0],
                  })
                }
                className="inline-flex items-center gap-2.5 bg-[#0F4C3A] text-white px-6 h-12 text-[11.5px] uppercase tracking-[0.14em] font-medium hover:bg-[#111827] transition-colors cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Book {activeBranch.area.split(",")[0]}</span>
              </button>

              <a
                href={activeBranch.mapQuery}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#111827]/25 bg-white text-[#111827] px-5 h-12 text-[11.5px] uppercase tracking-[0.12em] font-medium hover:bg-[#111827] hover:text-white transition-colors"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <a
                href={`tel:${activeBranch.phone.replace(/\s+/g, "")}`}
                className="ml-auto inline-flex items-center gap-2.5 text-[12.5px] font-semibold text-[#111827] hover:text-[#0F4C3A] transition-colors"
              >
                <span className="w-9 h-9 rounded-full border border-[#111827]/20 flex items-center justify-center">
                  <Phone className="w-3.5 h-3.5" />
                </span>
                <span>{activeBranch.phone}</span>
              </a>
            </div>
          </div>

          {/* RIGHT: FULL-BLEED ARCHITECTURAL PHOTO + FLOATING PLATE */}
          <div className="lg:col-span-6 relative min-h-[400px] sm:min-h-[500px] bg-[#111827] overflow-hidden group">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeBranch.image}
                src={activeBranch.image}
                alt={activeBranch.name}
                initial={{ opacity: 0.25, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.25, scale: 1.02 }}
                transition={{ duration: 0.65, ease: "easeOut" }}
                className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-700"
              />
            </AnimatePresence>

            <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/90 via-[#111827]/20 to-transparent pointer-events-none" />

            {/* Top-Left Certification Tag */}
            <div className="absolute top-5 left-5 bg-white border border-[#111827]/15 px-3.5 py-2 flex items-center gap-2 text-[10.5px] uppercase tracking-[0.14em] font-semibold text-[#111827]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#0F4C3A]" />
              <span>{activeBranch.code} · Lucknow</span>
            </div>

            {/* Bottom Sharp Location Plate */}
            <div className="absolute bottom-0 left-0 right-0 bg-[#111827]/95 text-white p-6 sm:p-7 border-t border-white/10 flex items-center justify-between gap-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-emerald-400 font-semibold">
                  Arrival &amp; Landmark Guide
                </p>
                <p className="text-[14.5px] text-gray-100 mt-1 leading-snug">
                  {activeBranch.landmark}
                </p>
              </div>
              <a
                href={activeBranch.mapQuery}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open branch in Google Maps"
                className="w-11 h-11 rounded-full bg-white text-[#111827] flex items-center justify-center hover:bg-emerald-400 transition-colors shrink-0"
              >
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}