"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Star,
  ArrowLeft,
  ArrowRight,
  Quote,
  MapPin,
  ShieldCheck,
} from "lucide-react";

const REVIEWS = [
  {
    id: "rev-01",
    name: "Ananya Srivastava",
    locality: "Vibhuti Khand, Gomti Nagar",
    branch: "Gomti Nagar",
    department: "Cardiology & Heart Care",
    rating: 5,
    date: "2 weeks ago",
    verified: true,
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
    quote:
      "Father ke ECG aur 2D Echo ke liye humne Gomti Nagar branch visit kiya. Zero waiting chaos, Dr. Sharma ne har report shaanti se samjhayi, aur clinic ka mahol kisi quiet studio jaisa tha.",
  },
  {
    id: "rev-02",
    name: "Raghavendra Tripathi",
    locality: "Hazratganj, Lucknow",
    branch: "Hazratganj",
    department: "Internal Medicine",
    rating: 5,
    date: "1 month ago",
    verified: true,
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80",
    quote:
      "Subah 7:15 AM home blood collection bilkul time par aaya aur sham tak digital report mil gayi. Appointment-first system ki wajah se 10 minute ke andar consultation ho gaya.",
  },
  {
    id: "rev-03",
    name: "Neha Mehrotra",
    locality: "Indira Nagar, Lucknow",
    branch: "Gomti Nagar",
    department: "Dermatology & Aesthetics",
    rating: 5,
    date: "3 weeks ago",
    verified: true,
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    quote:
      "Over-promising ya unneccessary products bilkul nahi. Dr. Kulkarni ka clinical approach bahut clear tha—pigmentation aur hair-fall plan ke baad pehle hi month mein noticeable farq dikha.",
  },
  {
    id: "rev-04",
    name: "Siddharth Mishra",
    locality: "Aliganj, Lucknow",
    branch: "Hazratganj",
    department: "Pediatrics & Child Care",
    rating: 5,
    date: "1 week ago",
    verified: true,
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    quote:
      "Bachchon ke liye clinic aksar stressful hota hai, lekin yahan ka staff aur timing dono bahut thoughtful hain. Exact slot milne se pura din barbaad nahi hota.",
  },
];

const BRANCH_FILTERS = ["All", "Gomti Nagar", "Hazratganj"];

export default function PatientReviews() {
  const [activeBranch, setActiveBranch] = useState("All");
  const [featuredIndex, setFeaturedIndex] = useState(0);

  const visibleReviews =
    activeBranch === "All"
      ? REVIEWS
      : REVIEWS.filter((r) => r.branch === activeBranch);

  const safeIndex = featuredIndex % visibleReviews.length;
  const activeReview = visibleReviews[safeIndex] || REVIEWS[0];

  const handlePrev = () => {
    setFeaturedIndex(
      (prev) => (prev - 1 + visibleReviews.length) % visibleReviews.length
    );
  };

  const handleNext = () => {
    setFeaturedIndex((prev) => (prev + 1) % visibleReviews.length);
  };

  return (
    <section
      id="reviews"
      className="w-full bg-white text-[#111827] border-b border-[#111827]/12"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* SECTION HEADER */}
        <div className="px-5 sm:px-8 lg:px-12 py-14 lg:py-16 border-b border-[#111827]/12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="h-2 w-2 rounded-full bg-[#0F4C3A]" />
              <span className="text-[11px] uppercase tracking-[0.18em] text-[#4B5563] font-semibold">
                Patient Stories · Lucknow
              </span>
            </div>
            <h2 className="font-serif text-[36px] sm:text-[46px] lg:text-[52px] leading-[1.06] tracking-[-0.025em] text-[#111827]">
              Trusted by families across{" "}
              <span className="italic text-[#0F4C3A]">Gomti Nagar &amp; Ganj.</span>
            </h2>
            <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.6] text-[#4B5563] max-w-[54ch]">
              Real feedback from outpatient consultations, cardiac screenings,
              and morning home diagnostic pickups.
            </p>
          </div>

          {/* Sharp Branch Filter Tabs */}
          <div className="flex flex-wrap border border-[#111827]/20 bg-[#FAFAFA] self-start lg:self-end">
            {BRANCH_FILTERS.map((branch) => {
              const isActive = activeBranch === branch;
              return (
                <button
                  key={branch}
                  type="button"
                  onClick={() => {
                    setActiveBranch(branch);
                    setFeaturedIndex(0);
                  }}
                  className={`px-4 sm:px-5 py-2.5 text-[11px] uppercase tracking-[0.12em] font-medium transition-colors cursor-pointer border-r last:border-r-0 border-[#111827]/15 ${
                    isActive
                      ? "bg-[#111827] text-white"
                      : "bg-[#FAFAFA] text-[#111827] hover:bg-white"
                  }`}
                >
                  {branch}
                </button>
              );
            })}
          </div>
        </div>

        {/* FEATURED SPOTLIGHT + RATING SUMMARY GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#111827]/12">
          {/* Left Rating Summary Block */}
          <div className="lg:col-span-4 p-7 sm:p-10 lg:p-12 bg-[#111827] text-white flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#111827]/12">
            <div>
              <p className="text-[10.5px] uppercase tracking-[0.18em] text-emerald-400 font-semibold">
                Verified Patient Index
              </p>
              <div className="mt-5 flex items-baseline gap-3">
                <span className="font-serif text-[64px] leading-none">4.9</span>
                <span className="text-[14px] text-gray-400">/ 5.0</span>
              </div>
              <div className="mt-3 flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-emerald-400 text-emerald-400"
                  />
                ))}
              </div>
              <p className="mt-4 text-[13.5px] text-gray-300 leading-relaxed">
                Based on 2,400+ post-visit reviews across OPD consultations and
                NABL pathology pickups.
              </p>
            </div>

            <div className="mt-10 pt-6 border-t border-white/12 space-y-3 text-[12px]">
              <div className="flex items-center justify-between">
                <span className="text-gray-300">Punctuality &amp; Slot Flow</span>
                <span className="font-semibold text-emerald-400">98%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-300">Doctor Explanation Clarity</span>
                <span className="font-semibold text-emerald-400">99%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-300">Report Accuracy &amp; Speed</span>
                <span className="font-semibold text-emerald-400">97%</span>
              </div>
            </div>
          </div>

          {/* Right Featured Review Spotlight */}
          <div className="lg:col-span-8 p-7 sm:p-10 lg:p-12 bg-[#FAFAFA] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeReview.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
              >
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="w-10 h-10 rounded-full border border-[#111827]/15 bg-white flex items-center justify-center text-[#0F4C3A]">
                    <Quote className="w-4 h-4" />
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-[10.5px] uppercase tracking-[0.14em] text-[#0F4C3A] font-semibold">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Verified Visit · {activeReview.department}</span>
                  </div>
                </div>

                <blockquote className="font-serif text-[24px] sm:text-[30px] leading-[1.32] text-[#111827] max-w-[44ch]">
                  &ldquo;{activeReview.quote}&rdquo;
                </blockquote>

                <div className="mt-8 pt-6 border-t border-[#111827]/12 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <img
                      src={activeReview.avatar}
                      alt={activeReview.name}
                      className="w-12 h-12 rounded-full object-cover border border-[#111827]/15 grayscale"
                    />
                    <div>
                      <p className="text-[14.5px] font-semibold text-[#111827]">
                        {activeReview.name}
                      </p>
                      <p className="flex items-center gap-1.5 text-[12px] text-[#6B7280] mt-0.5">
                        <MapPin className="w-3 h-3 text-[#0F4C3A]" />
                        <span>
                          {activeReview.locality} · {activeReview.date}
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Circular Carousel Controls */}
                  <div className="flex items-center gap-2.5">
                    <span className="text-[11px] tracking-[0.14em] text-[#6B7280] mr-2 font-medium">
                      0{safeIndex + 1} / 0{visibleReviews.length}
                    </span>
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous review"
                      className="w-10 h-10 rounded-full border border-[#111827]/20 bg-white flex items-center justify-center text-[#111827] hover:bg-[#111827] hover:text-white transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next review"
                      className="w-10 h-10 rounded-full border border-[#111827]/20 bg-white flex items-center justify-center text-[#111827] hover:bg-[#111827] hover:text-white transition-colors cursor-pointer"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* COMPACT SHARP REVIEW CARDS ROW */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 bg-[#111827]/12 gap-[1px]">
          {visibleReviews.map((rev, idx) => {
            const isSelected = idx === safeIndex;
            return (
              <button
                key={rev.id}
                type="button"
                onClick={() => setFeaturedIndex(idx)}
                className={`text-left p-6 transition-colors cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? "bg-[#FAFAFA] border-t-2 border-t-[#0F4C3A]"
                    : "bg-white hover:bg-[#FAFAFA]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: rev.rating }).map((_, s) => (
                        <Star
                          key={s}
                          className="w-3.5 h-3.5 fill-[#0F4C3A] text-[#0F4C3A]"
                        />
                      ))}
                    </div>
                    <span className="text-[10px] uppercase tracking-[0.14em] text-[#6B7280] font-medium">
                      {rev.branch}
                    </span>
                  </div>
                  <p className="text-[13px] text-[#374151] leading-relaxed line-clamp-3">
                    &ldquo;{rev.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#111827]/10 flex items-center gap-3">
                  <img
                    src={rev.avatar}
                    alt={rev.name}
                    className="w-8 h-8 rounded-full object-cover grayscale"
                  />
                  <div className="min-w-0">
                    <p className="text-[12.5px] font-semibold text-[#111827] truncate">
                      {rev.name}
                    </p>
                    <p className="text-[11px] text-[#6B7280] truncate">
                      {rev.department}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}