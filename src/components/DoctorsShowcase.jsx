"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Clock,
  GraduationCap,
  Calendar,
  ArrowUpRight,
  Award,
} from "lucide-react";

const DOCTORS = [
  {
    id: "dr-sharma",
    name: "Dr. Vikramaditya Sharma",
    role: "Senior Interventional Cardiologist",
    department: "Cardiology & Heart Care",
    qualification: "MBBS, MD (Medicine), DM (Cardiology)",
    experience: "16 Yrs Exp",
    branch: "Gomti Nagar",
    fee: "₹900",
    availableToday: true,
    nextSlot: "Today · 5:30 PM",
    slots: ["5:30 PM", "6:15 PM", "7:00 PM"],
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=400&q=85",
    languages: "Hindi, English",
  },
  {
    id: "dr-kulkarni",
    name: "Dr. Meera Kulkarni",
    role: "Consultant Dermatologist & Aesthetician",
    department: "Dermatology & Aesthetics",
    qualification: "MBBS, MD (Dermatology), Fellowship (Lasers)",
    experience: "12 Yrs Exp",
    branch: "Hazratganj",
    fee: "₹800",
    availableToday: true,
    nextSlot: "Today · 4:00 PM",
    slots: ["4:00 PM", "4:45 PM", "5:30 PM"],
    image:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=400&q=85",
    languages: "Hindi, English",
  },
  {
    id: "dr-verma",
    name: "Dr. Arvind Verma",
    role: "Principal Consultant · Internal Medicine",
    department: "Internal Medicine",
    qualification: "MBBS, MD (Internal Medicine), FCCP",
    experience: "19 Yrs Exp",
    branch: "Gomti Nagar",
    fee: "₹700",
    availableToday: true,
    nextSlot: "Today · 6:00 PM",
    slots: ["6:00 PM", "6:30 PM", "7:15 PM"],
    image:
      "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&q=85",
    languages: "Hindi, English",
  },
  {
    id: "dr-siddiqui",
    name: "Dr. Farah Siddiqui",
    role: "Senior Pediatrician & Neonatologist",
    department: "Pediatrics & Child Care",
    qualification: "MBBS, DCH, DNB (Pediatrics)",
    experience: "14 Yrs Exp",
    branch: "Hazratganj",
    fee: "₹700",
    availableToday: false,
    nextSlot: "Tomorrow · 10:00 AM",
    slots: ["10:00 AM", "11:15 AM", "12:30 PM"],
    image:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=85",
    languages: "Hindi, English, Urdu",
  },
];

const BRANCH_FILTERS = ["All Branches", "Gomti Nagar", "Hazratganj"];

export default function DoctorsShowcase({ onOpenBooking }) {
  const [activeBranch, setActiveBranch] = useState("All Branches");
  const [selectedSlots, setSelectedSlots] = useState({});

  const filteredDoctors =
    activeBranch === "All Branches"
      ? DOCTORS
      : DOCTORS.filter((doc) => doc.branch === activeBranch);

  const handleSelectSlot = (docId, slot) => {
    setSelectedSlots((prev) => ({ ...prev, [docId]: slot }));
  };

  return (
    <section
      id="doctors"
      className="w-full bg-white text-[#111827] border-b border-[#111827]/12"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* SECTION HEADER */}
        <div className="px-5 sm:px-8 lg:px-12 py-14 lg:py-16 border-b border-[#111827]/12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="h-2 w-2 rounded-full bg-[#0F4C3A]" />
              <span className="text-[11px] uppercase tracking-[0.18em] text-[#4B5563] font-semibold">
                Faculty &amp; Specialists
              </span>
            </div>
            <h2 className="font-serif text-[36px] sm:text-[46px] lg:text-[52px] leading-[1.06] tracking-[-0.025em] text-[#111827]">
              Unhurried care by{" "}
              <span className="italic text-[#0F4C3A]">senior clinicians.</span>
            </h2>
            <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.6] text-[#4B5563] max-w-[54ch]">
              Every specialist at Awadh Atelier sees a limited number of
              appointments per hour—so you get thorough clinical listening, not
              a hurried prescription.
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
                  onClick={() => setActiveBranch(branch)}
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

        {/* SHARP 2-COLUMN / 4-COLUMN DOCTORS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 bg-[#111827]/12 gap-[1px] border-b border-[#111827]/12">
          <AnimatePresence mode="popLayout">
            {filteredDoctors.map((doc) => {
              const chosenSlot = selectedSlots[doc.id] || doc.slots[0];

              return (
                <motion.article
                  key={doc.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="group bg-white hover:bg-[#FAFAFA] p-6 sm:p-7 flex flex-col justify-between transition-colors duration-300"
                >
                  <div>
                    {/* Top Meta: Availability + Branch */}
                    <div className="flex items-center justify-between gap-2 mb-6">
                      <div className="inline-flex items-center gap-2 text-[10.5px] uppercase tracking-[0.12em] font-semibold">
                        <span
                          className={`h-2 w-2 rounded-full ${
                            doc.availableToday
                              ? "bg-emerald-500"
                              : "bg-amber-500"
                          }`}
                        />
                        <span
                          className={
                            doc.availableToday
                              ? "text-[#0F4C3A]"
                              : "text-amber-700"
                          }
                        >
                          {doc.availableToday ? "Available Today" : "Next Day"}
                        </span>
                      </div>
                      <span className="text-[10.5px] uppercase tracking-[0.12em] text-[#6B7280] font-medium">
                        {doc.experience}
                      </span>
                    </div>

                    {/* Circular Avatar (Strictly rounded-full per design rule) */}
                    <div className="flex items-center gap-4 mb-5">
                      <div className="relative shrink-0">
                        <img
                          src={doc.image}
                          alt={doc.name}
                          className="w-20 h-20 rounded-full object-cover object-top border border-[#111827]/15 grayscale group-hover:grayscale-0 transition-all duration-300"
                        />
                        {doc.availableToday && (
                          <span
                            title="OPD Active Today"
                            className="absolute bottom-0.5 right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white"
                          />
                        )}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-serif text-[21px] leading-[1.2] text-[#111827] group-hover:text-[#0F4C3A] transition-colors">
                          {doc.name}
                        </h3>
                        <p className="text-[11px] uppercase tracking-[0.1em] text-[#0F4C3A] font-semibold mt-1">
                          {doc.department}
                        </p>
                      </div>
                    </div>

                    {/* Role & Qualifications */}
                    <p className="text-[13px] font-medium text-[#111827]">
                      {doc.role}
                    </p>
                    <div className="mt-3 space-y-1.5 text-[12px] text-[#4B5563]">
                      <p className="flex items-start gap-2">
                        <GraduationCap className="w-3.5 h-3.5 text-[#0F4C3A] shrink-0 mt-0.5" />
                        <span>{doc.qualification}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-[#0F4C3A] shrink-0" />
                        <span>{doc.branch}, Lucknow</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Award className="w-3.5 h-3.5 text-[#0F4C3A] shrink-0" />
                        <span>
                          Consultation: <strong className="text-[#111827]">{doc.fee}</strong> · {doc.languages}
                        </span>
                      </p>
                    </div>

                    {/* Quick Time Slot Picker (Sharp Buttons) */}
                    <div className="mt-6 pt-5 border-t border-[#111827]/10">
                      <p className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] text-[#6B7280] font-semibold mb-2.5">
                        <Clock className="w-3 h-3 text-[#0F4C3A]" />
                        <span>{doc.nextSlot} — Select Slot</span>
                      </p>
                      <div className="grid grid-cols-3 gap-1.5">
                        {doc.slots.map((slot) => {
                          const isSelected = chosenSlot === slot;
                          return (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => handleSelectSlot(doc.id, slot)}
                              className={`py-2 text-[11px] font-medium border transition-colors cursor-pointer ${
                                isSelected
                                  ? "bg-[#0F4C3A] text-white border-[#0F4C3A]"
                                  : "bg-white text-[#111827] border-[#111827]/15 hover:border-[#111827]"
                              }`}
                            >
                              {slot}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Book CTA */}
                  <button
                    type="button"
                    onClick={() =>
                      onOpenBooking?.({
                        branch: doc.branch,
                        department: doc.department,
                        doctor: doc.name,
                        slot: chosenSlot,
                      })
                    }
                    className="mt-6 w-full h-11 bg-[#111827] text-white text-[11px] uppercase tracking-[0.14em] font-medium hover:bg-[#0F4C3A] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Book {chosenSlot}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>

        {/* BOTTOM STRIP: VIEW ALL NOTE */}
        <div className="px-5 sm:px-8 lg:px-12 py-5 bg-[#FAFAFA] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-[12.5px] text-[#4B5563]">
            Showing <strong className="text-[#111827]">{filteredDoctors.length}</strong> of 18+ board-certified specialists across Lucknow.
          </p>
          <button
            type="button"
            onClick={() => onOpenBooking?.({ branch: "Gomti Nagar" })}
            className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#0F4C3A] hover:text-[#111827] transition-colors cursor-pointer self-start sm:self-auto"
          >
            <span>Request Callback from Desk</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}