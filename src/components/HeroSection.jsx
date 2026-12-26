"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ArrowLeft,
  Calendar,
  MapPin,
  ShieldCheck,
  Clock,
  Star,
  Phone,
} from "lucide-react";

const BRANCHES = ["Gomti Nagar", "Hazratganj"];

const QUICK_DEPARTMENTS = [
  "Cardiology & Heart Care",
  "Internal Medicine",
  "Pathology & Diagnostics",
  "Dermatology & Aesthetics",
];

const HERO_STATS = [
  { value: "18+", label: "Senior Specialists" },
  { value: "45K+", label: "Patients Treated" },
  { value: "NABL", label: "Accredited Lab" },
  { value: "4.9", label: "Google Rating", isRating: true },
];

const HERO_SLIDES = [
  {
    src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=85",
    alt: "Awadh Atelier Clinic Consultation Room",
    tag: "Next Available Slot · Today",
    title: "Dr. Vikramaditya Sharma",
    subtitle: "MD, DM Cardiology · Vibhuti Khand Branch",
    timing: "5:30 PM – 8:00 PM",
    branch: "Gomti Nagar",
    department: "Cardiology & Heart Care",
  },
  {
    src: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=85",
    alt: "NABL Accredited Diagnostic Laboratory Lucknow",
    tag: "Same-Day Digital Reports",
    title: "Precision Pathology Lab",
    subtitle: "Automated Biochemistry & Cardiac Screening",
    timing: "7:00 AM – 8:00 PM",
    branch: "Gomti Nagar",
    department: "Pathology & Diagnostics",
  },
  {
    src: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1200&q=85",
    alt: "Minimalist Clinic Waiting Lounge",
    tag: "Calm, Appointment-First Care",
    title: "Zero Crowded Queues",
    subtitle: "Private consultation suites at Hazratganj",
    timing: "9:00 AM – 8:00 PM",
    branch: "Hazratganj",
    department: "Internal Medicine",
  },
  {
    src: "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1200&q=85",
    alt: "Clinical Dermatology & Aesthetics Suite",
    tag: "Clinical Skin & Hair Studio",
    title: "Dr. Meera Kulkarni",
    subtitle: "MD Dermatology · US-FDA Approved Lasers",
    timing: "11:00 AM – 6:30 PM",
    branch: "Hazratganj",
    department: "Dermatology & Aesthetics",
  },
];

export default function HeroSection({ onOpenBooking }) {
  const [selectedBranch, setSelectedBranch] = useState("Gomti Nagar");
  const [selectedDept, setSelectedDept] = useState(QUICK_DEPARTMENTS[0]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-advance every 4.5 seconds
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
    );
  };

  const handleQuickBook = (e) => {
    e.preventDefault();
    if (onOpenBooking) {
      onOpenBooking({ branch: selectedBranch, department: selectedDept });
    }
  };

  const activeSlide = HERO_SLIDES[currentSlide];

  return (
    <section
      id="top"
      className="relative w-full bg-[#FAFAFA] text-[#111827] pt-[82px] md:pt-[118px] border-b border-[#111827]/12 overflow-hidden"
    >
      {/* MAIN SPLIT EDITORIAL GRID */}
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 min-h-[calc(100vh-118px)]">
        {/* LEFT COLUMN: Editorial Headline & Actions */}
        <div className="lg:col-span-7 flex flex-col justify-between px-5 sm:px-8 lg:px-12 py-12 lg:py-16 border-b lg:border-b-0 lg:border-r border-[#111827]/12">
          <div>
            {/* Eyebrow Strip */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="flex flex-wrap items-center gap-4 mb-8"
            >
              <div className="inline-flex items-center gap-2 border border-[#111827]/15 bg-white px-3.5 py-1.5 text-[11px] uppercase tracking-[0.14em] font-medium">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span>Lucknow&apos;s Premier Outpatient Clinic</span>
              </div>
              <span className="text-[11px] uppercase tracking-[0.14em] text-[#6B7280] font-medium">
                Est. 2014 · Gomti Nagar &amp; Hazratganj
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: "easeOut" }}
              className="font-serif text-[44px] sm:text-[60px] xl:text-[74px] leading-[1.03] tracking-[-0.03em] text-[#111827] font-normal max-w-[14ch]"
            >
              Precision medicine,{" "}
              <span className="italic text-[#0F4C3A]">quietly</span> delivered.
            </motion.h1>

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: "easeOut" }}
              className="mt-7 text-[15.5px] sm:text-[17px] leading-[1.65] text-[#4B5563] max-w-[52ch]"
            >
              An architectural, appointment-first clinic and NABL diagnostic
              centre in the heart of Lucknow. Unhurried consultations with
              senior specialists, same-day lab reports, and zero crowded waiting
              rooms.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: "easeOut" }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={() =>
                  onOpenBooking?.({
                    branch: selectedBranch,
                    department: selectedDept,
                  })
                }
                className="inline-flex items-center gap-3 bg-[#0F4C3A] text-white px-7 h-13 text-[12px] tracking-[0.14em] uppercase font-medium hover:bg-[#111827] transition-colors cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#doctors"
                className="inline-flex items-center gap-2.5 border border-[#111827]/25 bg-white text-[#111827] px-6 h-13 text-[12px] tracking-[0.12em] uppercase font-medium hover:border-[#111827] hover:bg-[#111827] hover:text-white transition-colors"
              >
                <span>Meet Our Doctors</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </motion.div>
          </div>

          {/* BOTTOM TRUST BAR: Doctor Avatars + Direct Desk */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-14 pt-8 border-t border-[#111827]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
          >
            <div className="flex items-center gap-4">
              <div className="flex -space-x-2.5">
                {[
                  "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=120&q=80",
                  "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=120&q=80",
                  "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=120&q=80",
                ].map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt={`Senior Specialist ${i + 1}`}
                    className="w-10 h-10 rounded-full object-cover border-2 border-[#FAFAFA] grayscale hover:grayscale-0 transition-all"
                  />
                ))}
              </div>
              <div className="leading-tight">
                <p className="text-[12.5px] font-semibold text-[#111827]">
                  OPD Available Today
                </p>
                <p className="text-[11.5px] text-[#6B7280]">
                  Avg. wait time under 10 mins
                </p>
              </div>
            </div>

            <a
              href="tel:+915224001234"
              className="group flex items-center gap-3 self-start sm:self-auto"
            >
              <span className="w-10 h-10 rounded-full border border-[#111827]/20 flex items-center justify-center text-[#0F4C3A] group-hover:bg-[#0F4C3A] group-hover:text-white transition-colors">
                <Phone className="w-4 h-4" />
              </span>
              <div className="leading-tight">
                <p className="text-[10px] uppercase tracking-[0.14em] text-[#6B7280]">
                  Direct Desk
                </p>
                <p className="text-[13px] font-semibold text-[#111827] group-hover:text-[#0F4C3A] transition-colors">
                  +91 522 400 1234
                </p>
              </div>
            </a>
          </motion.div>
        </div>

        {/* RIGHT COLUMN: 4-Image Editorial Auto-Slider */}
        <div
          className="lg:col-span-5 relative bg-[#111827] flex flex-col"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="relative flex-1 min-h-[420px] sm:min-h-[500px] lg:min-h-0 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeSlide.src}
                src={activeSlide.src}
                alt={activeSlide.alt}
                initial={{ opacity: 0.2, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.2, scale: 1.02 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
            </AnimatePresence>

            <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/85 via-[#111827]/15 to-transparent pointer-events-none" />

            {/* Top-Left Slide Counter */}
            <div className="absolute top-5 left-5 bg-[#111827]/85 text-white border border-white/15 px-3 py-1.5 text-[11px] tracking-[0.16em] font-medium">
              0{currentSlide + 1} / 0{HERO_SLIDES.length}
            </div>

            {/* Top-Right Badge */}
            <div className="absolute top-5 right-5 bg-white border border-[#111827]/15 px-3.5 py-2 flex items-center gap-2 text-[10.5px] uppercase tracking-[0.14em] font-semibold text-[#111827]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#0F4C3A]" />
              <span>ISO &amp; NABL Certified</span>
            </div>

            {/* Bottom Sharp Info Plate with Synced Content & Controls */}
            <div className="absolute bottom-0 left-0 right-0 bg-[#111827]/95 text-white p-5 sm:p-6 border-t border-white/10">
              {/* Thin Progress Bars */}
              <div className="grid grid-cols-4 gap-1.5 mb-5">
                {HERO_SLIDES.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`Go to slide ${idx + 1}`}
                    onClick={() => setCurrentSlide(idx)}
                    className="h-[2px] bg-white/20 overflow-hidden cursor-pointer"
                  >
                    <div
                      className={`h-full bg-emerald-400 transition-all duration-300 ${
                        idx === currentSlide
                          ? "w-full"
                          : idx < currentSlide
                          ? "w-full opacity-50"
                          : "w-0"
                      }`}
                    />
                  </button>
                ))}
              </div>

              <div className="flex items-start justify-between gap-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSlide.title}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.35 }}
                  >
                    <p className="text-[10px] uppercase tracking-[0.18em] text-emerald-400 font-medium mb-1.5">
                      {activeSlide.tag}
                    </p>
                    <p className="font-serif text-[21px] leading-snug">
                      {activeSlide.title}
                    </p>
                    <p className="text-[12px] text-gray-300 mt-0.5">
                      {activeSlide.subtitle}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <button
                  type="button"
                  onClick={() =>
                    onOpenBooking?.({
                      branch: activeSlide.branch,
                      department: activeSlide.department,
                    })
                  }
                  aria-label="Quick book this slot"
                  className="shrink-0 w-10 h-10 rounded-full bg-white text-[#111827] flex items-center justify-center hover:bg-emerald-400 hover:text-[#111827] transition-colors cursor-pointer"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between gap-4">
                <div className="flex items-center gap-5 text-[11px] text-gray-300">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-emerald-400" />
                    {activeSlide.timing}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                    {activeSlide.branch}
                  </span>
                </div>

                {/* Circular Prev / Next Buttons */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Previous image"
                    className="w-8 h-8 rounded-full border border-white/25 flex items-center justify-center text-white hover:bg-white hover:text-[#111827] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next image"
                    className="w-8 h-8 rounded-full border border-white/25 flex items-center justify-center text-white hover:bg-white hover:text-[#111827] transition-colors cursor-pointer"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM STRIP: QUICK BOOKING BAR + STATS */}
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 xl:grid-cols-12 border-t border-[#111827]/12 bg-white">
        {/* Sharp Stats Grid */}
        <div className="xl:col-span-5 grid grid-cols-2 sm:grid-cols-4 divide-x divide-y sm:divide-y-0 divide-[#111827]/12 border-b xl:border-b-0 xl:border-r border-[#111827]/12">
          {HERO_STATS.map((stat) => (
            <div
              key={stat.label}
              className="px-5 py-6 flex flex-col justify-center"
            >
              <div className="flex items-center gap-1.5">
                <span className="font-serif text-[26px] leading-none text-[#111827]">
                  {stat.value}
                </span>
                {stat.isRating && (
                  <Star className="w-4 h-4 fill-[#0F4C3A] text-[#0F4C3A]" />
                )}
              </div>
              <span className="mt-1.5 text-[10.5px] uppercase tracking-[0.12em] text-[#6B7280] font-medium">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Interactive Quick-Booking Bar */}
        <form
          onSubmit={handleQuickBook}
          className="xl:col-span-7 grid grid-cols-1 sm:grid-cols-12 divide-y sm:divide-y-0 sm:divide-x divide-[#111827]/12"
        >
          <div className="sm:col-span-4 px-5 py-4 flex flex-col justify-center">
            <label className="text-[10px] uppercase tracking-[0.16em] text-[#6B7280] font-semibold mb-1.5">
              Branch
            </label>
            <select
              value={selectedBranch}
              onChange={(e) => setSelectedBranch(e.target.value)}
              className="w-full bg-transparent text-[13.5px] font-medium text-[#111827] focus:outline-none cursor-pointer"
            >
              {BRANCHES.map((b) => (
                <option key={b} value={b}>
                  {b}, Lucknow
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-5 px-5 py-4 flex flex-col justify-center">
            <label className="text-[10px] uppercase tracking-[0.16em] text-[#6B7280] font-semibold mb-1.5">
              Department
            </label>
            <select
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              className="w-full bg-transparent text-[13.5px] font-medium text-[#111827] focus:outline-none cursor-pointer"
            >
              {QUICK_DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="sm:col-span-3 bg-[#111827] text-white px-6 py-5 sm:py-0 text-[11.5px] uppercase tracking-[0.14em] font-medium hover:bg-[#0F4C3A] transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Find Slot</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </section>
  );
}