"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Microscope,
  Home,
  Building2,
  Clock,
  ShieldCheck,
  Check,
  ArrowUpRight,
  FileCheck2,
  Droplets,
} from "lucide-react";

const PACKAGES = [
  {
    id: "awadh-essential",
    code: "PKG 01",
    name: "Awadh Essential Panel",
    subtitle: "Core metabolic & blood baseline",
    parameters: "48 Parameters",
    price: "₹1,499",
    originalPrice: "₹2,100",
    turnaround: "Same-Day · 6 PM",
    fasting: "10–12 hrs fasting advised",
    featured: false,
    image:
      "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=900&q=85",
    tests: [
      "Complete Blood Count (CBC)",
      "Fasting Blood Glucose & HbA1c",
      "Lipid Profile (Total, HDL, LDL, Triglycerides)",
      "Liver Function Test (LFT)",
      "Kidney Function Test (KFT)",
      "Thyroid Profile (T3, T4, TSH)",
    ],
  },
  {
    id: "cardiac-executive",
    code: "PKG 02",
    name: "Cardiac & Executive Health",
    subtitle: "For adults 35+ & high-stress roles",
    parameters: "74 Parameters",
    price: "₹3,299",
    originalPrice: "₹4,500",
    turnaround: "Same-Day + Physician Note",
    fasting: "12 hrs fasting advised",
    featured: true,
    image:
      "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?auto=format&fit=crop&w=900&q=85",
    tests: [
      "Everything in Awadh Essential Panel",
      "High-Sensitivity CRP & Apo-B",
      "12-Lead ECG & Specialist Review",
      "Vitamin D3 & Vitamin B12",
      "Iron Studies & Ferritin",
      "Urine Routine & Microalbumin",
    ],
  },
  {
    id: "thyroid-hormone",
    code: "PKG 03",
    name: "Thyroid & Diabetes Care",
    subtitle: "Targeted monitoring & follow-up",
    parameters: "22 Parameters",
    price: "₹999",
    originalPrice: "₹1,350",
    turnaround: "4–6 Hours",
    fasting: "Morning sample preferred",
    featured: false,
    image:
      "https://images.unsplash.com/photo-1579684453423-f84349ef60b0?auto=format&fit=crop&w=900&q=85",
    tests: [
      "TSH, Free T3 & Free T4",
      "Fasting & PP Glucose / HbA1c",
      "Average Estimated Glucose",
      "Encrypted PDF + WhatsApp Report",
    ],
  },
];

const LAB_PILLARS = [
  {
    icon: ShieldCheck,
    title: "NABL-Aligned Quality",
    desc: "Daily internal controls and calibrated analyzers in Gomti Nagar.",
  },
  {
    icon: Droplets,
    title: "Painless Micro-Draw",
    desc: "Experienced phlebotomists for comfortable home and OPD draws.",
  },
  {
    icon: FileCheck2,
    title: "Same-Day Digital Reports",
    desc: "Clear reference ranges with optional doctor tele-review.",
  },
];

export default function DiagnosticsSection({ onOpenBooking }) {
  const [collectionMode, setCollectionMode] = useState("home");

  return (
    <section
      id="diagnostics"
      className="w-full bg-[#FAFAFA] text-[#111827] border-b border-[#111827]/12"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* SECTION HEADER */}
        <div className="px-5 sm:px-8 lg:px-12 py-14 lg:py-16 border-b border-[#111827]/12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-[11px] uppercase tracking-[0.18em] text-[#4B5563] font-semibold">
                Pathology &amp; Preventive Panels
              </span>
            </div>
            <h2 className="font-serif text-[36px] sm:text-[46px] lg:text-[52px] leading-[1.06] tracking-[-0.025em] text-[#111827]">
              Diagnostics built for{" "}
              <span className="italic text-[#0F4C3A]">clinical certainty.</span>
            </h2>
            <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.6] text-[#4B5563] max-w-[54ch]">
              Transparent checkup packages with barcoded sample tracking across
              Lucknow. Book a morning home collection or walk into our Gomti
              Nagar lab.
            </p>
          </div>

          {/* Sharp Collection Mode Switcher */}
          <div className="flex border border-[#111827]/20 bg-white self-start lg:self-end">
            <button
              type="button"
              onClick={() => setCollectionMode("home")}
              className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 text-[11px] uppercase tracking-[0.12em] font-medium transition-colors cursor-pointer border-r border-[#111827]/15 ${
                collectionMode === "home"
                  ? "bg-[#0F4C3A] text-white"
                  : "bg-white text-[#111827] hover:bg-[#FAFAFA]"
              }`}
            >
              <Home className="w-3.5 h-3.5" />
              <span>Home Collection</span>
            </button>
            <button
              type="button"
              onClick={() => setCollectionMode("clinic")}
              className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 text-[11px] uppercase tracking-[0.12em] font-medium transition-colors cursor-pointer ${
                collectionMode === "clinic"
                  ? "bg-[#111827] text-white"
                  : "bg-white text-[#111827] hover:bg-[#FAFAFA]"
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>Clinic Lab</span>
            </button>
          </div>
        </div>

        {/* 3 SHARP LAB PILLARS */}
        <div className="grid grid-cols-1 md:grid-cols-3 bg-[#111827]/12 gap-[1px] border-b border-[#111827]/12">
          {LAB_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="bg-white px-6 sm:px-8 py-6 flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-full border border-[#111827]/15 bg-[#FAFAFA] flex items-center justify-center text-[#0F4C3A] shrink-0">
                  <Icon className="w-4.5 h-4.5" strokeWidth={1.7} />
                </div>
                <div>
                  <h3 className="text-[13.5px] font-semibold text-[#111827]">
                    {pillar.title}
                  </h3>
                  <p className="text-[12.5px] text-[#4B5563] mt-1 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* DIAGNOSTIC PACKAGES GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 bg-[#111827]/12 gap-[1px] border-b border-[#111827]/12">
          {PACKAGES.map((pkg) => (
            <motion.article
              key={pkg.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className={`group flex flex-col justify-between transition-colors ${
                pkg.featured
                  ? "bg-[#111827] text-white"
                  : "bg-[#FAFAFA] hover:bg-white text-[#111827]"
              }`}
            >
              <div>
                {/* Sharp Image Header */}
                <div className="relative h-48 w-full overflow-hidden border-b border-white/10">
                  <img
                    src={pkg.image}
                    alt={pkg.name}
                    className="w-full h-full object-cover object-center grayscale-[30%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/80 via-[#111827]/20 to-transparent" />
                  <div className="absolute top-4 left-4 bg-[#111827]/90 text-white px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] font-semibold">
                    {pkg.code} · {pkg.parameters}
                  </div>
                  {pkg.featured && (
                    <div className="absolute top-4 right-4 bg-[#0F4C3A] text-white px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] font-semibold">
                      Most Booked
                    </div>
                  )}
                  <div className="absolute bottom-3 left-4 flex items-center gap-2 text-[11px] text-emerald-300 font-medium">
                    <Microscope className="w-3.5 h-3.5" />
                    <span>{pkg.turnaround}</span>
                  </div>
                </div>

                {/* Package Details */}
                <div className="p-6 sm:p-8">
                  <p
                    className={`text-[10.5px] uppercase tracking-[0.14em] font-semibold ${
                      pkg.featured ? "text-emerald-400" : "text-[#0F4C3A]"
                    }`}
                  >
                    {pkg.subtitle}
                  </p>
                  <h3 className="mt-1.5 font-serif text-[27px] leading-[1.15]">
                    {pkg.name}
                  </h3>

                  {/* Price Row */}
                  <div className="mt-5 pb-5 border-b border-current/12 flex items-baseline gap-3">
                    <span className="font-serif text-[34px] leading-none">
                      {pkg.price}
                    </span>
                    <span
                      className={`text-[13px] line-through ${
                        pkg.featured ? "text-gray-400" : "text-[#6B7280]"
                      }`}
                    >
                      {pkg.originalPrice}
                    </span>
                    <span
                      className={`ml-auto text-[10.5px] uppercase tracking-[0.12em] ${
                        pkg.featured ? "text-gray-300" : "text-[#6B7280]"
                      }`}
                    >
                      {collectionMode === "home"
                        ? "Free Pickup"
                        : "OPD Lab"}
                    </span>
                  </div>

                  {/* Included Tests */}
                  <ul className="mt-5 space-y-2.5">
                    {pkg.tests.map((test) => (
                      <li
                        key={test}
                        className={`flex items-start gap-2.5 text-[13px] leading-snug ${
                          pkg.featured ? "text-gray-200" : "text-[#374151]"
                        }`}
                      >
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            pkg.featured ? "text-emerald-400" : "text-[#0F4C3A]"
                          }`}
                        />
                        <span>{test}</span>
                      </li>
                    ))}
                  </ul>

                  <p
                    className={`mt-6 flex items-center gap-2 text-[11.5px] ${
                      pkg.featured ? "text-gray-400" : "text-[#6B7280]"
                    }`}
                  >
                    <Clock className="w-3.5 h-3.5 shrink-0" />
                    <span>{pkg.fasting}</span>
                  </p>
                </div>
              </div>

              {/* CTA */}
              <div className="px-6 sm:px-8 pb-7">
                <button
                  type="button"
                  onClick={() =>
                    onOpenBooking?.({
                      branch: "Gomti Nagar",
                      department: "Pathology & Diagnostics",
                      packageName: pkg.name,
                      collectionMode,
                    })
                  }
                  className={`w-full h-12 text-[11.5px] uppercase tracking-[0.14em] font-medium transition-colors flex items-center justify-center gap-2 cursor-pointer ${
                    pkg.featured
                      ? "bg-[#0F4C3A] text-white hover:bg-white hover:text-[#111827]"
                      : "bg-[#111827] text-white hover:bg-[#0F4C3A]"
                  }`}
                >
                  <span>
                    {collectionMode === "home"
                      ? "Book Home Sample"
                      : "Book Lab Slot"}
                  </span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}