"use client";

import React, { useState } from "react";
import {
  HelpCircle,
  ChevronDown,
  Mail,
  Clock,
  MapPin,
  Send,
  CheckCircle2,
  BookOpen,
  FileText,
  Award,
  Compass,
  ShieldCheck,
  Zap,
  DollarSign,
  Video,
  type LucideIcon,
} from "lucide-react";
import { usePageTitle } from "@/context/PageTitleContext";

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ResourceItem {
  title: string;
  description: string;
  icon: LucideIcon;
}

interface HelpSupportViewProps {
  role: "STUDENT" | "CREATOR";
  faqs: FAQItem[];
  categories: string[];
  resources: ResourceItem[];
}

export function HelpSupportView({
  role,
  faqs,
  categories,
  resources,
}: HelpSupportViewProps) {
  usePageTitle(`${role === "STUDENT" ? "Student" : "Creator"} Help & Support`);

  // FAQ accordion toggle state
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Form state
  const [subject, setSubject] = useState("");
  const [category, setCategory] = useState(categories[0] || "General Inquiry");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedSuccess(true);
      setSubject("");
      setMessage("");
      setCategory(categories[0] || "General Inquiry");
    }, 400);
  };

  return (
    <div className="space-y-8 pb-12 max-w-6xl mx-auto">
      {/* ── Page Banner / Title ────────────────────────────────────────── */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-6 sm:p-8 text-white shadow-md relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10 space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-semibold uppercase tracking-wider text-blue-100">
            <HelpCircle className="w-3.5 h-3.5" />
            {role === "STUDENT" ? "Student Support" : "Creator Support"}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            How can we help you today?
          </h1>
          <p className="text-blue-100 text-sm sm:text-base leading-relaxed">
            Find quick answers to common questions, contact our support team directly, or explore resources for {role === "STUDENT" ? "students" : "creators"}.
          </p>
        </div>
      </div>

      {/* ── SECTION 1: Frequently Asked Questions ────────────────────────── */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-blue-600" />
            Frequently Asked Questions
          </h2>
          <p className="text-xs text-slate-500">
            Quick solutions to the most common queries and topics.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden transition-all duration-200"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 font-semibold text-sm sm:text-base text-slate-900 hover:bg-slate-50/80 transition-colors"
                  aria-expanded={isOpen}
                >
                  <span className="flex-1">{faq.question}</span>
                  <div
                    className={`w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500 shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 bg-blue-50 text-blue-600" : ""
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/40 animate-in fade-in duration-150">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ── SECTION 2: Contact Support ──────────────────────────────────── */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Mail className="w-5 h-5 text-blue-600" />
            Contact Support
          </h2>
          <p className="text-xs text-slate-500">
            Reach out directly to our dedicated support channels.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Support Email */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs space-y-2 hover:border-blue-200 transition-all">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-sm">
              <Mail className="w-5 h-5" />
            </div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Support Email
            </p>
            <a
              href="mailto:support@innonsh.com"
              className="text-base font-bold text-blue-600 hover:underline block truncate"
            >
              support@innonsh.com
            </a>
            <p className="text-[11px] text-slate-500">
              Drop us an email anytime for ticket inquiries.
            </p>
          </div>

          {/* Business Hours */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs space-y-2 hover:border-blue-200 transition-all">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-sm">
              <Clock className="w-5 h-5" />
            </div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Business Hours
            </p>
            <p className="text-sm font-bold text-slate-900">
              Monday – Saturday
            </p>
            <p className="text-xs font-semibold text-slate-600">
              9:00 AM – 6:00 PM IST
            </p>
          </div>

          {/* Head Office */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs space-y-2 hover:border-blue-200 transition-all">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-sm">
              <MapPin className="w-5 h-5" />
            </div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Head Office
            </p>
            <p className="text-sm font-bold text-slate-900">HQ</p>
            <p className="text-xs font-semibold text-slate-600">
              Pune, Maharashtra, India
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 3: Need More Help? (Support Request Form) ───────────── */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Send className="w-5 h-5 text-blue-600" />
            Need More Help?
          </h2>
          <p className="text-xs text-slate-500">
            Submit a support ticket and our team will get back to you within 24 hours.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-2xs">
          {submittedSuccess && (
            <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-start gap-3 animate-in fade-in duration-200">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div className="space-y-1 text-xs sm:text-sm">
                <p className="font-bold text-emerald-900">
                  Your support request has been submitted successfully.
                </p>
                <p className="text-emerald-700">
                  Our team has received your ticket and will respond to your registered email address shortly.
                </p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Subject */}
              <div className="space-y-1.5">
                <label
                  htmlFor="support-subject"
                  className="block text-xs font-bold text-slate-700 uppercase tracking-wider"
                >
                  Subject <span className="text-rose-500">*</span>
                </label>
                <input
                  id="support-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g., Issue accessing lesson content"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder:text-slate-400"
                />
              </div>

              {/* Category */}
              <div className="space-y-1.5">
                <label
                  htmlFor="support-category"
                  className="block text-xs font-bold text-slate-700 uppercase tracking-wider"
                >
                  Category <span className="text-rose-500">*</span>
                </label>
                <select
                  id="support-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Message */}
            <div className="space-y-1.5">
              <label
                htmlFor="support-message"
                className="block text-xs font-bold text-slate-700 uppercase tracking-wider"
              >
                Message <span className="text-rose-500">*</span>
              </label>
              <textarea
                id="support-message"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describe your issue or query in detail so we can assist you better..."
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder:text-slate-400 resize-y"
              />
            </div>

            {/* Submit Button */}
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold text-sm shadow-xs transition-colors disabled:opacity-50 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                {isSubmitting ? "Submitting..." : "Submit Request"}
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* ── SECTION 4: Useful Resources ─────────────────────────────────── */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-blue-600" />
            Useful Resources
          </h2>
          <p className="text-xs text-slate-500">
            Helpful guides and documentations to enhance your experience.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {resources.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs space-y-3 hover:border-blue-200 hover:shadow-xs transition-all flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
