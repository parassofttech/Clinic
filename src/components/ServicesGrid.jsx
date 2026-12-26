"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HeartPulse,
  Stethoscope,
  Microscope,
  Sparkles,
  Baby,
  Ear,
  ArrowUpRight,
  Clock,
  Check,
  MapPin,
} from "lucide-react";

const DEPARTMENTS = [
  {
    id: "cardiology",
    code: "01",
    category: "OPD Care",
    name: "Cardiology & Heart Care",
    tagline: "Preventive & diagnostic cardiac clinic",
    desc: "Comprehensive heart evaluations led by senior interventional cardiologists with in-house ECG, 2D Echo, and TMT.",
    icon: HeartPulse,
    fee: "₹900",
    timing: "Mon – Sat · 10 AM – 8 PM",
    branch: "Gomti Nagar",
    image:
      "https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?auto=format&fit=crop&w=900&q=85",
    highlights: [
      "12-Lead ECG & 2D Echo",
      "Lipid & Cardiac Risk Panel",
      "BP & Arrhythmia Management",
    ],
  },
  {
    id: "internal-medicine",
    code: "02",
    category: "OPD Care",
    name: "Internal Medicine",
    tagline: "Adult primary & chronic care",
    desc: "Unhurried consultations for diabetes, thyroid, hypertension, seasonal fevers, and long-term preventive wellness.",
    icon: Stethoscope,
    fee: "₹700",
    timing: "Mon – Sun · 8 AM – 9 PM",
    branch: "Gomti Nagar",
    image:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=85",
    highlights: [
      "Diabetes & HbA1c Tracking",
      "Thyroid & Metabolic Care",
      "Annual Health Reviews",
    ],
  },
  {
    id: "diagnostics",
    code: "03",
    category: "Diagnostics & Skin",
    name: "Pathology & Diagnostics",
    tagline: "NABL accredited automated lab",
    desc: "Precision blood panels, cardiac markers, and preventive full-body screenings with same-day encrypted digital reports.",
    icon: Microscope,
    fee: "From ₹450",
    timing: "Mon – Sun · 7 AM – 8 PM",
    branch: "Gomti Nagar",
    image:
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=85",
    highlights: [
      "Same-Day Digital Reports",
      "Home Collection (Lucknow)",
      "Automated Biochemistry",
    ],
  },
  {
    id: "dermatology",
    code: "04",
    category: "Diagnostics & Skin",
    name: "Dermatology & Aesthetics",
    tagline: "Clinical skin, hair & laser studio",
    desc: "Evidence-based dermatology for acne, pigmentation, hair fall, and US-FDA approved medical aesthetic procedures.",
    icon: Sparkles,
    fee: "₹800",
    timing: "Tue – Sun · 11 AM – 7 PM",
    branch: "Hazratganj",
    image:
      "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=900&q=85",
    highlights: [
      "Medical Acne & Scar Care",
      "PRP & Hair Restoration",
      "US-FDA Laser Suite",
    ],
  },
  {
    id: "pediatrics",
    code: "05",
    category: "OPD Care",
    name: "Pediatrics & Child Care",
    tagline: "Gentle care from newborn to teen",
    desc: "Growth monitoring, complete immunization schedules, and calm, child-friendly consultations for Lucknow families.",
    icon: Baby,
    fee: "₹700",
    timing: "Mon – Sat · 9 AM – 6 PM",
    branch: "Hazratganj",
    image:
      "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&w=900&q=85",
    highlights: [
      "WHO Immunization Schedules",
      "Newborn & Growth Checks",
      "Allergy & Asthma Care",
    ],
  },
  {
    id: "ent",
    code: "06",
    category: "OPD Care",
    name: "ENT & Sinus Clinic",
    tagline: "Ear, nose, throat & vertigo care",
    desc: "Endoscopic evaluations for chronic sinusitis, allergies, hearing assessments, and throat disorders under one roof.",
    icon: Ear,
    fee: "₹750",
    timing: "Mon – Sat · 11 AM – 7 PM",
    branch: "Gomti Nagar",
    image:
      "https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&w=900&q=85",
    highlights: [
      "Nasal Endoscopy Suite",
      "Audiometry & Hearing Test",
      "Sinus & Allergy Relief",
    ],
  },
];

const FILTERS = ["All", "OPD Care", "Diagnostics & Skin"];

export default function ServicesGrid({ onOpenBooking }) {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredDepartments =
    activeFilter === "All"
      ? DEPARTMENTS
      : DEPARTMENTS.filter((dept) => dept.category === activeFilter);

  return (
    <section
      id="departments"
      className="w-full bg-[#FAFAFA] text-[#111827] border-b border-[#111827]/12"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* SECTION HEADER */}
        <div className="px-5 sm:px-8 lg:px-12 py-14 lg:py-16 border-b border-[#111827]/12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="h-2 w-2 rounded-full bg-[#0F4C3A]" />
              <span className="text-[11px] uppercase tracking-[0.18em] text-[#4B5563] font-semibold">
                Clinical Specialities
              </span>
            </div>
            <h2 className="font-serif text-[36px] sm:text-[46px] lg:text-[52px] leading-[1.06] tracking-[-0.025em] text-[#111827]">
              Six focused departments,{" "}
              <span className="italic text-[#0F4C3A]">one quiet roof.</span>
            </h2>
            <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.6] text-[#4B5563] max-w-[54ch]">
              No rushed five-minute tokens. Every speciality operates on
              dedicated appointment slots with direct lab integration in Gomti
              Nagar and Hazratganj.
            </p>
          </div>

          {/* Sharp Filter Tabs */}
          <div className="flex flex-wrap border border-[#111827]/20 bg-white self-start lg:self-end">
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
                      : "bg-white text-[#111827] hover:bg-[#FAFAFA]"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* SHARP 1px ARCHITECTURAL IMAGE GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 bg-[#111827]/12 gap-[1px] border-b border-[#111827]/12">
          <AnimatePresence mode="popLayout">
            {filteredDepartments.map((dept) => {
              const Icon = dept.icon;
              return (
                <motion.article
                  key={dept.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="group bg-[#FAFAFA] hover:bg-white flex flex-col justify-between transition-colors duration-300"
                >
                  <div>
                    {/* SHARP EDITORIAL IMAGE HEADER */}
                    <div className="relative h-56 sm:h-60 w-full overflow-hidden bg-[#111827] border-b border-[#111827]/12">
                      <img
                        src={dept.image}
                        alt={dept.name}
                        className="w-full h-full object-cover object-center grayscale-[35%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/75 via-[#111827]/15 to-transparent" />

                      {/* Top-Left Index Tag */}
                      <div className="absolute top-4 left-4 bg-[#111827]/90 text-white px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] font-semibold">
                        {dept.code} / {dept.category}
                      </div>

                      {/* Top-Right Circular Icon Badge */}
                      <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white text-[#0F4C3A] flex items-center justify-center border border-[#111827]/10 group-hover:bg-[#0F4C3A] group-hover:text-white transition-colors duration-300">
                        <Icon className="w-4.5 h-4.5" strokeWidth={1.7} />
                      </div>

                      {/* Bottom Branch Tag on Image */}
                      <div className="absolute bottom-3.5 left-4 flex items-center gap-1.5 text-[11px] uppercase tracking-[0.12em] text-white/95 font-medium">
                        <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                        <span>{dept.branch}, Lucknow</span>
                      </div>
                    </div>

                    {/* CONTENT BODY */}
                    <div className="p-6 sm:p-7">
                      <p className="text-[10.5px] uppercase tracking-[0.14em] text-[#0F4C3A] font-semibold">
                        {dept.tagline}
                      </p>
                      <h3 className="mt-1.5 font-serif text-[25px] leading-[1.15] text-[#111827] group-hover:text-[#0F4C3A] transition-colors">
                        {dept.name}
                      </h3>
                      <p className="mt-3 text-[13.5px] leading-[1.65] text-[#4B5563]">
                        {dept.desc}
                      </p>

                      {/* Key Highlights */}
                      <ul className="mt-5 pt-4 border-t border-[#111827]/10 space-y-2">
                        {dept.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2.5 text-[12.5px] text-[#374151]"
                          >
                            <Check className="w-3.5 h-3.5 text-[#0F4C3A] shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* BOTTOM META & CTA */}
                  <div className="px-6 sm:px-7 py-5 border-t border-[#111827]/12 bg-white/60 flex items-end justify-between gap-4">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.14em] text-[#6B7280] font-medium">
                        Consultation ·{" "}
                        <span className="text-[#111827] font-semibold">
                          {dept.fee}
                        </span>
                      </p>
                      <p className="flex items-center gap-1.5 text-[12px] text-[#111827] font-medium mt-1">
                        <Clock className="w-3.5 h-3.5 text-[#0F4C3A]" />
                        {dept.timing}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onOpenBooking?.({
                          branch: dept.branch,
                          department: dept.name,
                        })
                      }
                      className="inline-flex items-center gap-1.5 bg-[#111827] text-white px-4 h-10 text-[11px] uppercase tracking-[0.12em] font-medium hover:bg-[#0F4C3A] transition-colors cursor-pointer shrink-0"
                    >
                      <span>Book</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>

        {/* BOTTOM STRIP: HOME COLLECTION NOTE */}
        <div className="px-5 sm:px-8 lg:px-12 py-6 bg-[#111827] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-[13px] text-gray-200">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shrink-0" />
            <span>
              Need blood tests from home? Certified phlebotomists cover{" "}
              <strong className="text-white font-medium">
                Gomti Nagar, Hazratganj, Indira Nagar &amp; Aliganj
              </strong>{" "}
              starting 7:00 AM.
            </span>
          </div>
          <button
            type="button"
            onClick={() =>
              onOpenBooking?.({
                branch: "Gomti Nagar",
                department: "Pathology & Diagnostics",
              })
            }
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] font-semibold text-emerald-400 hover:text-white transition-colors cursor-pointer self-start sm:self-auto shrink-0"
          >
            <span>Schedule Home Pickup</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

