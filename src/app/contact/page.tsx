import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import { Mail, Building2, ShieldCheck, CheckCircle2, Clock, MessageSquare, ChevronRight, HelpCircle, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us & Entity Information | PrepAssist",
  description: "Contact the PrepAssist team at info@prepassist.in. PrepAssist is an incorporated ed-tech company registered in March 2026, building AI solutions for UPSC preparation.",
};

export default function ContactPage() {
  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-500/20 overflow-x-hidden relative flex flex-col justify-between">
      {/* Background Mesh Gradients */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-0 inset-x-0 h-[600px] bg-gradient-to-b from-indigo-100/60 via-slate-50 to-slate-50"></div>
        <div className="absolute top-[-20%] left-[-10%] w-[800px] h-[800px] bg-rose-100/40 rounded-full blur-[140px]"></div>
        <div className="absolute top-[10%] right-[-10%] w-[600px] h-[600px] bg-sky-100/40 rounded-full blur-[120px]"></div>
      </div>

      <Header />

      <main className="pt-28 pb-20 px-6 max-w-5xl mx-auto relative z-10 w-full">
        {/* Header Section */}
        <div className="text-center pt-8 pb-12 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-200/80 text-xs font-bold text-indigo-700 mb-6 tracking-widest uppercase shadow-sm">
            <Mail className="w-3.5 h-3.5 text-indigo-600" /> Official Channels & Trust
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-slate-900 mb-6">
            Contact PrepAssist
          </h1>
          <p className="text-slate-600 text-lg md:text-xl font-medium max-w-2xl mx-auto leading-relaxed">
            Have questions about our UPSC AI models, subscriptions, institutional partnerships, or need assistance? Reach out to our team directly.
          </p>
        </div>

        {/* Highlight Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {/* Email Support Card */}
          <div className="rounded-[28px] bg-white border border-slate-200 p-8 md:p-10 shadow-lg shadow-slate-200/50 hover:border-indigo-300 transition-all flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50/60 rounded-full blur-3xl pointer-events-none -mr-16 -mt-16"></div>
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-indigo-100/80 border border-indigo-200 flex items-center justify-center text-indigo-600 mb-6 group-hover:scale-105 transition-transform">
                <Mail className="w-7 h-7" />
              </div>
              <span className="text-xs font-black uppercase tracking-widest text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100 inline-block mb-3">
                Primary Contact
              </span>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Email Inquiries</h2>
              <p className="text-slate-600 text-sm font-medium leading-relaxed mb-6">
                For general questions, admissions, feedback, billing support, or partnership inquiries, reach out to our official email address.
              </p>
            </div>

            <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
              <a
                href="mailto:info@prepassist.in"
                className="inline-flex items-center gap-2 text-lg font-black text-indigo-600 hover:text-indigo-700 transition-colors group-hover:underline underline-offset-4"
              >
                info@prepassist.in
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </a>
              <span className="text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full w-fit">
                Turnaround: &lt; 24h
              </span>
            </div>
          </div>

          {/* Registration & Corporate Entity Card */}
          <div className="rounded-[28px] bg-white border border-slate-200 p-8 md:p-10 shadow-lg shadow-slate-200/50 hover:border-emerald-300 transition-all flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-50/60 rounded-full blur-3xl pointer-events-none -mr-16 -mt-16"></div>
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-emerald-100/80 border border-emerald-200 flex items-center justify-center text-emerald-600 mb-6 group-hover:scale-105 transition-transform">
                <Building2 className="w-7 h-7" />
              </div>
              <span className="text-xs font-black uppercase tracking-widest text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100 inline-block mb-3">
                Corporate Entity
              </span>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Company Registration</h2>
              <p className="text-slate-600 text-sm font-medium leading-relaxed mb-6">
                PrepAssist was officially incorporated and registered in <strong className="text-slate-900 font-semibold">March 2026</strong>. Dedicated to building compliant, ethical, and high-precision AI solutions for competitive examination preparation.
              </p>
            </div>

            <div className="pt-6 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-emerald-700 relative z-10">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Registered in March 2026
              </span>
              <span className="text-slate-400 font-semibold">Incorporated in India</span>
            </div>
          </div>
        </div>

        {/* Operational & Support Details Grid */}
        <div className="rounded-3xl bg-white border border-slate-200 p-8 md:p-10 mb-16 shadow-sm">
          <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <Clock className="w-5 h-5 text-indigo-600" /> Operational & Support Guidelines
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">Official Email</span>
              <a href="mailto:info@prepassist.in" className="font-bold text-slate-900 hover:text-indigo-600">
                info@prepassist.in
              </a>
              <p className="text-xs text-slate-500 mt-2">Monitored during business hours</p>
            </div>
            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">Working Hours</span>
              <p className="font-bold text-slate-900">Mon – Sat: 9:00 AM – 7:00 PM IST</p>
              <p className="text-xs text-slate-500 mt-2">Standard Indian Time</p>
            </div>
            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">Company Status</span>
              <p className="font-bold text-emerald-700">Registered March 2026</p>
              <p className="text-xs text-slate-500 mt-2">Active corporate entity</p>
            </div>
          </div>
        </div>

        {/* Dashboard Support Note */}
        <div className="rounded-3xl bg-gradient-to-r from-slate-900 to-indigo-950 text-white p-8 md:p-12 shadow-xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-xs font-bold text-indigo-300 uppercase tracking-wider mb-4 border border-indigo-400/20">
              Registered Aspirants
            </div>
            <h3 className="text-2xl md:text-3xl font-black mb-2">Already have an active workspace?</h3>
            <p className="text-slate-300 text-base max-w-xl">
              Log in to your PrepAssist dashboard to access priority support and directly interact with our academic evaluation team.
            </p>
          </div>
          <a
            href="https://dashboard.prepassist.in/login"
            className="px-8 py-4 rounded-full bg-white text-slate-900 font-bold hover:bg-slate-100 transition-colors shadow-lg shrink-0 flex items-center gap-2"
          >
            Launch Dashboard <ChevronRight className="w-4 h-4" />
          </a>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-slate-200 bg-white py-12 px-6 mt-16">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between text-xs md:text-sm font-semibold text-slate-500 gap-4">
          <p>© {currentYear} PrepAssist Cloud. All architecture reserved. Company registered in March 2026.</p>
          <div className="flex flex-wrap items-center gap-6">
            <a href="mailto:info@prepassist.in" className="hover:text-indigo-600 transition-colors font-bold text-slate-700 flex items-center gap-1.5">
              <Mail className="w-4 h-4 text-indigo-600" /> info@prepassist.in
            </a>
            <span className="text-slate-300 hidden sm:inline">|</span>
            <Link href="/privacy-policy" className="hover:text-slate-800 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-slate-800 transition-colors">Terms of Service</Link>
            <Link href="/delete-account" className="hover:text-slate-800 transition-colors">Delete Account</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
