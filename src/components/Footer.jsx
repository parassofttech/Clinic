"use client";

import React from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowUpRight,
  ArrowUp,
  ShieldCheck,
  
} from "lucide-react";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";

const QUICK_LINKS = [
  { label: "Clinical Specialities", href: "#departments" },
  { label: "Faculty & Doctors", href: "#doctors" },
  { label: "Pathology & Packages", href: "#diagnostics" },
  { label: "Patient Stories", href: "#reviews" },
  { label: "Locations & Hours", href: "#contact" },
  { label: "Book Appointment", href: "#book-appointment" },
];

const DEPARTMENTS = [
  "Cardiology & Heart Care",
  "Internal Medicine",
  "Pathology & Diagnostics",
  "Dermatology & Aesthetics",
  "Pediatrics & Child Care",
  "ENT & Sinus Clinic",
];

export default function Footer({ onOpenBooking }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full bg-[#111827] text-white border-t border-white/10">
      <div className="max-w-[1440px] mx-auto">
        {/* TOP CTA STRIP */}
        <div className="px-5 sm:px-8 lg:px-12 py-10 lg:py-12 border-b border-white/12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2.5 text-[10.5px] uppercase tracking-[0.18em] text-emerald-400 font-semibold">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span>Appointment-First Outpatient Care · Lucknow</span>
            </div>
            <h2 className="mt-3 font-serif text-[28px] sm:text-[36px] leading-[1.12] tracking-[-0.02em]">
              Quiet, unhurried medicine—{" "}
              <span className="italic text-emerald-400">when you need it.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenBooking?.({ branch: "Gomti Nagar" })}
              className="inline-flex items-center gap-2 bg-[#0F4C3A] text-white px-6 h-12 text-[11.5px] uppercase tracking-[0.14em] font-medium hover:bg-white hover:text-[#111827] transition-colors cursor-pointer"
            >
              <span>Book Consultation</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <a
              href="tel:+915224001234"
              className="inline-flex items-center gap-2 border border-white/25 px-5 h-12 text-[11.5px] uppercase tracking-[0.12em] font-medium text-white hover:bg-white hover:text-[#111827] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
              <span>+91 522 400 1234</span>
            </a>
          </div>
        </div>

        {/* MAIN 4-COLUMN ARCHITECTURAL GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 border-b border-white/12 divide-y md:divide-y-0 md:divide-x divide-white/12">
          {/* Column 1: Brand Summary */}
          <div className="lg:col-span-4 p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-[#0F4C3A] text-white flex items-center justify-center font-serif text-[20px] font-bold">
                  A
                </div>
                <div>
                  <p className="font-serif text-[21px] leading-none tracking-[-0.01em]">
                    Awadh Atelier
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-gray-400 mt-1">
                    Clinic &amp; Diagnostics · LKO
                  </p>
                </div>
              </div>

              <p className="mt-5 text-[13.5px] text-gray-300 leading-relaxed max-w-[34ch]">
                Senior specialists, automated NABL-aligned pathology, and calm
                appointment-based care across Gomti Nagar and Hazratganj.
              </p>

              <div className="mt-6 inline-flex items-center gap-2 border border-white/15 bg-white/5 px-3 py-1.5 text-[10.5px] uppercase tracking-[0.14em] text-emerald-300 font-medium">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>NABL-Aligned · Zero Crowded Queues</span>
              </div>
            </div>

            {/* Social Icons (Circular per geometry rule) */}
            <div className="mt-8 flex items-center gap-2.5">
              {[
                { icon: FaInstagram, label: "Instagram", href: "#" },
                { icon: FaFacebook, label: "Facebook", href: "#" },
                { icon: FaLinkedin, label: "LinkedIn", href: "#" },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-gray-300 hover:bg-white hover:text-[#111827] hover:border-white transition-colors"
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="lg:col-span-2 p-7 sm:p-10">
            <p className="text-[10.5px] uppercase tracking-[0.18em] text-emerald-400 font-semibold mb-5">
              Explore
            </p>
            <ul className="space-y-3">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[13px] text-gray-300 hover:text-white transition-colors inline-flex items-center gap-1.5 group"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-emerald-400" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Specialities */}
          <div className="lg:col-span-3 p-7 sm:p-10">
            <p className="text-[10.5px] uppercase tracking-[0.18em] text-emerald-400 font-semibold mb-5">
              Departments
            </p>
            <ul className="space-y-3">
              {DEPARTMENTS.map((dept) => (
                <li key={dept}>
                  <button
                    type="button"
                    onClick={() => onOpenBooking?.({ department: dept })}
                    className="text-[13px] text-gray-300 hover:text-white transition-colors text-left cursor-pointer"
                  >
                    {dept}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Both Lucknow Branches */}
          <div className="lg:col-span-3 p-7 sm:p-10 space-y-6">
            <p className="text-[10.5px] uppercase tracking-[0.18em] text-emerald-400 font-semibold">
              Lucknow Branches
            </p>

            <div className="space-y-1.5 text-[12.5px]">
              <p className="font-semibold text-white flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                Gomti Nagar Flagship
              </p>
              <p className="text-gray-400 leading-relaxed pl-5.5">
                TC-14, Vibhuti Khand, Near Kathauta Crossing, Lucknow 226010
              </p>
              <p className="text-emerald-300/90 flex items-center gap-1.5 pl-5.5 pt-0.5">
                <Clock className="w-3 h-3" />
                <span>Mon–Sat: 8 AM – 9 PM</span>
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 space-y-1.5 text-[12.5px]">
              <p className="font-semibold text-white flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                Hazratganj Studio
              </p>
              <p className="text-gray-400 leading-relaxed pl-5.5">
                2nd Floor, Heritage Arcade, MG Marg, Lucknow 226001
              </p>
              <p className="text-emerald-300/90 flex items-center gap-1.5 pl-5.5 pt-0.5">
                <Clock className="w-3 h-3" />
                <span>Mon–Sat: 9 AM – 8 PM</span>
              </p>
            </div>

            <a
              href="mailto:care@awadhatelier.in"
              className="inline-flex items-center gap-2 text-[12.5px] text-gray-300 hover:text-white transition-colors pt-1"
            >
              <Mail className="w-3.5 h-3.5 text-emerald-400" />
              <span>care@awadhatelier.in</span>
            </a>
          </div>
        </div>

        {/* BOTTOM COPYRIGHT & BACK TO TOP BAR */}
        <div className="px-5 sm:px-8 lg:px-12 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[12px] text-gray-400">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <p>© {new Date().getFullYear()} Awadh Atelier Clinic &amp; Diagnostics.</p>
            <div className="flex items-center gap-4 text-[11.5px]">
              <a href="#contact" className="hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#contact" className="hover:text-white transition-colors">
                Patient Rights
              </a>
              <a href="#contact" className="hover:text-white transition-colors">
                Terms
              </a>
            </div>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.14em] font-semibold text-white hover:text-emerald-400 transition-colors cursor-pointer self-start sm:self-auto"
          >
            <span>Back to Top</span>
            <span className="w-9 h-9 rounded-full border border-white/25 flex items-center justify-center hover:border-emerald-400 transition-colors">
              <ArrowUp className="w-3.5 h-3.5" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}