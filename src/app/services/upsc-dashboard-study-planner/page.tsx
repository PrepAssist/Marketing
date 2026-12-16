import { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import Header from "@/components/Header";
import { servicesMetadata } from "@/lib/constants/servicesMetadata";

const SLUG = 'upsc-dashboard-study-planner';
const metadataInfo = servicesMetadata[SLUG];

export const metadata: Metadata = {
  title: metadataInfo?.metaTitle || 'UPSC Dashboard Study Planner with AI | PrepAssist',
  description: metadataInfo?.metaDescription || '',
};

export default function UPSCDashboardStudyPlannerPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-500/20">
      <Header />

      <main className="pt-24 pb-16 px-6 max-w-4xl mx-auto relative z-10">

        {/* Hero Section */}
        <div className="mb-16 animate-mobile-enter" style={{ animationDelay: "100ms" }}>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 mb-6 leading-tight">
            UPSC Dashboard Study Planner: Turning Your Data Into a Plan for the Week Ahead
          </h1>
          <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed mb-4">
            Knowing where you stand is useful. Knowing what to do next is what actually moves you forward. Many aspirants have a vague sense of their progress but no clear plan built on it, so their study drifts from day to day. A UPSC dashboard study planner closes that gap, taking the data about your preparation and turning it into a concrete plan for the days ahead.
          </p>
          <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed">
            This article shows how a dashboard becomes a planner.
          </p>
        </div>

        {/* Main Content Article */}
        <article className="prose prose-slate prose-lg max-w-none prose-headings:font-black prose-headings:tracking-tight prose-a:text-indigo-600 hover:prose-a:text-indigo-800 animate-mobile-enter" style={{ animationDelay: "200ms" }}>

          {/* Section 1 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              The missing link between knowing and doing
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              A dashboard shows your position. A planner decides your route. On their own, each is incomplete. A dashboard without a planner leaves you informed but directionless, aware of your weak spots yet unsure how to address them. A planner without a dashboard leaves you organised but blind, scheduling study without knowing where it is most needed.
            </p>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Joined together, they become powerful. Your plan is built on your real position, so every scheduled session targets something that matters. This is the idea behind a dashboard study planner, where insight drives the schedule.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 2 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Why planning without data fails
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Plans made without data tend to follow habit or mood. You schedule the subjects you like or the ones that come to mind, not the ones your progress shows you need. Such plans feel productive but miss the mark. A planner grounded in dashboard data escapes this trap, pointing your schedule at your actual gaps. Tools built for{" "}
              <Link
                href="/services/ai-for-upsc-preparation"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                AI for UPSC preparation
              </Link>{" "}
              can connect your progress data to your planning, so your schedule reflects your real needs.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 3 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              How a dashboard planner builds your week
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The process of turning data into a plan follows a clear logic.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              Read the dashboard
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Begin by reading your current position. See which subjects lag, which topics are weak, and where your revision has fallen behind. This reading is the raw material for your plan.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              Set priorities from the data
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Next, let the data set your priorities. The subject furthest behind and the topics weakest in testing become the focus of the coming week. Priorities chosen this way are grounded in evidence, not guesswork.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              Schedule around your priorities
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Then build the schedule. Allocate your available time across the week, weighting it toward your priorities while keeping some balance. A{" "}
              <Link
                href="/services/pdf-to-quiz-generator-upsc"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                PDF to quiz generator for UPSC
              </Link>{" "}
              can be built into the plan, scheduling practice on the weak topics your dashboard flagged.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              Adjust as the week unfolds
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Finally, treat the plan as living. As you study and your dashboard updates, adjust the plan to reflect new progress. A dashboard planner is a loop, not a one-time schedule.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 4 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              The discipline a planner provides
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              Beyond direction, a dashboard planner brings discipline to preparation.
            </p>
            <ul className="space-y-3 mb-6 not-prose">
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">It replaces vague intentions with concrete scheduled sessions.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">It ensures weak areas are actually addressed, not just noticed.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">It balances your week so no subject is forgotten.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">It gives each day a clear, data-driven purpose.</span>
              </li>
            </ul>
            <p className="mb-6 text-slate-600 leading-relaxed">
              This structure is especially valuable for aspirants juggling preparation with other commitments, where unplanned study easily slips away. A plan that tells you exactly what to do protects your limited time.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 5 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Keeping plans realistic
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              A good planner is honest about time. Overloading a week with more than you can do breeds guilt and abandonment. Build plans you can actually complete, weighted toward priorities but realistic in scope, so the plan supports you rather than shames you.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 6 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Where PrepAssist fits
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              PrepAssist is built to join your progress data to your planning. By bringing your dashboard and your schedule together in one{" "}
              <Link
                href="/services/upsc-ai-app"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                UPSC AI app
              </Link>
              , it helps you turn what you know about your preparation into a clear plan for what to do next, so your study is directed rather than drifting.
            </p>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The honest limits apply. A dashboard study planner cannot guarantee marks, a rank, or selection, and it does not replace the study it schedules. What it offers is direction, turning insight into a concrete plan so your time targets what matters. When you want to compare plans, the{" "}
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
              From insight to action
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              A dashboard tells you where you are. A plan tells you where to go. A UPSC dashboard study planner unites the two, turning the honest picture of your progress into a schedule that targets exactly what you need. Read your data, let it set your priorities, build a realistic plan around them, and your week stops drifting and starts driving you, with purpose, toward the exam.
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
                  What is a UPSC dashboard study planner?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  It is a tool that turns your preparation data into a concrete study plan for the days ahead.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  How is it different from a plain planner?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  A plain planner schedules by habit, while a dashboard planner builds the schedule from your real progress data.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Why does planning need data?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Without data, plans follow mood and miss your actual weak areas. Data points the plan at real needs.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  How does it build my week?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  It reads your position, sets priorities from the data, schedules around them, and adjusts as you progress.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Should plans be ambitious?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Plans should be realistic and completable, weighted toward priorities but honest about your available time.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Will a planner guarantee success?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  No tool can guarantee results, but a data-driven plan directs your time far more effectively.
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
              Turn your UPSC progress data into a focused weekly study plan.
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
