import { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import Header from "@/components/Header";
import { servicesMetadata } from "@/lib/constants/servicesMetadata";

const SLUG = 'upsc-2027-preparation-app';
const metadataInfo = servicesMetadata[SLUG];

export const metadata: Metadata = {
  title: metadataInfo?.metaTitle || 'UPSC 2027 Preparation App with AI | PrepAssist',
  description: metadataInfo?.metaDescription || '',
};

export default function UPSC2027PreparationAppPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-500/20">
      <Header />

      <main className="pt-24 pb-16 px-6 max-w-4xl mx-auto relative z-10">

        {/* Hero Section */}
        <div className="mb-16 animate-mobile-enter" style={{ animationDelay: "100ms" }}>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 mb-6 leading-tight">
            UPSC 2027 Preparation App: Planning the Long Road From Here to the Exam
          </h1>
          <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed">
            The exam is years away, and that distance is both a gift and a danger. A UPSC 2027 preparation app helps you treat the long road ahead as a structured journey rather than a vague intention, turning time into progress. This article explores how an app helps you plan and walk the long road from here to 2027.
          </p>
        </div>

        {/* Main Content Article */}
        <article className="prose prose-slate prose-lg max-w-none prose-headings:font-black prose-headings:tracking-tight prose-a:text-indigo-600 hover:prose-a:text-indigo-800 animate-mobile-enter" style={{ animationDelay: "200ms" }}>

          {/* Section 1 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              The challenge of a distant exam
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              A distant exam creates a peculiar challenge. With years to go, there is no urgency, and without urgency, preparation easily drifts. Aspirants start enthusiastically, lose structure, and look up months later with little to show. The long road to 2027 is an advantage only if walked deliberately.
            </p>
            <p className="mb-6 text-slate-600 leading-relaxed">
              A preparation app addresses this by providing structure across the long journey, breaking the vast task into manageable stages and keeping you progressing even when the deadline feels far. Tools built for{" "}
              <Link
                href="/services/ai-for-upsc-preparation"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                AI for UPSC preparation
              </Link>{" "}
              can provide this long-term structure.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 2 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              How an app helps you walk the long road
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              An app supports the long journey in several ways.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              It breaks the journey into stages
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The road to 2027 is too long to face as one task, so an app breaks it into phases: foundations, deepening, practice, and revision. Facing one stage at a time makes the journey manageable and prevents the overwhelm that a distant exam can bring.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              It builds consistent habits early
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Long-term preparation succeeds on habits, and an app helps you build them early. Regular study, testing, and revision become routine, carried by the app&apos;s structure. A{" "}
              <Link
                href="/services/pdf-to-quiz-generator-upsc"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                PDF to quiz generator for UPSC
              </Link>{" "}
              makes the testing habit easy to sustain from the start.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              It tracks progress over the long haul
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Over years, tracking is essential to avoid drift. An app shows your progress across the whole journey, so you can see how far you have come and what remains. This long-term visibility keeps you moving even when the exam is distant.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              It grows with you toward the exam
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              An app should serve not just early foundations but the later stages too, including answer writing as 2027 approaches. An{" "}
              <Link
                href="/services/upsc-mains-answer-evaluation-ai"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                AI tool for UPSC Mains answer evaluation
              </Link>{" "}
              becomes valuable as you advance. A single{" "}
              <Link
                href="/services/upsc-ai-app"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                UPSC AI app
              </Link>{" "}
              that carries you through every stage keeps the journey coherent.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 3 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Making the most of the time ahead
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              Having an app is not enough. Walking the long road well requires intention.
            </p>
            <ul className="space-y-3 mb-6 not-prose">
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Start building deep foundations now, while time is plentiful.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Establish consistent habits early, so they hold for years.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Progress through the stages steadily rather than rushing or drifting.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Use tracking to stay on course across the long journey.</span>
              </li>
            </ul>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Used this way, an app turns the long road to 2027 into steady, cumulative progress rather than wasted time. The{" "}
              <Link
                href="/pricing"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                pricing
              </Link>{" "}
              page lays out options for long-term plans.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 4 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              The danger of waiting
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              A caution for 2027 aspirants. The temptation is to delay serious preparation because the exam feels far away, but this wastes the greatest advantage you have. Starting now, with structure and habits, is what converts your long runway into a decisive edge. An app makes starting early easy, so there is no reason to wait.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 5 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Walking the road deliberately
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The road to UPSC 2027 is long, and whether that length becomes an advantage or a wasted opportunity depends on how you walk it. A UPSC 2027 preparation app turns the distant exam into a structured journey, breaking it into stages, building habits, and tracking progress so you keep moving even when the deadline feels far. Start now, walk the road deliberately with the app&apos;s structure, and the years ahead become not an excuse to delay but the foundation of a preparation built deep, steady, and strong by the time 2027 arrives.
            </p>
          </section>

          {/* FAQ Section */}
          <div className="my-12 p-8 bg-indigo-50/50 rounded-2xl border border-indigo-100/50 not-prose">
            <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center">
              <span className="bg-indigo-600 text-white w-8 h-8 rounded-full flex items-center justify-center mr-3 text-sm">?</span>
              Frequently Asked Questions
            </h3>
            <div className="space-y-4">
              <div>
                <p className="font-bold text-slate-800 text-base">
                  What is a UPSC 2027 preparation app?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  It is an app that helps you plan and walk the long journey to the 2027 exam with structure.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Why is a distant exam a challenge?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Without urgency, preparation easily drifts, so a long runway is an advantage only if used deliberately.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  How does an app help over the long road?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  It breaks the journey into stages, builds habits early, tracks progress, and grows with you.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Should I start preparing now for 2027?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Yes, starting early with structure converts your long runway into a decisive advantage.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Does the app support later stages?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Yes, it should grow with you toward the exam, including answer writing.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Will an app guarantee success?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  No app can guarantee results, but it helps you use your long runway well.
                </p>
              </div>
            </div>
          </div>

        </article>

        {/* Bottom CTA */}
        <div className="mt-16 animate-mobile-enter" style={{ animationDelay: "300ms" }}>
          <div className="bg-gradient-to-br from-[#0f172a] to-slate-800 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden shadow-2xl shadow-indigo-900/20">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/20 rounded-full blur-[80px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/20 rounded-full blur-[80px] pointer-events-none" />

            <h2 className="text-3xl md:text-4xl font-black text-white mb-6 relative z-10 tracking-tight">
              Start your UPSC 2027 preparation on mobile with AI.
            </h2>
            <p className="text-slate-300 text-lg mb-8 max-w-2xl mx-auto relative z-10 font-medium">
              Transform clutter into clarity with automatic topic tagging, full-content search, and AI-powered practice tools on PrepAssist.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
              <a
                href="https://dashboard.prepassist.in/login"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-slate-900 font-bold hover:bg-indigo-50 transition-colors shadow-lg"
              >
                Create Free Account
              </a>
              <Link
                href="/pricing"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-slate-800 text-white font-bold hover:bg-slate-700 transition-colors border border-slate-700"
              >
                View Pricing
              </Link>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}
