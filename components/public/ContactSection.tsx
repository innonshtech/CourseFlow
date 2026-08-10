"use client";

import React, { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  MessageSquare,
} from "lucide-react";
import { Button } from "@/components/ui/Button";

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.fullName && formData.email && formData.message) {
      setSubmitted(true);
      try {
        await fetch("/api/support", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
      } catch (err) {
        console.error("Failed to submit support request:", err);
      }
    }
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 bg-slate-50 border-t border-slate-200/80 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* ── Section Header ───────────────────────────────────────────── */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 text-blue-700 text-xs font-bold border border-blue-100 shadow-2xs">
            <MessageSquare className="w-3.5 h-3.5 text-blue-600" />
            <span>Contact &amp; Support</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            We&apos;re Here to Help You Succeed
          </h2>

          <p className="text-sm text-slate-600 font-medium leading-relaxed">
            Have questions about a course, technical support, platform pricing, or becoming an instructor? Send us a message and our team will get back to you shortly.
          </p>
        </div>

        {/* ── 2-Column Layout (Desktop) / 1-Column (Mobile) ────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-6xl mx-auto items-start">
          
          {/* Left 5 Columns: Premium Contact Info Card */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200/80 p-7 sm:p-8 shadow-sm space-y-6">
            <div>
              <h3 className="text-xl font-extrabold text-slate-900">Get in Touch</h3>
              <p className="text-xs text-slate-500 font-medium mt-1">
                Reach out directly or use our contact form for quick assistance.
              </p>
            </div>

            <div className="space-y-4">
              {/* Headquarters */}
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50/80 border border-slate-100">
                <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold shrink-0 border border-blue-100 shadow-2xs">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Headquarters</h4>
                  <p className="text-sm font-bold text-slate-900 mt-0.5">Pune, Maharashtra, India</p>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">Educational Technology Hub</p>
                </div>
              </div>

              {/* Email Address */}
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50/80 border border-slate-100">
                <div className="w-11 h-11 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold shrink-0 border border-indigo-100 shadow-2xs">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Email Support</h4>
                  <a
                    href="mailto:support@innonsh.edu"
                    className="text-sm font-bold text-blue-600 hover:text-blue-700 transition-colors mt-0.5 block"
                  >
                    support@innonsh.edu
                  </a>
                </div>
              </div>

              {/* Phone Hotline */}
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50/80 border border-slate-100">
                <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold shrink-0 border border-emerald-100 shadow-2xs">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Phone Hotline</h4>
                  <p className="text-sm font-bold text-slate-900 mt-0.5">+91-98765 43210</p>
                </div>
              </div>

              {/* Business Hours */}
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50/80 border border-slate-100">
                <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold shrink-0 border border-amber-100 shadow-2xs">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Business Hours</h4>
                  <p className="text-sm font-bold text-slate-900 mt-0.5">Monday – Friday</p>
                  <p className="text-xs text-slate-500 font-medium">9:00 AM – 6:00 PM IST</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right 7 Columns: Premium Contact Form Card */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/80 p-7 sm:p-9 shadow-sm space-y-6">
            <div className="space-y-1">
              <h3 className="text-xl font-extrabold text-slate-900">Send Us a Message</h3>
              <p className="text-xs text-slate-500 font-medium">
                Fill out the form below and our support team will respond within 24 hours.
              </p>
            </div>

            {submitted ? (
              <div className="p-8 bg-emerald-50 border border-emerald-200 rounded-2xl text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="text-base font-bold text-slate-900">Message Sent Successfully!</h4>
                <p className="text-xs text-slate-600 leading-relaxed max-w-sm mx-auto font-medium">
                  Thank you for reaching out to Innonsh Edu. Our support team has received your message and will respond shortly.
                </p>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ fullName: "", email: "", subject: "", message: "" });
                  }}
                  className="mt-2 text-xs font-bold border-slate-200"
                >
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      placeholder="e.g. Rahul Sharma"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                      className="w-full h-11 px-4 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-blue-500 transition-all font-medium"
                    />
                  </div>

                  {/* Email Address */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      placeholder="rahul@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full h-11 px-4 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-blue-500 transition-all font-medium"
                    />
                  </div>
                </div>

                {/* Subject */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700">
                    Subject <span className="text-slate-400">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    name="subject"
                    placeholder="Course Inquiry / Technical Issue / General Question"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full h-11 px-4 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-blue-500 transition-all font-medium"
                  />
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700">
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    name="message"
                    rows={5}
                    placeholder="Write your query or message here..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="w-full p-4 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-blue-500 transition-all resize-y font-medium"
                  />
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  size="lg"
                  className="w-full sm:w-auto px-7 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md shadow-blue-600/20"
                >
                  <Send className="w-4 h-4 mr-2" />
                  <span>Send Message</span>
                </Button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
