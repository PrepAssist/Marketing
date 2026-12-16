import { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import Header from "@/components/Header";
import { servicesMetadata } from "@/lib/constants/servicesMetadata";

const SLUG = 'upsc-study-planner-ai';
const metadataInfo = servicesMetadata[SLUG];

export const metadata: Metadata = {
  title: metadataInfo?.metaTitle || 'UPSC Study Planner AI for Daily Targets | PrepAssist',
  description: metadataInfo?.metaDescription || '',
};

export default function UPSCStudyPlannerAIPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-500/20">
      <Header />

      <main className="pt-24 pb-16 px-6 max-w-4xl mx-auto relative z-10">

        {/* Hero Section */}
        <div className="mb-16 animate-mobile-enter" style={{ animationDelay: "100ms" }}>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 mb-6 leading-tight">
            UPSC Study Planner AI: Building a Schedule That Adapts to How You Actually Study
          </h1>
          <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed">
            A plan written on day one rarely survives contact with reality. Topics take longer than expected, some weeks slip, and a rigid schedule soon becomes a source of guilt rather than guidance. A UPSC study planner AI works differently, building a schedule that adapts as your preparation unfolds rather than freezing on the first day. This article explains how AI-driven planning works and how to use it.
          </p>
        </div>

        {/* Main Content Article */}
        <article className="prose prose-slate prose-lg max-w-none prose-headings:font-black prose-headings:tracking-tight prose-a:text-indigo-600 hover:prose-a:text-indigo-800 animate-mobile-enter" style={{ animationDelay: "200ms" }}>

          {/* Section 1 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Why fixed plans fail
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              Most aspirants start with a fixed timetable and abandon it within weeks. The reason is simple. A fixed plan assumes everything goes as predicted, but preparation is unpredictable. A topic proves harder than expected, a week is lost to other commitments, and the plan no longer matches reality. Once a plan is broken, it is usually discarded, leaving the aspirant without direction.
            </p>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The failure is not the aspirant&apos;s but the plan&apos;s rigidity. A plan that cannot adapt is destined to break. This is where AI planning offers something better: a schedule that adjusts to what actually happens.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 2 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              What an adaptive planner does differently
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              An AI study planner updates your schedule based on your real progress, not just your initial intentions. When you fall behind, or a topic takes longer, it adjusts the plan rather than leaving you stranded. Tools built for{" "}
              <Link
                href="/services/ai-for-upsc-preparation"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                AI for UPSC preparation
              </Link>{" "}
              can plan this way, keeping your schedule realistic as circumstances change.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 3 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              How AI planning works
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              An AI planner builds and maintains your schedule through a continuous process rather than a one-time act.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              It starts from your situation
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The planner begins with your inputs, your target timeline, available hours, strong and weak subjects, and current stage. From these, it builds an initial plan shaped to you, not a generic timetable. This personal starting point makes the plan relevant from the outset.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              It prioritises by need
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The planner weights your schedule toward what you most need, giving more time to weak areas and ensuring the whole syllabus is covered. This priority-driven approach means your limited time targets what matters rather than being spread evenly regardless of need.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              It adapts as you progress
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              As you study, the planner watches your progress and adjusts. If you fall behind, it rebalances. If a subject lags, it gives it more attention. This ongoing adaptation keeps the plan realistic, so it guides you rather than shaming you. A single{" "}
              <Link
                href="/services/upsc-ai-app"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                UPSC AI app
              </Link>{" "}
              that holds your plan and progress together makes this adaptation seamless.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 4 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Using an AI planner well
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              An adaptive plan works best when you engage with it properly.
            </p>
            <ul className="space-y-3 mb-6 not-prose">
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Give it accurate inputs so the plan fits your real situation.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Follow the plan each day rather than deciding afresh.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Let it adjust when life disrupts your schedule, without guilt.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Review and update it regularly to keep it relevant.</span>
              </li>
            </ul>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Used this way, the planner removes the daily burden of deciding what to study, which is one of the quiet drains on an aspirant&apos;s energy. You open your plan, see your priorities, and begin, rather than deliberating. The planner can also build in testing, with a{" "}
              <Link
                href="/services/pdf-to-quiz-generator-upsc"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                PDF to quiz generator for UPSC
              </Link>{" "}
              scheduling practice on the topics you have covered.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 5 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Keeping plans realistic
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              A good plan is honest about time. Overloading a schedule with more than you can achieve breeds failure and abandonment. An AI planner should build plans you can actually complete, weighted toward priorities but realistic in scope, so the plan supports rather than discourages you.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 6 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Where PrepAssist fits
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              PrepAssist is built to plan in this adaptive way, building a schedule from your situation, prioritising your needs, and adjusting as you progress. Rather than a rigid timetable that breaks, it offers a living plan that guides you through changing preparation.
            </p>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The honest limits apply. A UPSC study planner AI cannot guarantee marks, a rank, or selection, and it does not replace the study it schedules. What it offers is direction that stays realistic, turning planning from a one-time guess into ongoing guidance. When you want to compare plans, the{" "}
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
              A plan that bends instead of breaking
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The reason most study plans fail is that they cannot adapt, and a plan that cannot adapt is soon abandoned. A UPSC study planner AI solves this by building a schedule that bends with your real progress, prioritising your needs and adjusting when life intervenes. Give it honest inputs, follow it daily, and let it flex when it must, and you gain a plan that guides you through the whole unpredictable journey rather than one that breaks in the first hard week.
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
                  What is a UPSC study planner AI?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  It is a tool that builds and continuously adjusts your study schedule based on your real progress.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Why do fixed plans fail?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  They assume everything goes as predicted, so they break when reality differs and are then abandoned.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  How does an AI planner adapt?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  It watches your progress and rebalances your schedule when you fall behind or a subject lags.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Does it remove daily planning decisions?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Yes, you open your plan and begin, rather than deciding each day afresh.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Should plans be ambitious?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Plans should be realistic and completable, weighted toward priorities but honest about your time.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Will a planner guarantee results?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  No tool can guarantee results, but adaptive planning keeps your effort directed and realistic.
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
              Build an adaptive UPSC study plan that adjusts to your progress.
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
