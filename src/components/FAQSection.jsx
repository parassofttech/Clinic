"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  Minus,
  Phone,
  Calendar,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";

const FAQS = [
  {
    id: "faq-1",
    category: "Appointments",
    question: "Kya walk-in ke bajay slot booking zaroori hai?",
    answer:
      "Slot booking se waiting time kaafi kam rehta hai—hamare Gomti Nagar aur Hazratganj OPD mein average wait 6–8 minute ke aas-paas hota hai. Urgent fever ya sudden symptoms ke liye reception desk par same-day priority slot arrange kiya jata hai.",
  },
  {
    id: "faq-2",
    category: "Diagnostics & Lab",
    question: "Home blood sample pickup kitne baje aata hai aur reports kab milti hain?",
    answer:
      "Certified phlebotomists subah 7:00 AM se 11:00 AM ke beech Gomti Nagar, Hazratganj, Indira Nagar, aur Aliganj mein pickup karte hain. Routine CBC, Lipid, Thyroid, aur HbA1c panels ki encrypted digital reports aksar usi shaam tak aa jaati hain.",
  },
  {
    id: "faq-3",
    category: "Diagnostics & Lab",
    question: "Full-body checkup ya fasting profile se pehle kya dhyan rakhna chahiye?",
    answer:
      "Lipid Profile aur Fasting Glucose ke liye 10–12 ghante ki fasting best rehti hai; aap beech mein plain paani pee sakte hain. Thyroid ya routine medicine lete hain toh doctor ki advice ke mutabiq hi adjust karein.",
  },
  {
    id: "faq-4",
    category: "Branches & Billing",
    question: "Kya Sunday ko OPD ya diagnostics khula rehta hai?",
    answer:
      "Gomti Nagar Flagship Sunday ko 8:00 AM se 2:00 PM tak urgent OPD aur selected sample pickups ke liye open rehta hai. Hazratganj Heritage Studio Sunday ko closed rehta hai, lekin follow-up tele-review available hota hai.",
  },
  {
    id: "faq-5",
    category: "Branches & Billing",
    question: "Payment ke kaunse options aur insurance/TPA support milte hain?",
    answer:
      "UPI, cards, net banking, aur cash sabhi branches par accepted hain. Outpatient consultation aur diagnostic receipts insurance reimbursement ke liye itemized format mein di jaati hain; cashless eligibility desk par verify ki ja sakti hai.",
  },
  {
    id: "faq-6",
    category: "Appointments",
    question: "Purani prescriptions aur scan reports kaise share karein?",
    answer:
      "Visit ke waqt printed ya PDF reports saath rakhein—ya booking ke baad desk ke saath share kar dein taaki specialist consultation se pehle baseline trends compare kar sakein.",
  },
];

const CATEGORIES = [
  "All",
  "Appointments",
  "Diagnostics & Lab",
  "Branches & Billing",
];

export default function FAQSection({ onOpenBooking }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [openId, setOpenId] = useState(FAQS[0].id);

  const visibleFaqs =
    activeCategory === "All"
      ? FAQS
      : FAQS.filter((item) => item.category === activeCategory);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="w-full bg-[#FAFAFA] text-[#111827] border-b border-[#111827]/12"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* SECTION HEADER */}
        <div className="px-5 sm:px-8 lg:px-12 py-14 lg:py-16 border-b border-[#111827]/12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="h-2 w-2 rounded-full bg-[#0F4C3A]" />
              <span className="text-[11px] uppercase tracking-[0.18em] text-[#4B5563] font-semibold">
                Patient Guide · FAQ
              </span>
            </div>
            <h2 className="font-serif text-[36px] sm:text-[46px] lg:text-[52px] leading-[1.06] tracking-[-0.025em] text-[#111827]">
              Clear answers before{" "}
              <span className="italic text-[#0F4C3A]">you arrive.</span>
            </h2>
            <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.6] text-[#4B5563] max-w-[54ch]">
              Fasting windows, Sunday timings, home phlebotomy routes, aur
              report turnaround ke baare mein sabse common sawaal.
            </p>
          </div>

          {/* Sharp Category Filter Tabs */}
          <div className="flex flex-wrap border border-[#111827]/20 bg-white self-start lg:self-end">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setActiveCategory(category);
                    const nextList =
                      category === "All"
                        ? FAQS
                        : FAQS.filter((item) => item.category === category);
                    setOpenId(nextList[0]?.id ?? null);
                  }}
                  className={`px-4 py-2.5 text-[11px] uppercase tracking-[0.12em] font-medium transition-colors cursor-pointer border-r last:border-r-0 border-[#111827]/15 ${
                    isActive
                      ? "bg-[#111827] text-white"
                      : "bg-white text-[#111827] hover:bg-[#FAFAFA]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* MAIN SPLIT: STICKY DESK CARD + SHARP ACCORDION */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Sticky Desk Summary */}
          <div className="lg:col-span-4 p-6 sm:p-10 lg:p-12 bg-white border-b lg:border-b-0 lg:border-r border-[#111827]/12">
            <div className="lg:sticky lg:top-28 space-y-6">
              <div className="inline-flex items-center gap-2 border border-[#111827]/15 bg-[#FAFAFA] px-3 py-1.5 text-[10.5px] uppercase tracking-[0.14em] text-[#0F4C3A] font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Concierge &amp; Lab Desk</span>
              </div>

              <h3 className="font-serif text-[28px] sm:text-[32px] leading-[1.12] text-[#111827]">
                Koi specific report ya prep doubt hai?
              </h3>

              <p className="text-[13.5px] text-[#4B5563] leading-relaxed">
                Agar aapka sawaal yahan listed nahi hai, toh seedha Gomti Nagar
                desk se baat karein ya apna preferred slot reserve karein.
              </p>

              <div className="space-y-3 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenBooking?.({ branch: "Gomti Nagar" })}
                  className="w-full h-12 bg-[#0F4C3A] text-white text-[11.5px] uppercase tracking-[0.14em] font-medium hover:bg-[#111827] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Appointment</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <a
                  href="tel:+915224001234"
                  className="w-full h-12 border border-[#111827]/20 bg-[#FAFAFA] text-[#111827] text-[11.5px] uppercase tracking-[0.12em] font-medium hover:bg-[#111827] hover:text-white transition-colors flex items-center justify-center gap-2"
                >
                  <Phone className="w-3.5 h-3.5 text-[#0F4C3A]" />
                  <span>Call +91 522 400 1234</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Accordion List */}
          <div className="lg:col-span-8 divide-y divide-[#111827]/12 bg-white">
            {visibleFaqs.map((item, idx) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className="bg-white">
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    className="w-full px-6 sm:px-9 py-6 text-left flex items-start justify-between gap-6 hover:bg-[#FAFAFA] transition-colors cursor-pointer"
                  >
                    <div className="space-y-1.5">
                      <span className="text-[10px] uppercase tracking-[0.16em] text-[#0F4C3A] font-semibold">
                        0{idx + 1} · {item.category}
                      </span>
                      <h3 className="font-serif text-[21px] sm:text-[24px] leading-[1.2] text-[#111827]">
                        {item.question}
                      </h3>
                    </div>

                    <span
                      className={`w-9 h-9 rounded-full border flex items-center justify-center shrink-0 mt-1 transition-colors ${
                        isOpen
                          ? "bg-[#111827] text-white border-[#111827]"
                          : "bg-[#FAFAFA] text-[#111827] border-[#111827]/20"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 sm:px-9 pb-7 pt-1 text-[14px] leading-[1.7] text-[#4B5563] max-w-[68ch] border-t border-[#111827]/6">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}