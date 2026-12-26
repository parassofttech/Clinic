"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ArrowRight,
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  User,
  Phone,
  Check,
  Copy,
  ShieldCheck,
  Home,
  Building2,
} from "lucide-react";

const BRANCHES = ["Gomti Nagar", "Hazratganj"];

const DEPARTMENTS = [
  "Cardiology & Heart Care",
  "Internal Medicine",
  "Pathology & Diagnostics",
  "Dermatology & Aesthetics",
  "Pediatrics & Child Care",
  "ENT & Sinus Clinic",
];

const TIME_SLOTS = [
  "8:30 AM",
  "9:30 AM",
  "10:45 AM",
  "12:00 PM",
  "4:00 PM",
  "5:30 PM",
  "6:15 PM",
  "7:00 PM",
];

function getDefaultDate() {
  const d = new Date();
  return d.toISOString().split("T")[0];
}

export default function BookingDrawer({
  isOpen,
  onClose,
  initialData = null,
}) {
  const [step, setStep] = useState(1);
  const [copiedRef, setCopiedRef] = useState(false);

  const [formData, setFormData] = useState({
    branch: "Gomti Nagar",
    department: DEPARTMENTS[0],
    doctor: "",
    packageName: "",
    collectionMode: "clinic",
    date: getDefaultDate(),
    slot: "5:30 PM",
    patientName: "",
    phone: "",
    age: "",
    notes: "",
  });

  const [bookingRef, setBookingRef] = useState("");
  const [error, setError] = useState("");

  // Sync pre-filled data whenever drawer opens
  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setError("");
      setCopiedRef(false);
      setFormData((prev) => ({
        ...prev,
        branch: initialData?.branch || prev.branch || "Gomti Nagar",
        department: initialData?.department || prev.department || DEPARTMENTS[0],
        doctor: initialData?.doctor || "",
        packageName: initialData?.packageName || "",
        collectionMode:
          initialData?.collectionMode ||
          (initialData?.packageName ? "home" : "clinic"),
        slot: initialData?.slot || prev.slot || "5:30 PM",
        date: getDefaultDate(),
      }));
    }
  }, [isOpen, initialData]);

  // Lock body scroll & handle ESC key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) onClose?.();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const updateField = (key, value) => {
    setError("");
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleConfirm = (e) => {
    e.preventDefault();
    if (!formData.patientName.trim()) {
      setError("Please enter the patient's full name.");
      return;
    }
    const cleanPhone = formData.phone.replace(/\D/g, "");
    if (cleanPhone.length < 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }
    const code = `AWD-${Math.floor(1000 + Math.random() * 9000)}`;
    setBookingRef(code);
    setStep(3);
  };

  const handleCopyRef = async () => {
    try {
      await navigator.clipboard.writeText(bookingRef);
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 1800);
    } catch {
      setCopiedRef(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* BACKDROP */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-[#111827]/55 backdrop-blur-[2px]"
          />

          {/* SLIDE-OVER SHARP DRAWER */}
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Book Appointment"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3, ease: "easeOut" }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-[500px] bg-[#FAFAFA] text-[#111827] border-l border-[#111827]/20 flex flex-col shadow-2xl"
          >
            {/* DRAWER HEADER */}
            <div className="px-6 py-5 bg-[#111827] text-white flex items-center justify-between border-b border-white/10 shrink-0">
              <div>
                <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-emerald-400 font-semibold">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span>Awadh Atelier · Lucknow</span>
                </div>
                <h2 className="font-serif text-[24px] leading-tight mt-1">
                  {step === 3 ? "Appointment Confirmed" : "Reserve a Visit"}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close booking drawer"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-[#111827] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* SHARP STEP PROGRESS BAR */}
            {step < 3 && (
              <div className="grid grid-cols-2 border-b border-[#111827]/12 bg-white text-[10.5px] uppercase tracking-[0.14em] font-semibold shrink-0">
                <div
                  className={`px-6 py-3 flex items-center gap-2 border-r border-[#111827]/12 ${
                    step === 1
                      ? "bg-[#0F4C3A] text-white"
                      : "text-[#0F4C3A] bg-[#FAFAFA]"
                  }`}
                >
                  <span>01</span>
                  <span>Visit &amp; Slot</span>
                </div>
                <div
                  className={`px-6 py-3 flex items-center gap-2 ${
                    step === 2 ? "bg-[#0F4C3A] text-white" : "text-[#6B7280]"
                  }`}
                >
                  <span>02</span>
                  <span>Patient Details</span>
                </div>
              </div>
            )}

            {/* SCROLLABLE BODY */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              <AnimatePresence mode="wait">
                {/* STEP 1: VISIT & SLOT */}
                {step === 1 && (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6"
                  >
                    {/* Pre-filled Doctor / Package Banner */}
                    {(formData.doctor || formData.packageName) && (
                      <div className="p-4 bg-white border-l-2 border-[#0F4C3A] border-y border-r border-y-[#111827]/12 border-r-[#111827]/12">
                        <p className="text-[10px] uppercase tracking-[0.16em] text-[#0F4C3A] font-semibold">
                          Selected Request
                        </p>
                        <p className="text-[14.5px] font-semibold text-[#111827] mt-1">
                          {formData.packageName || formData.doctor}
                        </p>
                        <p className="text-[12px] text-[#6B7280] mt-0.5">
                          {formData.department} · {formData.branch}
                        </p>
                      </div>
                    )}

                    {/* Branch Selector */}
                    <div>
                      <label className="block text-[10.5px] uppercase tracking-[0.16em] text-[#4B5563] font-semibold mb-2.5">
                        Select Branch
                      </label>
                      <div className="grid grid-cols-2 border border-[#111827]/20 bg-white divide-x divide-[#111827]/15">
                        {BRANCHES.map((branch) => {
                          const isActive = formData.branch === branch;
                          return (
                            <button
                              key={branch}
                              type="button"
                              onClick={() => updateField("branch", branch)}
                              className={`py-3 text-[12px] font-medium transition-colors cursor-pointer ${
                                isActive
                                  ? "bg-[#111827] text-white"
                                  : "bg-white text-[#111827] hover:bg-[#FAFAFA]"
                              }`}
                            >
                              {branch}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Visit Mode (Clinic vs Home Pickup for Diagnostics) */}
                    {formData.department === "Pathology & Diagnostics" && (
                      <div>
                        <label className="block text-[10.5px] uppercase tracking-[0.16em] text-[#4B5563] font-semibold mb-2.5">
                          Collection Mode
                        </label>
                        <div className="grid grid-cols-2 border border-[#111827]/20 bg-white divide-x divide-[#111827]/15">
                          <button
                            type="button"
                            onClick={() => updateField("collectionMode", "home")}
                            className={`py-2.5 text-[11.5px] uppercase tracking-[0.1em] font-medium flex items-center justify-center gap-2 cursor-pointer transition-colors ${
                              formData.collectionMode === "home"
                                ? "bg-[#0F4C3A] text-white"
                                : "bg-white text-[#111827]"
                            }`}
                          >
                            <Home className="w-3.5 h-3.5" />
                            <span>Home Pickup</span>
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              updateField("collectionMode", "clinic")
                            }
                            className={`py-2.5 text-[11.5px] uppercase tracking-[0.1em] font-medium flex items-center justify-center gap-2 cursor-pointer transition-colors ${
                              formData.collectionMode === "clinic"
                                ? "bg-[#111827] text-white"
                                : "bg-white text-[#111827]"
                            }`}
                          >
                            <Building2 className="w-3.5 h-3.5" />
                            <span>Clinic Lab</span>
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Department Dropdown */}
                    <div>
                      <label className="block text-[10.5px] uppercase tracking-[0.16em] text-[#4B5563] font-semibold mb-2.5">
                        Department
                      </label>
                      <select
                        value={formData.department}
                        onChange={(e) =>
                          updateField("department", e.target.value)
                        }
                        className="w-full h-12 px-4 bg-white border border-[#111827]/20 text-[13.5px] font-medium text-[#111827] focus:outline-none focus:border-[#0F4C3A] cursor-pointer"
                      >
                        {DEPARTMENTS.map((dept) => (
                          <option key={dept} value={dept}>
                            {dept}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Preferred Date */}
                    <div>
                      <label className="block text-[10.5px] uppercase tracking-[0.16em] text-[#4B5563] font-semibold mb-2.5">
                        Preferred Date
                      </label>
                      <div className="relative">
                        <Calendar className="w-4 h-4 text-[#0F4C3A] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="date"
                          value={formData.date}
                          min={getDefaultDate()}
                          onChange={(e) => updateField("date", e.target.value)}
                          className="w-full h-12 pl-11 pr-4 bg-white border border-[#111827]/20 text-[13.5px] font-medium text-[#111827] focus:outline-none focus:border-[#0F4C3A]"
                        />
                      </div>
                    </div>

                    {/* Time Slots Grid */}
                    <div>
                      <label className="flex items-center gap-1.5 text-[10.5px] uppercase tracking-[0.16em] text-[#4B5563] font-semibold mb-2.5">
                        <Clock className="w-3.5 h-3.5 text-[#0F4C3A]" />
                        <span>Choose Time Slot (IST)</span>
                      </label>
                      <div className="grid grid-cols-4 gap-2">
                        {TIME_SLOTS.map((slot) => {
                          const isSelected = formData.slot === slot;
                          return (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => updateField("slot", slot)}
                              className={`py-2.5 text-[11.5px] font-medium border transition-colors cursor-pointer ${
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
                  </motion.div>
                )}

                {/* STEP 2: PATIENT DETAILS */}
                {step === 2 && (
                  <motion.form
                    id="booking-patient-form"
                    key="step-2"
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ duration: 0.2 }}
                    onSubmit={handleConfirm}
                    className="space-y-5"
                  >
                    {/* Compact Summary Plate */}
                    <div className="p-4 bg-[#111827] text-white flex items-center justify-between gap-4">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.16em] text-emerald-400 font-semibold">
                          {formData.branch} · {formData.slot}
                        </p>
                        <p className="text-[13.5px] font-medium mt-0.5">
                          {formData.packageName ||
                            formData.doctor ||
                            formData.department}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="text-[10.5px] uppercase tracking-[0.14em] text-gray-300 hover:text-white underline underline-offset-4 cursor-pointer"
                      >
                        Edit
                      </button>
                    </div>

                    <div>
                      <label className="block text-[10.5px] uppercase tracking-[0.16em] text-[#4B5563] font-semibold mb-2">
                        Patient Full Name *
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-[#6B7280] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="text"
                          required
                          placeholder="e.g. Rajesh Verma"
                          value={formData.patientName}
                          onChange={(e) =>
                            updateField("patientName", e.target.value)
                          }
                          className="w-full h-12 pl-11 pr-4 bg-white border border-[#111827]/20 text-[14px] text-[#111827] placeholder:text-gray-400 focus:outline-none focus:border-[#0F4C3A]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-12 gap-3">
                      <div className="col-span-8">
                        <label className="block text-[10.5px] uppercase tracking-[0.16em] text-[#4B5563] font-semibold mb-2">
                          Mobile Number *
                        </label>
                        <div className="relative">
                          <Phone className="w-4 h-4 text-[#6B7280] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type="tel"
                            required
                            placeholder="+91 98XXX XXXXX"
                            value={formData.phone}
                            onChange={(e) => updateField("phone", e.target.value)}
                            className="w-full h-12 pl-11 pr-4 bg-white border border-[#111827]/20 text-[14px] text-[#111827] placeholder:text-gray-400 focus:outline-none focus:border-[#0F4C3A]"
                          />
                        </div>
                      </div>

                      <div className="col-span-4">
                        <label className="block text-[10.5px] uppercase tracking-[0.16em] text-[#4B5563] font-semibold mb-2">
                          Age
                        </label>
                        <input
                          type="number"
                          min="0"
                          max="120"
                          placeholder="e.g. 34"
                          value={formData.age}
                          onChange={(e) => updateField("age", e.target.value)}
                          className="w-full h-12 px-4 bg-white border border-[#111827]/20 text-[14px] text-[#111827] placeholder:text-gray-400 focus:outline-none focus:border-[#0F4C3A]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10.5px] uppercase tracking-[0.16em] text-[#4B5563] font-semibold mb-2">
                        Symptoms / Notes (Optional)
                      </label>
                      <textarea
                        rows={3}
                        placeholder={
                          formData.collectionMode === "home"
                            ? "Enter pickup locality/landmark in Lucknow..."
                            : "Brief reason for visit or prior reports..."
                        }
                        value={formData.notes}
                        onChange={(e) => updateField("notes", e.target.value)}
                        className="w-full p-4 bg-white border border-[#111827]/20 text-[13.5px] text-[#111827] placeholder:text-gray-400 focus:outline-none focus:border-[#0F4C3A] resize-none"
                      />
                    </div>

                    {error && (
                      <p className="text-[12.5px] text-red-700 bg-red-50 border border-red-200 px-3.5 py-2.5">
                        {error}
                      </p>
                    )}

                    <div className="flex items-start gap-2.5 text-[11.5px] text-[#6B7280] pt-1">
                      <ShieldCheck className="w-4 h-4 text-[#0F4C3A] shrink-0 mt-0.5" />
                      <span>
                        No advance payment required. Our desk will confirm your
                        exact slot on WhatsApp or call within 5 minutes.
                      </span>
                    </div>
                  </motion.form>
                )}

                {/* STEP 3: SHARP CONFIRMATION TICKET */}
                {step === 3 && (
                  <motion.div
                    key="step-3"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-6"
                  >
                    <div className="flex flex-col items-center text-center pt-4 pb-2">
                      <div className="w-14 h-14 rounded-full bg-[#0F4C3A] text-white flex items-center justify-center mb-4">
                        <Check className="w-7 h-7" />
                      </div>
                      <h3 className="font-serif text-[28px] text-[#111827]">
                        Slot Reserved
                      </h3>
                      <p className="text-[13.5px] text-[#4B5563] mt-1.5 max-w-[34ch]">
                        We have registered your appointment request for{" "}
                        <strong className="text-[#111827]">
                          {formData.patientName}
                        </strong>
                        .
                      </p>
                    </div>

                    {/* Sharp Token Card */}
                    <div className="bg-white border border-[#111827]/20 divide-y divide-[#111827]/12">
                      <div className="px-5 py-4 bg-[#111827] text-white flex items-center justify-between">
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.16em] text-emerald-400 font-semibold">
                            Reference Token
                          </p>
                          <p className="font-serif text-[24px] tracking-wide mt-0.5">
                            {bookingRef}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={handleCopyRef}
                          className="inline-flex items-center gap-1.5 border border-white/25 px-3 h-8 text-[10.5px] uppercase tracking-[0.12em] hover:bg-white hover:text-[#111827] transition-colors cursor-pointer"
                        >
                          {copiedRef ? (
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

                      <div className="px-5 py-3.5 flex justify-between text-[13px]">
                        <span className="text-[#6B7280]">Branch</span>
                        <span className="font-semibold text-[#111827] flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#0F4C3A]" />
                          {formData.branch}, Lucknow
                        </span>
                      </div>

                      <div className="px-5 py-3.5 flex justify-between text-[13px]">
                        <span className="text-[#6B7280]">Department</span>
                        <span className="font-semibold text-[#111827] text-right">
                          {formData.packageName || formData.department}
                        </span>
                      </div>

                      {formData.doctor && (
                        <div className="px-5 py-3.5 flex justify-between text-[13px]">
                          <span className="text-[#6B7280]">Specialist</span>
                          <span className="font-semibold text-[#111827]">
                            {formData.doctor}
                          </span>
                        </div>
                      )}

                      <div className="px-5 py-3.5 flex justify-between text-[13px]">
                        <span className="text-[#6B7280]">Date &amp; Slot</span>
                        <span className="font-semibold text-[#0F4C3A]">
                          {formData.date} · {formData.slot}
                        </span>
                      </div>

                      <div className="px-5 py-3.5 flex justify-between text-[13px]">
                        <span className="text-[#6B7280]">Contact</span>
                        <span className="font-semibold text-[#111827]">
                          {formData.phone}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* STICKY FOOTER ACTIONS */}
            <div className="px-6 py-4 bg-white border-t border-[#111827]/12 shrink-0">
              {step === 1 && (
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="w-full h-12 bg-[#0F4C3A] text-white text-[12px] uppercase tracking-[0.14em] font-medium hover:bg-[#111827] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Continue to Patient Details</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}

              {step === 2 && (
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="h-12 px-5 border border-[#111827]/20 text-[#111827] text-[11.5px] uppercase tracking-[0.12em] font-medium hover:bg-[#FAFAFA] transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                  <button
                    type="submit"
                    form="booking-patient-form"
                    className="flex-1 h-12 bg-[#0F4C3A] text-white text-[12px] uppercase tracking-[0.14em] font-medium hover:bg-[#111827] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Confirm Appointment</span>
                    <Check className="w-4 h-4" />
                  </button>
                </div>
              )}

              {step === 3 && (
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full h-12 bg-[#111827] text-white text-[12px] uppercase tracking-[0.14em] font-medium hover:bg-[#0F4C3A] transition-colors cursor-pointer"
                >
                  Done &amp; Return to Page
                </button>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}