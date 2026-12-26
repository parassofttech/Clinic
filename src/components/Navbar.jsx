"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Phone,
  MapPin,
  Clock,
  ChevronDown,
  ArrowUpRight,
  Menu,
  X,
  Stethoscope,
  HeartPulse,
  Microscope,
  Sparkles,
  Calendar,
  ShieldCheck,
} from "lucide-react";

const DEPARTMENTS = [
  {
    name: "Cardiology & Heart Care",
    desc: "ECG, 2D Echo & Preventive Cardiac Clinic",
    href: "#departments",
    icon: HeartPulse,
  },
  {
    name: "Internal Medicine",
    desc: "Diabetes, Hypertension & General Care",
    href: "#departments",
    icon: Stethoscope,
  },
  {
    name: "Pathology & Diagnostics",
    desc: "Same-day NABL Accredited Lab Reports",
    href: "#diagnostics",
    icon: Microscope,
  },
  {
    name: "Dermatology & Aesthetics",
    desc: "Clinical Skin, Hair & Laser Treatments",
    href: "#departments",
    icon: Sparkles,
  },
];

const LANDING_LINKS = [
  { id: "doctors", label: "Doctors", href: "#doctors" },
  { id: "diagnostics", label: "Diagnostics", href: "#diagnostics" },
  { id: "reviews", label: "Reviews", href: "#reviews" },
  { id: "contact", label: "Contact", href: "#contact" },
];

const BRANCH_DATA = {
  "Gomti Nagar": {
    address: "Vibhuti Khand, Gomti Nagar, Lucknow",
    timing: "Mon – Sun · 8:00 AM – 9:00 PM",
  },
  Hazratganj: {
    address: "Mahatma Gandhi Marg, Hazratganj, Lucknow",
    timing: "Mon – Sat · 9:00 AM – 8:00 PM",
  },
};

export default function Navbar({ onOpenBooking }) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("");
  const [deptOpen, setDeptOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeBranch, setActiveBranch] = useState("Gomti Nagar");

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 24);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
      setScrollProgress(Math.min(100, Math.max(0, progress)));

      // Active section scroll-spy
      const sectionIds = ["departments", ...LANDING_LINKS.map((l) => l.id)];
      let current = "";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160 && rect.bottom >= 160) {
            current = id;
            break;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileOpen]);

  const handleAnchorClick = (e, href) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const offset = 84;
        const top =
          target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: "smooth" });
      }
      setDeptOpen(false);
      setMobileOpen(false);
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 w-full">
        {/* TOP UTILITY BAR (Desktop) */}
        <div
          className={`hidden md:block bg-[#111827] text-[#F3F4F6] text-[11px] tracking-[0.06em] uppercase transition-all duration-300 overflow-hidden ${
            scrolled
              ? "max-h-0 opacity-0"
              : "max-h-10 opacity-100 border-b border-white/10"
          }`}
        >
          <div className="max-w-[1440px] mx-auto px-6 lg:px-10 h-9 flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span className="text-emerald-400 font-medium">
                  OPD Open Today
                </span>
              </div>

              <span className="text-white/20">|</span>

              <div className="flex items-center gap-2 text-gray-300">
                <Clock className="w-3.5 h-3.5 text-gray-400" />
                <span>{BRANCH_DATA[activeBranch].timing}</span>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="flex items-center gap-3">
                <MapPin className="w-3.5 h-3.5 text-gray-400" />
                {Object.keys(BRANCH_DATA).map((branch) => (
                  <button
                    key={branch}
                    type="button"
                    onClick={() => setActiveBranch(branch)}
                    className={`transition-colors cursor-pointer ${
                      activeBranch === branch
                        ? "text-white font-semibold underline underline-offset-4 decoration-emerald-500"
                        : "text-gray-400 hover:text-white"
                    }`}
                  >
                    {branch}
                  </button>
                ))}
              </div>

              <span className="text-white/20">|</span>

              <a
                href="tel:+915224001234"
                className="flex items-center gap-1.5 text-white hover:text-emerald-400 transition-colors font-medium"
              >
                <Phone className="w-3 h-3" />
                <span>+91 522 400 1234</span>
              </a>
            </div>
          </div>
        </div>

        {/* MAIN NAVIGATION BAR */}
        <nav
          className={`relative w-full transition-all duration-300 border-b border-[#111827]/12 ${
            scrolled
              ? "bg-[#FAFAFA]/98 shadow-sm h-[68px]"
              : "bg-[#FAFAFA] h-[82px]"
          }`}
        >
          <div className="max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-10 h-full flex items-center justify-between">
            {/* BRAND LOGO */}
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="flex items-center gap-3.5 group"
            >
              <div className="relative w-9 h-9 bg-[#0F4C3A] text-white flex items-center justify-center font-serif text-lg font-medium tracking-tight transition-colors group-hover:bg-[#111827]">
                A
                <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 bg-[#111827] group-hover:bg-[#0F4C3A] transition-colors" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-serif text-[20px] sm:text-[22px] tracking-[-0.02em] text-[#111827] font-medium">
                  Awadh Atelier
                </span>
                <span className="text-[9.5px] tracking-[0.22em] uppercase text-[#4B5563] mt-1 font-medium">
                  Clinic &amp; Diagnostics · LKO
                </span>
              </div>
            </a>

            {/* DESKTOP LINKS */}
            <div className="hidden lg:flex items-center h-full gap-9">
              {/* Departments Dropdown */}
              <div
                className="relative h-full flex items-center"
                onMouseEnter={() => setDeptOpen(true)}
                onMouseLeave={() => setDeptOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setDeptOpen((prev) => !prev)}
                  aria-expanded={deptOpen}
                  className={`flex items-center gap-1.5 text-[12.5px] tracking-[0.08em] uppercase font-medium transition-colors cursor-pointer py-1 relative ${
                    deptOpen || activeSection === "departments"
                      ? "text-[#0F4C3A]"
                      : "text-[#111827] hover:text-[#0F4C3A]"
                  }`}
                >
                  Departments
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      deptOpen ? "rotate-180" : ""
                    }`}
                  />
                  {activeSection === "departments" && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#0F4C3A]"
                    />
                  )}
                </button>

                <AnimatePresence>
                  {deptOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.18, ease: "easeOut" }}
                      className="absolute top-full left-0 w-[600px] bg-white border border-[#111827]/15 shadow-2xl grid grid-cols-2 divide-x divide-y divide-[#111827]/10"
                    >
                      {DEPARTMENTS.map((dept) => {
                        const Icon = dept.icon;
                        return (
                          <a
                            key={dept.name}
                            href={dept.href}
                            onClick={(e) => handleAnchorClick(e, dept.href)}
                            className="p-5 hover:bg-[#FAFAFA] transition-colors group flex flex-col justify-between"
                          >
                            <div className="flex items-start justify-between mb-3">
                              <div className="w-8 h-8 rounded-full border border-[#111827]/15 flex items-center justify-center text-[#0F4C3A] group-hover:bg-[#0F4C3A] group-hover:text-white transition-colors">
                                <Icon className="w-4 h-4" />
                              </div>
                              <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-[#0F4C3A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                            </div>
                            <div>
                              <h4 className="text-[13.5px] font-semibold text-[#111827] group-hover:text-[#0F4C3A] transition-colors">
                                {dept.name}
                              </h4>
                              <p className="text-[12px] text-[#6B7280] mt-1 leading-snug">
                                {dept.desc}
                              </p>
                            </div>
                          </a>
                        );
                      })}
                      <div className="col-span-2 bg-[#111827] text-white px-5 py-3 flex items-center justify-between text-[11px] tracking-[0.12em] uppercase">
                        <div className="flex items-center gap-2 text-emerald-400">
                          <ShieldCheck className="w-3.5 h-3.5" />
                          <span>{BRANCH_DATA[activeBranch].address}</span>
                        </div>
                        <a
                          href="#departments"
                          onClick={(e) => handleAnchorClick(e, "#departments")}
                          className="flex items-center gap-1 hover:text-emerald-400 transition-colors font-medium"
                        >
                          <span>Explore All</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {LANDING_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => handleAnchorClick(e, link.href)}
                    className={`text-[12.5px] tracking-[0.08em] uppercase font-medium transition-colors relative group py-1 ${
                      isActive
                        ? "text-[#0F4C3A]"
                        : "text-[#111827] hover:text-[#0F4C3A]"
                    }`}
                  >
                    {link.label}
                    {isActive ? (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#0F4C3A]"
                      />
                    ) : (
                      <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#0F4C3A] transition-all duration-300 group-hover:w-full" />
                    )}
                  </a>
                );
              })}
            </div>

            {/* RIGHT ACTION CONTROLS */}
            <div className="flex items-center gap-3">
              <a
                href="tel:+915224001234"
                aria-label="Call Clinic"
                className="hidden sm:flex w-10 h-10 rounded-full border border-[#111827]/20 items-center justify-center text-[#111827] hover:bg-[#111827] hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onOpenBooking}
                className="hidden sm:inline-flex items-center gap-2.5 bg-[#0F4C3A] text-white px-5 h-10 text-[11.5px] tracking-[0.12em] uppercase font-medium hover:bg-[#111827] transition-colors cursor-pointer"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Book Visit</span>
              </button>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label="Toggle Menu"
                aria-expanded={mobileOpen}
                className="lg:hidden w-10 h-10 border border-[#111827]/20 flex items-center justify-center text-[#111827] hover:bg-[#111827] hover:text-white transition-colors cursor-pointer"
              >
                {mobileOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>

          {/* ULTRA-THIN SCROLL PROGRESS LINE */}
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-transparent pointer-events-none">
            <div
              className="h-full bg-[#0F4C3A] transition-[width] duration-75 ease-out"
              style={{ width: `${scrollProgress}%` }}
            />
          </div>
        </nav>
      </header>

      {/* MOBILE FULL-HEIGHT DRAWER */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-black/40 lg:hidden"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.28, ease: "easeOut" }}
              className="fixed top-0 right-0 bottom-0 z-50 w-[85%] max-w-[380px] bg-[#FAFAFA] border-l border-[#111827]/15 flex flex-col justify-between lg:hidden"
            >
              <div>
                <div className="h-[68px] px-5 border-b border-[#111827]/12 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    <span className="text-[11px] uppercase tracking-[0.12em] font-medium text-[#111827]">
                      OPD Open · {activeBranch}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close Menu"
                    className="w-9 h-9 border border-[#111827]/20 flex items-center justify-center text-[#111827]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="divide-y divide-[#111827]/10">
                  {[
                    { id: "departments", label: "Departments", href: "#departments" },
                    ...LANDING_LINKS,
                  ].map((item) => (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={(e) => handleAnchorClick(e, item.href)}
                      className={`flex items-center justify-between px-6 py-4 text-[16px] font-serif transition-colors ${
                        activeSection === item.id
                          ? "bg-white text-[#0F4C3A]"
                          : "text-[#111827] hover:bg-white"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="w-4 h-4 text-[#0F4C3A]" />
                    </a>
                  ))}
                </div>

                <div className="p-6 border-t border-[#111827]/10">
                  <p className="text-[10px] uppercase tracking-[0.16em] text-[#6B7280] mb-3">
                    Select Branch
                  </p>
                  <div className="grid grid-cols-2 border border-[#111827]/15">
                    {Object.keys(BRANCH_DATA).map((branch) => (
                      <button
                        key={branch}
                        type="button"
                        onClick={() => setActiveBranch(branch)}
                        className={`py-2.5 text-[12px] font-medium transition-colors cursor-pointer ${
                          activeBranch === branch
                            ? "bg-[#111827] text-white"
                            : "bg-white text-[#111827]"
                        }`}
                      >
                        {branch}
                      </button>
                    ))}
                  </div>
                  <p className="text-[11.5px] text-[#4B5563] mt-3 leading-snug">
                    {BRANCH_DATA[activeBranch].address}
                  </p>
                </div>
              </div>

              <div className="p-6 border-t border-[#111827]/12 bg-white space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenBooking?.();
                  }}
                  className="w-full h-12 bg-[#0F4C3A] text-white text-[12px] tracking-[0.12em] uppercase font-medium flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Appointment</span>
                </button>
                <a
                  href="tel:+915224001234"
                  className="w-full h-11 border border-[#111827]/20 text-[#111827] text-[12px] tracking-[0.08em] uppercase font-medium flex items-center justify-center gap-2"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>+91 522 400 1234</span>
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
