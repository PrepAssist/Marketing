import { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import Header from "@/components/Header";
import { servicesMetadata } from "@/lib/constants/servicesMetadata";

const SLUG = 'upsc-preparation-automation-tool';
const metadataInfo = servicesMetadata[SLUG];

export const metadata: Metadata = {
  title: metadataInfo?.metaTitle || 'UPSC Preparation Automation Tool | PrepAssist',
  description: metadataInfo?.metaDescription || '',
};

export default function UPSCPreparationAutomationToolPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-500/20">
      <Header />

      <main className="pt-24 pb-16 px-6 max-w-4xl mx-auto relative z-10">

        {/* Hero Section */}
        <div className="mb-16 animate-mobile-enter" style={{ animationDelay: "100ms" }}>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 mb-6 leading-tight">
            UPSC Preparation Automation Tool: Freeing Your Time From the Chores That Do Not Teach
          </h1>
          <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed">
            Here is a hard truth. A large share of the time aspirants spend preparing is not spent learning at all. It is spent on chores, making questions, sorting notes, filtering news, tasks that are necessary but teach nothing. A UPSC preparation automation tool targets exactly these chores, automating them so your time goes to learning instead. This article looks at what gets automated and why it matters.
          </p>
        </div>

        {/* Main Content Article */}
        <article className="prose prose-slate prose-lg max-w-none prose-headings:font-black prose-headings:tracking-tight prose-a:text-indigo-600 hover:prose-a:text-indigo-800 animate-mobile-enter" style={{ animationDelay: "200ms" }}>

          {/* Section 1 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              The hidden tax of manual chores
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              Preparation is full of manual tasks that feel productive but are really overhead. Writing out practice questions, sorting through news, organising notes, these consume hours without directly building knowledge. They are a hidden tax on your study time, and over a long preparation, the tax is heavy.
            </p>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The insight behind automation is that these chores, while necessary, do not require your effort if a tool can do them. By automating the overhead, you reclaim the time it consumed for actual learning. Tools built for{" "}
              <Link
                href="/services/ai-for-upsc-preparation"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                AI for UPSC preparation
              </Link>{" "}
              automate these chores, which is where much of their practical value lies.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 2 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              The chores worth automating
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              An automation tool targets the repetitive tasks that eat time without teaching.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              Making practice questions
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Turning your material into practice by hand is slow, which is why many aspirants skip it. An automation tool generates questions for you, so testing becomes effortless. A{" "}
              <Link
                href="/services/pdf-to-quiz-generator-upsc"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                PDF to quiz generator for UPSC
              </Link>{" "}
              converts a chapter into a quiz in moments, automating a chore that would otherwise take an hour.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              Sorting current affairs
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Filtering the daily flood of news for what matters is time-consuming. An automation tool filters and summarises current affairs, surfacing the relevant developments so you do not have to wade through everything. This reclaims the hours that current affairs sorting consumes.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              Organising material
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Sorting and filing notes and documents is tedious overhead. An automation tool keeps your material organised automatically, so you spend no time filing and no time searching. A single{" "}
              <Link
                href="/services/upsc-ai-app"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                UPSC AI app
              </Link>{" "}
              that organises your material removes this chore entirely.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              Tracking progress
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Manually tracking what you have studied and how you are doing is laborious. An automation tool tracks your progress for you, giving you the picture without the bookkeeping. This frees you from the admin of monitoring your own preparation.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 3 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              What you gain from automation
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              Automating these chores returns three things that matter.
            </p>
            <ul className="space-y-3 mb-6 not-prose">
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Time, reclaimed from overhead and given back to learning.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Energy, preserved for study rather than drained by admin.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Consistency, because automated tasks happen reliably rather than being skipped when you are tired.</span>
              </li>
            </ul>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The combined effect is significant. An aspirant freed from chores can spend more of their limited time and energy on the learning that actually builds results, which is what preparation should be about. Automation does not make you study harder; it stops you from wasting effort on tasks that never taught you anything.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 4 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Automation with judgment
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              A caution is worth adding. Automation should free you from chores, not from thinking. The tool handles the mechanical tasks, but the understanding, the practice, and the learning remain yours. Use automation to remove overhead, not to avoid the genuine work of studying. Used with this judgment, automation amplifies your effort rather than replacing it.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 5 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Where PrepAssist fits
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              PrepAssist is built to automate the chores that consume study time, such as practice, sorting current affairs, organising material, and tracking progress. Rather than leaving you to spend hours on overhead, it frees that time for learning.
            </p>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The honest limits apply. A preparation automation tool cannot guarantee marks, a rank, or selection, and it does not replace the learning it frees time for. What it offers is reclaimed time and energy, spent on study rather than chores. When you want to compare plans, the{" "}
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
              Spending your time where it counts
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Every hour spent on a chore that does not teach is an hour stolen from learning. A UPSC preparation automation tool returns those hours, automating the making of questions, the sorting of news, the organising of notes, and the tracking of progress, so your time and energy go to study instead. Automate the overhead, keep the thinking for yourself, and you transform a preparation half-consumed by chores into one spent where it counts, on the learning that actually moves you toward the exam.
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
                  What is a UPSC preparation automation tool?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  It is a tool that automates the chores of preparation, like making questions and sorting news, so you can focus on learning.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Which chores does it automate?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Making practice questions, sorting current affairs, organising material, and tracking progress.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Why automate these tasks?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Because they consume time without teaching, and automating them returns that time to learning.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  What do I gain from automation?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Reclaimed time, preserved energy, and more consistent completion of necessary tasks.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Does automation replace studying?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  No, it removes overhead so your effort goes to the learning, which remains yours.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Will automation guarantee results?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  No tool can guarantee results, but it frees time and energy for effective study.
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
              Automate UPSC study chores and reclaim hours for learning.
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
