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
  return new Date().toISOString().split("T")[0];
}

function BookingFormContent({ initialData = null, onDone, isInline = false }) {
  const [step, setStep] = useState(1);
  const [copiedRef, setCopiedRef] = useState(false);
  const [bookingRef, setBookingRef] = useState("");
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    branch: initialData?.branch || "Gomti Nagar",
    department: initialData?.department || DEPARTMENTS[0],
    doctor: initialData?.doctor || "",
    packageName: initialData?.packageName || "",
    collectionMode:
      initialData?.collectionMode ||
      (initialData?.packageName ? "home" : "clinic"),
    date: getDefaultDate(),
    slot: initialData?.slot || "5:30 PM",
    patientName: "",
    phone: "",
    age: "",
    notes: "",
  });

  useEffect(() => {
    if (!initialData) return;
    setStep(1);
    setError("");
    setFormData((prev) => ({
      ...prev,
      branch: initialData.branch || prev.branch,
      department: initialData.department || prev.department,
      doctor: initialData.doctor || "",
      packageName: initialData.packageName || "",
      collectionMode:
        initialData.collectionMode ||
        (initialData.packageName ? "home" : "clinic"),
      slot: initialData.slot || prev.slot,
    }));
  }, [initialData]);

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
    if (formData.phone.replace(/\D/g, "").length < 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }
    setBookingRef(`AWD-${Math.floor(1000 + Math.random() * 9000)}`);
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
    <div className="flex flex-col h-full">
      {/* Step Bar */}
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

      {/* Body */}
      <div className={`flex-1 ${isInline ? "p-6 sm:p-8" : "overflow-y-auto px-6 py-6"}`}>
        {step === 1 && (
          <div className="space-y-5">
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

            <div>
              <label className="block text-[10.5px] uppercase tracking-[0.16em] text-[#4B5563] font-semibold mb-2">
                Select Branch
              </label>
              <div className="grid grid-cols-2 border border-[#111827]/20 bg-white divide-x divide-[#111827]/15">
                {BRANCHES.map((branch) => (
                  <button
                    key={branch}
                    type="button"
                    onClick={() => updateField("branch", branch)}
                    className={`py-3 text-[12px] font-medium transition-colors cursor-pointer ${
                      formData.branch === branch
                        ? "bg-[#111827] text-white"
                        : "bg-white text-[#111827] hover:bg-[#FAFAFA]"
                    }`}
                  >
                    {branch}
                  </button>
                ))}
              </div>
            </div>

            {formData.department === "Pathology & Diagnostics" && (
              <div>
                <label className="block text-[10.5px] uppercase tracking-[0.16em] text-[#4B5563] font-semibold mb-2">
                  Collection Mode
                </label>
                <div className="grid grid-cols-2 border border-[#111827]/20 bg-white divide-x divide-[#111827]/15">
                  <button
                    type="button"
                    onClick={() => updateField("collectionMode", "home")}
                    className={`py-2.5 text-[11.5px] uppercase tracking-[0.1em] font-medium flex items-center justify-center gap-2 cursor-pointer ${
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
                    onClick={() => updateField("collectionMode", "clinic")}
                    className={`py-2.5 text-[11.5px] uppercase tracking-[0.1em] font-medium flex items-center justify-center gap-2 cursor-pointer ${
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

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10.5px] uppercase tracking-[0.16em] text-[#4B5563] font-semibold mb-2">
                  Department
                </label>
                <select
                  value={formData.department}
                  onChange={(e) => updateField("department", e.target.value)}
                  className="w-full h-12 px-4 bg-white border border-[#111827]/20 text-[13.5px] font-medium text-[#111827] focus:outline-none focus:border-[#0F4C3A]"
                >
                  {DEPARTMENTS.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[10.5px] uppercase tracking-[0.16em] text-[#4B5563] font-semibold mb-2">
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
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-[10.5px] uppercase tracking-[0.16em] text-[#4B5563] font-semibold mb-2">
                <Clock className="w-3.5 h-3.5 text-[#0F4C3A]" />
                <span>Choose Time Slot (IST)</span>
              </label>
              <div className="grid grid-cols-4 gap-2">
                {TIME_SLOTS.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => updateField("slot", slot)}
                    className={`py-2.5 text-[11.5px] font-medium border transition-colors cursor-pointer ${
                      formData.slot === slot
                        ? "bg-[#0F4C3A] text-white border-[#0F4C3A]"
                        : "bg-white text-[#111827] border-[#111827]/15 hover:border-[#111827]"
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <form onSubmit={handleConfirm} className="space-y-5">
            <div className="p-4 bg-[#111827] text-white flex items-center justify-between gap-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.16em] text-emerald-400 font-semibold">
                  {formData.branch} · {formData.slot}
                </p>
                <p className="text-[13.5px] font-medium mt-0.5">
                  {formData.packageName || formData.doctor || formData.department}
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
                  onChange={(e) => updateField("patientName", e.target.value)}
                  className="w-full h-12 pl-11 pr-4 bg-white border border-[#111827]/20 text-[14px] text-[#111827] focus:outline-none focus:border-[#0F4C3A]"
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
                    className="w-full h-12 pl-11 pr-4 bg-white border border-[#111827]/20 text-[14px] text-[#111827] focus:outline-none focus:border-[#0F4C3A]"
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
                  placeholder="34"
                  value={formData.age}
                  onChange={(e) => updateField("age", e.target.value)}
                  className="w-full h-12 px-4 bg-white border border-[#111827]/20 text-[14px] text-[#111827] focus:outline-none focus:border-[#0F4C3A]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10.5px] uppercase tracking-[0.16em] text-[#4B5563] font-semibold mb-2">
                Symptoms / Notes (Optional)
              </label>
              <textarea
                rows={3}
                placeholder="Locality in Lucknow or brief note..."
                value={formData.notes}
                onChange={(e) => updateField("notes", e.target.value)}
                className="w-full p-4 bg-white border border-[#111827]/20 text-[13.5px] text-[#111827] focus:outline-none focus:border-[#0F4C3A] resize-none"
              />
            </div>

            {error && (
              <p className="text-[12.5px] text-red-700 bg-red-50 border border-red-200 px-3.5 py-2.5">
                {error}
              </p>
            )}

            <div className="flex items-start gap-2.5 text-[11.5px] text-[#6B7280]">
              <ShieldCheck className="w-4 h-4 text-[#0F4C3A] shrink-0 mt-0.5" />
              <span>
                No advance payment needed. Desk confirms via call or WhatsApp.
              </span>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="h-12 px-5 border border-[#111827]/20 text-[#111827] text-[11.5px] uppercase tracking-[0.12em] font-medium hover:bg-[#FAFAFA] flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
              <button
                type="submit"
                className="flex-1 h-12 bg-[#0F4C3A] text-white text-[12px] uppercase tracking-[0.14em] font-medium hover:bg-[#111827] flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Confirm Appointment</span>
                <Check className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <div className="flex flex-col items-center text-center pt-2">
              <div className="w-14 h-14 rounded-full bg-[#0F4C3A] text-white flex items-center justify-center mb-4">
                <Check className="w-7 h-7" />
              </div>
              <h3 className="font-serif text-[28px] text-[#111827]">
                Slot Reserved
              </h3>
              <p className="text-[13.5px] text-[#4B5563] mt-1">
                Registered for{" "}
                <strong className="text-[#111827]">
                  {formData.patientName}
                </strong>
                .
              </p>
            </div>

            <div className="bg-white border border-[#111827]/20 divide-y divide-[#111827]/12">
              <div className="px-5 py-4 bg-[#111827] text-white flex items-center justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-emerald-400 font-semibold">
                    Reference Token
                  </p>
                  <p className="font-serif text-[24px] mt-0.5">{bookingRef}</p>
                </div>
                <button
                  type="button"
                  onClick={handleCopyRef}
                  className="inline-flex items-center gap-1.5 border border-white/25 px-3 h-8 text-[10.5px] uppercase tracking-[0.12em] hover:bg-white hover:text-[#111827] cursor-pointer"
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
                <span className="text-[#6B7280]">Date &amp; Slot</span>
                <span className="font-semibold text-[#0F4C3A]">
                  {formData.date} · {formData.slot}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => (isInline ? setStep(1) : onDone?.())}
              className="w-full h-12 bg-[#111827] text-white text-[12px] uppercase tracking-[0.14em] font-medium hover:bg-[#0F4C3A] cursor-pointer"
            >
              {isInline ? "Book Another Slot" : "Done & Return to Page"}
            </button>
          </div>
        )}
      </div>

      {/* Step 1 Footer Button */}
      {step === 1 && (
        <div className="px-6 py-4 bg-white border-t border-[#111827]/12 shrink-0">
          <button
            type="button"
            onClick={() => setStep(2)}
            className="w-full h-12 bg-[#0F4C3A] text-white text-[12px] uppercase tracking-[0.14em] font-medium hover:bg-[#111827] transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Continue to Patient Details</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}

export default function BookingDrawer({
  isOpen = false,
  onClose,
  initialData = null,
  inline = false,
}) {
  useEffect(() => {
    if (inline || !isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [inline, isOpen, onClose]);

  // MODE 1: Directly visible on Home Page
  if (inline) {
    return (
      <section
        id="book-appointment"
        className="w-full bg-white text-[#111827] border-b border-[#111827]/12 py-14 lg:py-20 px-5 sm:px-8 lg:px-12"
      >
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 border border-[#111827]/15 bg-[#FAFAFA]">
          <div className="lg:col-span-5 p-8 sm:p-10 lg:p-12 bg-[#111827] text-white flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[10.5px] uppercase tracking-[0.18em] text-emerald-400 font-semibold">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span>Instant Appointment Desk</span>
              </div>
              <h2 className="mt-5 font-serif text-[34px] sm:text-[42px] leading-[1.08]">
                Reserve your visit in{" "}
                <span className="italic text-emerald-400">60 seconds.</span>
              </h2>
              <p className="mt-4 text-[14.5px] text-gray-300 leading-relaxed">
                Gomti Nagar aur Hazratganj dono branches ke liye direct slot
                booking aur morning home sample pickup.
              </p>
            </div>
            <p className="mt-10 text-[12px] text-gray-400 border-t border-white/10 pt-5">
              Need help? Call <strong className="text-white">+91 522 400 1234</strong>
            </p>
          </div>
          <div className="lg:col-span-7 bg-[#FAFAFA]">
            <BookingFormContent initialData={initialData} isInline />
          </div>
        </div>
      </section>
    );
  }

  // MODE 2: Slide-Over Drawer
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[999] flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#111827]/60"
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.28, ease: "easeOut" }}
            className="relative z-10 w-full max-w-[500px] h-full bg-[#FAFAFA] text-[#111827] border-l border-[#111827]/20 flex flex-col shadow-2xl"
          >
            <div className="px-6 py-5 bg-[#111827] text-white flex items-center justify-between border-b border-white/10 shrink-0">
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-emerald-400 font-semibold">
                  Awadh Atelier · Lucknow
                </p>
                <h2 className="font-serif text-[24px] leading-tight mt-0.5">
                  Reserve a Visit
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close booking drawer"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-[#111827] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <BookingFormContent initialData={initialData} onDone={onClose} />
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}