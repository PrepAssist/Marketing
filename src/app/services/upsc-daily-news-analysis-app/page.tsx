import { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import Header from "@/components/Header";
import { servicesMetadata } from "@/lib/constants/servicesMetadata";

const SLUG = 'upsc-daily-news-analysis-app';
const metadataInfo = servicesMetadata[SLUG];

export const metadata: Metadata = {
  title: metadataInfo?.metaTitle || 'UPSC Daily News Analysis App | PrepAssist',
  description: metadataInfo?.metaDescription || '',
};

export default function UPSCDailyNewsAnalysisAppPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-500/20">
      <Header />

      <main className="pt-24 pb-16 px-6 max-w-4xl mx-auto relative z-10">

        {/* Hero Section */}
        <div className="mb-16 animate-mobile-enter" style={{ animationDelay: "100ms" }}>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 mb-6 leading-tight">
            UPSC Daily News Analysis App: Turning a Daily Chore Into an Efficient Habit
          </h1>
          <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed">
            The daily news habit is essential for UPSC, but for many aspirants it is also a daily struggle. Reading, filtering, noting, and retaining the news by hand every day is exhausting, and the habit often slips. A UPSC daily news analysis app changes this, turning a daily chore into an efficient, sustainable habit. This article explores how.
          </p>
        </div>

        {/* Main Content Article */}
        <article className="prose prose-slate prose-lg max-w-none prose-headings:font-black prose-headings:tracking-tight prose-a:text-indigo-600 hover:prose-a:text-indigo-800 animate-mobile-enter" style={{ animationDelay: "200ms" }}>

          {/* Section 1 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Why the daily news habit breaks down
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              Daily news analysis is one of the hardest habits to sustain, not because it is difficult but because it is relentless. Done manually, it demands significant time and effort every single day, and on busy or tired days it is the first thing to be skipped. Once skipped repeatedly, the habit collapses, and a backlog builds.
            </p>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The problem is friction. The more effort the daily news takes, the less likely you are to do it consistently. A daily news analysis app attacks this friction, making the habit light enough to sustain. Tools built for{" "}
              <Link
                href="/services/ai-for-upsc-preparation"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                AI for UPSC preparation
              </Link>{" "}
              are designed to make daily news manageable.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 2 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              How a daily news app makes the habit sustainable
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              An app removes the friction that breaks the daily news habit in several ways.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              It filters the news for you
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The app surfaces the relevant news automatically, so you do not spend time sifting through everything. This alone removes much of the daily burden, focusing your reading on what matters.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              It summarises efficiently
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The app condenses the news into concise, focused points, so a daily session takes minutes rather than hours. This efficiency is what makes the habit sustainable even on busy days.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              It organises automatically
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The app keeps your daily news organised by theme and connected to the syllabus, so you do not spend time filing or sorting. A single{" "}
              <Link
                href="/services/upsc-ai-app"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                UPSC AI app
              </Link>{" "}
              holds your daily news with the rest of your study.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              It supports retention
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The app helps you revise and test the news you read. A{" "}
              <Link
                href="/services/pdf-to-quiz-generator-upsc"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                PDF to quiz generator for UPSC
              </Link>{" "}
              can turn your daily news into quizzes, so reading becomes active recall rather than passive consumption.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 3 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              The transformed daily routine
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              With an app, the daily news routine becomes efficient and repeatable.
            </p>
            <ul className="space-y-3 mb-6 not-prose">
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Open the app and see the relevant news already filtered.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Read concise summaries instead of full articles.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Review items connected to your syllabus.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Test yourself quickly to lock in what you read.</span>
              </li>
            </ul>
            <p className="mb-6 text-slate-600 leading-relaxed">
              This routine is fast enough to sustain every day, which is exactly what current affairs demands. The habit stops being a dreaded chore and becomes a quick, productive part of your day. Consistency, once difficult, becomes achievable.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 4 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Consistency is the real win
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The greatest benefit of a daily news app is the consistency it enables. Because the app makes the daily habit light, you actually keep it up, avoiding the backlogs that erratic reading produces. Over months, this sustained daily engagement builds the current affairs foundation the exam demands, which is the real payoff.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 5 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              From daily reading to exam performance
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The purpose of the daily habit is the exam. Current affairs read consistently enriches your Mains answers, and an{" "}
              <Link
                href="/services/upsc-mains-answer-evaluation-ai"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                AI tool for UPSC Mains answer evaluation
              </Link>{" "}
              helps you use it well in your writing. A daily news app supports the whole chain, from efficient daily reading to retention to deployment in answers. The{" "}
              <Link
                href="/pricing"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                pricing
              </Link>{" "}
              page lays out the options.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 6 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Keeping engagement active
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              A caution worth noting. An app makes the habit efficient, but you should still engage actively with the news, understanding and connecting it rather than passively scrolling summaries. The app removes friction, but the learning still requires your attention.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 7 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              A habit you can keep
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The daily news habit decides current affairs preparation, but only if you can actually sustain it. A UPSC daily news analysis app makes that possible, stripping away the friction that causes the habit to break and turning a daily chore into a quick, efficient routine. Let the app filter, summarise, and organise, stay actively engaged with what you read; and feed it into your answers, and the daily news becomes not an exhausting burden you abandon but a sustainable habit that quietly builds your preparation every single day.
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
                  What is a UPSC daily news analysis app?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  It is an app that filters, summarises, organises, and helps you retain the daily news for the exam.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Why does the daily news habit break down?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Done manually, it demands too much time and effort, so it is skipped on busy days and collapses.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  How does an app make it sustainable?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  It filters and summarises the news, so a daily session takes minutes rather than hours.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Does the app help retention?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Yes, it helps you revise and test the news, turning reading into active recall.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Why is consistency so important?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Sustained daily engagement builds the current affairs foundation that sporadic reading cannot.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Will an app guarantee results?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  No tool can guarantee results, but it makes the daily habit sustainable and efficient.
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
              Build a sustainable daily UPSC news habit on iOS and Android.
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
