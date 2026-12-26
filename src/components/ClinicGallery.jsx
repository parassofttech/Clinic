"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Maximize2,
  X,
  ArrowUpRight,
  Sparkles,
  ShieldCheck,
} from "lucide-react";

const SPACES = [
  {
    id: "lounge-gomti",
    code: "01",
    title: "Quiet Reception & Reading Lounge",
    branch: "Gomti Nagar",
    zone: "Flagship",
    area: "Vibhuti Khand",
    caption:
      "Acoustic timber slats, natural daylight, and slot-based seating—no crowded OPD corridors.",
    specs: "Avg. wait under 8 min · Wheelchair ramp",
    image:
      "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1400&q=85",
    featured: true,
  },
  {
    id: "lab-gomti",
    code: "02",
    title: "Automated Pathology & Diagnostics",
    branch: "Gomti Nagar",
    zone: "NABL-Aligned Lab",
    area: "Vibhuti Khand",
    caption:
      "Barcoded sample tracking, daily internal calibration, and same-day encrypted PDF reports.",
    specs: "74+ panels · Morning home pickup",
    image:
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1100&q=85",
    featured: false,
  },
  {
    id: "suite-hazratganj",
    code: "03",
    title: "Dermatology & Laser Suite",
    branch: "Hazratganj",
    zone: "Heritage Studio",
    area: "MG Marg",
    caption:
      "Private clinical room for acne protocols, hair restoration, and US-FDA aesthetic care.",
    specs: "Sterile prep · Direct lift access",
    image:
      "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1100&q=85",
    featured: false,
  },
  {
    id: "consult-gomti",
    code: "04",
    title: "Specialist Consultation Rooms",
    branch: "Gomti Nagar",
    zone: "OPD Care",
    area: "Vibhuti Khand",
    caption:
      "Unhurried 1-on-1 reviews with integrated ECG, 2D Echo summaries, and prior report comparison.",
    specs: "Cardiology · Internal Medicine · ENT",
    image:
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=85",
    featured: false,
  },
];

const FILTERS = ["All Spaces", "Gomti Nagar", "Hazratganj"];

export default function ClinicGallery({ onOpenBooking }) {
  const [activeFilter, setActiveFilter] = useState("All Spaces");
  const [previewSpace, setPreviewSpace] = useState(null);

  const visibleSpaces =
    activeFilter === "All Spaces"
      ? SPACES
      : SPACES.filter((s) => s.branch === activeFilter);

  const heroSpace = visibleSpaces[0] || SPACES[0];
  const secondarySpaces = visibleSpaces.slice(1);

  useEffect(() => {
    if (!previewSpace) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setPreviewSpace(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [previewSpace]);

  return (
    <section
      id="gallery"
      className="w-full bg-white text-[#111827] border-b border-[#111827]/12"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* HEADER */}
        <div className="px-5 sm:px-8 lg:px-12 py-14 lg:py-16 border-b border-[#111827]/12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="h-2 w-2 rounded-full bg-[#0F4C3A]" />
              <span className="text-[11px] uppercase tracking-[0.18em] text-[#4B5563] font-semibold">
                Architecture &amp; Interiors
              </span>
            </div>
            <h2 className="font-serif text-[36px] sm:text-[46px] lg:text-[52px] leading-[1.06] tracking-[-0.025em] text-[#111827]">
              Inside the clinical{" "}
              <span className="italic text-[#0F4C3A]">spaces.</span>
            </h2>
            <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.6] text-[#4B5563] max-w-[54ch]">
              Designed like a calm editorial studio rather than a noisy waiting
              hall—across Gomti Nagar and Hazratganj.
            </p>
          </div>

          {/* Sharp Filter Tabs */}
          <div className="flex flex-wrap border border-[#111827]/20 bg-[#FAFAFA] self-start lg:self-end">
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 sm:px-5 py-2.5 text-[11px] uppercase tracking-[0.12em] font-medium transition-colors cursor-pointer border-r last:border-r-0 border-[#111827]/15 ${
                    isActive
                      ? "bg-[#111827] text-white"
                      : "bg-[#FAFAFA] text-[#111827] hover:bg-white"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* ASYMMETRIC SWISS-GRID GALLERY */}
        <div className="grid grid-cols-1 lg:grid-cols-12 bg-[#111827]/12 gap-[1px]">
          {/* Primary Hero Frame */}
          <article
            onClick={() => setPreviewSpace(heroSpace)}
            className="lg:col-span-7 group relative min-h-[380px] sm:min-h-[480px] bg-[#111827] overflow-hidden cursor-pointer"
          >
            <img
              src={heroSpace.image}
              alt={heroSpace.title}
              className="w-full h-full object-cover object-center grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/90 via-[#111827]/20 to-transparent" />

            <div className="absolute top-5 left-5 bg-white text-[#111827] px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] font-semibold flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#0F4C3A]" />
              <span>
                {heroSpace.code} · {heroSpace.zone}
              </span>
            </div>

            <button
              type="button"
              aria-label="Expand image"
              className="absolute top-5 right-5 w-10 h-10 rounded-full bg-[#111827]/85 text-white border border-white/20 flex items-center justify-center group-hover:bg-[#0F4C3A] transition-colors"
            >
              <Maximize2 className="w-4 h-4" />
            </button>

            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 text-white">
              <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-emerald-300 font-medium mb-2">
                <MapPin className="w-3.5 h-3.5" />
                <span>
                  {heroSpace.branch}, Lucknow · {heroSpace.specs}
                </span>
              </div>
              <h3 className="font-serif text-[28px] sm:text-[34px] leading-tight">
                {heroSpace.title}
              </h3>
              <p className="mt-2 text-[13.5px] text-gray-200 max-w-[52ch]">
                {heroSpace.caption}
              </p>
            </div>
          </article>

          {/* Secondary Stacked Frames */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-[1px] bg-[#111827]/12">
            {secondarySpaces.map((space) => (
              <article
                key={space.id}
                onClick={() => setPreviewSpace(space)}
                className="group relative min-h-[230px] bg-[#111827] overflow-hidden cursor-pointer flex flex-col justify-end"
              >
                <img
                  src={space.image}
                  alt={space.title}
                  className="absolute inset-0 w-full h-full object-cover object-center grayscale-[25%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/90 via-[#111827]/25 to-transparent" />

                <div className="relative z-10 p-5 sm:p-6 flex items-end justify-between gap-4 text-white">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.16em] text-emerald-300 font-semibold">
                      {space.code} · {space.branch} · {space.zone}
                    </p>
                    <h3 className="font-serif text-[22px] leading-snug mt-1">
                      {space.title}
                    </h3>
                    <p className="text-[12px] text-gray-300 mt-1 line-clamp-1">
                      {space.specs}
                    </p>
                  </div>
                  <span className="w-9 h-9 rounded-full bg-white/90 text-[#111827] flex items-center justify-center shrink-0 group-hover:bg-emerald-400 transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* LIGHTBOX MODAL */}
      <AnimatePresence>
        {previewSpace && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewSpace(null)}
            className="fixed inset-0 z-[999] bg-[#111827]/85 p-4 sm:p-8 flex items-center justify-center"
          >
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl bg-[#FAFAFA] text-[#111827] border border-white/20 overflow-hidden"
            >
              <div className="relative h-[300px] sm:h-[440px] bg-[#111827]">
                <img
                  src={previewSpace.image}
                  alt={previewSpace.title}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setPreviewSpace(null)}
                  aria-label="Close preview"
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#111827] text-white flex items-center justify-center hover:bg-[#0F4C3A] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div>
                  <div className="flex items-center gap-2 text-[10.5px] uppercase tracking-[0.16em] text-[#0F4C3A] font-semibold">
                    <ShieldCheck className="w-4 h-4" />
                    <span>
                      {previewSpace.branch}, Lucknow · {previewSpace.specs}
                    </span>
                  </div>
                  <h3 className="font-serif text-[28px] mt-1">
                    {previewSpace.title}
                  </h3>
                  <p className="text-[13.5px] text-[#4B5563] mt-1.5 max-w-[54ch]">
                    {previewSpace.caption}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const branch = previewSpace.branch;
                    setPreviewSpace(null);
                    onOpenBooking?.({ branch });
                  }}
                  className="inline-flex items-center gap-2 bg-[#0F4C3A] text-white px-6 h-12 text-[11.5px] uppercase tracking-[0.14em] font-medium hover:bg-[#111827] cursor-pointer shrink-0"
                >
                  <span>Book This Branch</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}