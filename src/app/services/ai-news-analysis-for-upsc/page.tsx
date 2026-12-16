import { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import Header from "@/components/Header";
import { servicesMetadata } from "@/lib/constants/servicesMetadata";

const SLUG = 'ai-news-analysis-for-upsc';
const metadataInfo = servicesMetadata[SLUG];

export const metadata: Metadata = {
  title: metadataInfo?.metaTitle || 'AI News Analysis for UPSC Aspirants | PrepAssist',
  description: metadataInfo?.metaDescription || '',
};

export default function AINewsAnalysisForUPSCPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-500/20">
      <Header />

      <main className="pt-24 pb-16 px-6 max-w-4xl mx-auto relative z-10">

        {/* Hero Section */}
        <div className="mb-16 animate-mobile-enter" style={{ animationDelay: "100ms" }}>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 mb-6 leading-tight">
            AI News Analysis for UPSC: How Technology Turns Raw Headlines Into Study Material
          </h1>
          <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed">
            A newspaper gives you raw news. What an aspirant actually needs is analysed news, filtered for relevance, explained in context, and connected to the syllabus. The distance between the two is where AI news analysis for UPSC proves its worth, transforming raw headlines into usable study material. This article shows how that transformation happens.
          </p>
        </div>

        {/* Main Content Article */}
        <article className="prose prose-slate prose-lg max-w-none prose-headings:font-black prose-headings:tracking-tight prose-a:text-indigo-600 hover:prose-a:text-indigo-800 animate-mobile-enter" style={{ animationDelay: "200ms" }}>

          {/* Section 1 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              From raw news to study material
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              Raw news is not study material. A headline on its own is just information, unfiltered and disconnected from your preparation. To become useful, it must be analysed, judged for relevance, understood in depth, and tied to what you study. Traditionally, aspirants did all this by hand, which was slow and inconsistent.
            </p>
            <p className="mb-6 text-slate-600 leading-relaxed">
              AI news analysis automates much of this transformation. It takes the raw flow of news and processes it into something exam-ready, saving time and improving consistency. Tools built for{" "}
              <Link
                href="/services/ai-for-upsc-preparation"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                AI for UPSC preparation
              </Link>{" "}
              perform this analysis, which is what separates them from a plain news feed.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 2 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              How AI analyses the news
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              AI news analysis works through several steps that mirror what a skilled aspirant would do by hand, only faster.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              It filters for relevance
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The first step is filtering. AI surfaces the news items relevant to the UPSC syllabus, setting aside the rest. This saves the hours aspirants waste sifting through irrelevant news, focusing attention on what counts.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              It explains and contextualises
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The second step is explanation. AI can clarify a complex development, giving the background and context that a bare headline lacks. This turns a confusing news item into something you understand, which is essential before it can be useful.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              It summarises efficiently
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The third step is summarising. Long articles become concise, focused points, so you absorb the essentials quickly. This compression turns hours of reading into minutes of study.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              It connects to the syllabus
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The fourth step is connection. AI links a news item to the static topics it relates to, so current affairs reinforces your wider preparation rather than sitting apart from it. This connection is the heart of good analysis.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 3 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Why analysed news is more useful
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              Analysed news is far more valuable than raw news for several reasons.
            </p>
            <ul className="space-y-3 mb-6 not-prose">
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">It saves time by removing irrelevant material.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">It is understood, not just read, because context is supplied.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">It is connected, so it strengthens your static knowledge.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">It is concise, so it is quick to revise.</span>
              </li>
            </ul>
            <p className="mb-6 text-slate-600 leading-relaxed">
              This is the difference between drowning in headlines and studying efficiently. Analysed news is study material, while raw news is just information waiting to be processed.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 4 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Retention through testing
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Analysed news still needs to be retained, so it should feed into testing. A{" "}
              <Link
                href="/services/pdf-to-quiz-generator-upsc"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                PDF to quiz generator for UPSC
              </Link>{" "}
              can turn analysed current affairs into quizzes, so the news you process becomes active recall rather than a forgotten summary. Keeping it in one{" "}
              <Link
                href="/services/upsc-ai-app"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                UPSC AI app
              </Link>{" "}
              connects your analysed news to the rest of your study.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 5 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Using analysed news in the exam
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The purpose of analysis is the exam. Analysed, understood, and connected news enriches your Mains answers, and an{" "}
              <Link
                href="/services/upsc-mains-answer-evaluation-ai"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                AI tool for UPSC Mains answer evaluation
              </Link>{" "}
              helps you deploy it well in your writing. Analysis that ends in better answers is analysis that pays off. The{" "}
              <Link
                href="/pricing"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                pricing
              </Link>{" "}
              page lays out options if you want tools to support this.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 6 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Keeping your judgment active
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              A note of balance. AI analysis supports your understanding but does not replace your own thinking. Read the analysed news critically, form your own view, and connect it to your knowledge, rather than passively accepting summaries. Used with active judgment, AI analysis amplifies your preparation.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 7 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              From headlines to understanding
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Raw headlines are not preparation. AI news analysis for UPSC bridges the gap between raw news and study material, filtering, explaining, summarising, and connecting the daily flow into something you can actually learn from. Let technology handle the processing, keep your own judgment active, and feed the analysed news into testing and answers, and you turn the overwhelming stream of headlines into a steady source of exam-ready understanding.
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
                  What is AI news analysis for UPSC?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  It is the use of AI to filter, explain, summarise, and connect news into usable study material.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  How is analysed news better than raw news?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  It is relevant, understood, connected, and concise, rather than unfiltered information.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  How does AI analyse the news?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  It filters for relevance, explains and contextualises, summarises, and connects to the syllabus.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Does analysed news need revision?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Yes, it should be revised and tested so it is retained rather than forgotten.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Can analysed news help Mains?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Yes, understood and connected news enriches your Mains answers.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Will AI analysis guarantee results?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  No tool can guarantee results, but it makes current affairs far more efficient.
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
              Turn daily headlines into exam-ready UPSC notes and quizzes.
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
