import { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import Header from "@/components/Header";
import { servicesMetadata } from "@/lib/constants/servicesMetadata";

const SLUG = 'upsc-progress-dashboard';
const metadataInfo = servicesMetadata[SLUG];

export const metadata: Metadata = {
  title: metadataInfo?.metaTitle || 'UPSC Progress Dashboard for Smarter Prep | PrepAssist',
  description: metadataInfo?.metaDescription || '',
};

export default function UPSCProgressDashboardPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-500/20">
      <Header />

      <main className="pt-24 pb-16 px-6 max-w-4xl mx-auto relative z-10">

        {/* Hero Section */}
        <div className="mb-16 animate-mobile-enter" style={{ animationDelay: "100ms" }}>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 mb-6 leading-tight">
            UPSC Progress Dashboard: Reading the Story Your Numbers Are Telling You
          </h1>
          <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed mb-4">
            A single number rarely tells you much. But numbers arranged well, side by side, over time, begin to tell a story. That is what a UPSC progress dashboard does. It gathers the scattered signals of your preparation into one view and turns them into a narrative you can read, understand, and respond to.
          </p>
          <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed">
            This article is about learning to read that story.
          </p>
        </div>

        {/* Main Content Article */}
        <article className="prose prose-slate prose-lg max-w-none prose-headings:font-black prose-headings:tracking-tight prose-a:text-indigo-600 hover:prose-a:text-indigo-800 animate-mobile-enter" style={{ animationDelay: "200ms" }}>

          {/* Section 1 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              What a dashboard is really for
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              A progress dashboard is often mistaken for decoration, a set of pretty charts that make preparation feel modern. Its real purpose is comprehension. A dashboard takes data you could never hold in your head, across subjects, tests, and weeks, and presents it so you can grasp your position at a glance.
            </p>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The question a dashboard answers is simple but vital. Where do I actually stand right now? Without one, aspirants rely on gut feeling, which is often wrong, flattering strong areas and hiding weak ones.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 2 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              From data to understanding
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The value of a dashboard is the leap from raw data to understanding. A list of test scores is data. A dashboard that shows those scores trending up in one subject and flat in another is understanding. The arrangement is what creates meaning, and meaning is what guides action.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 3 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Reading the key signals
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              A good dashboard shows several signals, and learning to read them together is the skill that makes it powerful.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              The coverage signal
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              One part of the dashboard shows how much of the syllabus you have covered. Read this to see the shape of your preparation, where it is advanced and where it is thin. A lopsided coverage map is a warning to balance your effort.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              The performance signal
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Another part shows your test and quiz results over time. Read this not as single scores but as trends. Rising accuracy in a subject is encouraging. A flat or falling line is a signal to intervene. A{" "}
              <Link
                href="/services/pdf-to-quiz-generator-upsc"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                PDF to quiz generator for UPSC
              </Link>{" "}
              feeds this signal by letting you generate practice from your material, so the dashboard reflects real testing.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              The consistency signal
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              A third part shows your study rhythm over days and weeks. Read this for steadiness. A broken pattern warns you that your routine is slipping, often before you feel it yourself.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              The weakness signal
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The most valuable signal is where your weaknesses cluster. Read this honestly, because the topics and subjects that show up weakest are exactly where your next effort should go.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 4 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Letting the dashboard guide your week
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              A dashboard earns its place when it shapes your decisions. Reading it should change what you do next.
            </p>
            <p className="mb-4 text-slate-600 leading-relaxed">
              A practical way to use it is a weekly review.
            </p>
            <ul className="space-y-3 mb-6 not-prose">
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Open the dashboard at the start of each week.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Note the weakest coverage area and plan to advance it.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Note the subject with the flattest performance trend and plan extra practice.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Check your consistency and recommit to a steady rhythm if it has slipped.</span>
              </li>
            </ul>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Tools built for{" "}
              <Link
                href="/services/ai-for-upsc-preparation"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                AI for UPSC preparation
              </Link>{" "}
              can bring these signals into one dashboard, so your weekly review takes minutes, and your decisions rest on evidence rather than mood.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 5 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              The danger of ignoring the story
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              A dashboard only helps if you act on what it shows. Aspirants sometimes glance at their numbers, feel reassured by the good ones, and ignore the warnings. Reading the story honestly, including its uncomfortable chapters, is what turns a dashboard from decoration into direction.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 6 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Where PrepAssist fits
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              PrepAssist is built to turn your scattered preparation data into a readable progress dashboard. By bringing your coverage, performance, and consistency into one{" "}
              <Link
                href="/services/upsc-ai-app"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                UPSC AI app
              </Link>
              , it lets you see your true position and respond to it, rather than guessing at how your preparation is going.
            </p>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The honest limits remain. A progress dashboard cannot guarantee marks, a rank, or selection, and it does not replace the study it reflects. What it offers is clarity, turning numbers you could not hold in your head into a story you can act on. When you want to compare plans, the{" "}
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

          {/* Section 7 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Reading between the lines
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Your preparation is always telling a story through its numbers. The trouble is that scattered data is impossible to read. A UPSC progress dashboard gathers that data into one view and lets the story emerge: where you are strong, where you are slipping, and what to do next. Learn to read it honestly, act on what it says, and you turn your numbers into a guide rather than a mystery.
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
                  What is a UPSC progress dashboard?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  It is a single view that gathers your preparation data into charts and signals so you can understand where you stand.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Is a dashboard just for show?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  No, its real purpose is comprehension, turning scattered data into understanding you can act on.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  What signals should I read?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Coverage, performance trends, consistency, and where your weaknesses cluster.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  How do I use a dashboard practically?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Review it weekly and let it guide what you study, practise, and steady next.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Should I focus only on good numbers?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  No, the warnings in your dashboard matter most, since they show where to improve.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Will a dashboard guarantee results?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  No tool can guarantee results, but clarity helps you direct your effort far more effectively.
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
              See your UPSC progress, coverage, and quiz trends in one view.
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
