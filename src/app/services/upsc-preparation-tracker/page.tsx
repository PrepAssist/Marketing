import { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import Header from "@/components/Header";
import { servicesMetadata } from "@/lib/constants/servicesMetadata";

const SLUG = 'upsc-preparation-tracker';
const metadataInfo = servicesMetadata[SLUG];

export const metadata: Metadata = {
  title: metadataInfo?.metaTitle || 'UPSC Preparation Tracker to Monitor Progress | PrepAssist',
  description: metadataInfo?.metaDescription || '',
};

export default function UPSCPreparationTrackerPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-500/20">
      <Header />

      <main className="pt-24 pb-16 px-6 max-w-4xl mx-auto relative z-10">

        {/* Hero Section */}
        <div className="mb-16 animate-mobile-enter" style={{ animationDelay: "100ms" }}>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 mb-6 leading-tight">
            UPSC Preparation Tracker: Measuring the Effort That Actually Moves You Forward
          </h1>
          <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed mb-4">
            Preparation without measurement is like driving at night with the headlights off. You are moving, you are spending effort, but you cannot see whether you are on the road or drifting off it. A UPSC preparation tracker is the headlight. It shows you what you are doing, what you are missing, and whether your effort is translating into progress.
          </p>
          <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed">
            This article breaks down what a tracker should measure and why each dimension matters.
          </p>
        </div>

        {/* Main Content Article */}
        <article className="prose prose-slate prose-lg max-w-none prose-headings:font-black prose-headings:tracking-tight prose-a:text-indigo-600 hover:prose-a:text-indigo-800 animate-mobile-enter" style={{ animationDelay: "200ms" }}>

          {/* Section 1 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Why effort alone is not enough
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              Many aspirants measure their preparation in hours. They study for long stretches and feel productive, yet their results do not reflect the effort. The reason is simple. Hours measure input, not outcome, and a tracker that watches only hours tells you how hard you worked, not how well.
            </p>
            <p className="mb-6 text-slate-600 leading-relaxed">
              A genuine preparation tracker measures the things that actually indicate progress. This requires looking at several dimensions together, because no single number captures a preparation as vast as UPSC.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 2 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              The dimensions a tracker should measure
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              A useful tracker watches more than one thing. Here are the dimensions that matter.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              Syllabus coverage
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The first dimension is how much of the syllabus you have covered. The UPSC syllabus is enormous, and knowing what you have done against what remains is fundamental. A tracker should show coverage clearly, so you never lose sight of the gaps.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              Revision cycles
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Covering a topic once is not enough. The second dimension is how often you have revised each area, because material fades without repetition. A tracker that records revision helps you return to topics before you forget them.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              Testing and accuracy
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The third dimension is performance: how you score on practice and where your accuracy is weak. This turns vague confidence into evidence. A{" "}
              <Link
                href="/services/pdf-to-quiz-generator-upsc"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                PDF to quiz generator for UPSC
              </Link>{" "}
              lets you generate practice from your material, and tracking your results reveals which topics need more work.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              Consistency over time
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The fourth dimension is consistency, whether you are studying steadily or in erratic bursts. Consistency predicts success more reliably than occasional intensity, and a tracker that shows your rhythm helps you keep it steady.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 3 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Turning measurement into action
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              Measurement is only useful if it changes what you do. A tracker that shows your data but does not guide your decisions is just a mirror. A good tracker informs your next step.
            </p>
            <p className="mb-4 text-slate-600 leading-relaxed">
              Here is how the dimensions translate into action.
            </p>
            <ul className="space-y-3 mb-6 not-prose">
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Low coverage in a subject tells you where to study next.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Thin revision on a topic tells you what to revisit.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Weak accuracy in an area tells you what to practise harder.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Broken consistency tells you to steady your routine.</span>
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
              can bring these dimensions together, so your tracker does not just report but directs. The point of tracking is to make better decisions, not to admire numbers.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 4 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Avoiding the trap of vanity metrics
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Beware of tracking only what feels good. Hours studied and pages read are easy to inflate and simple to feel proud of, yet they may hide real weaknesses. A serious tracker watches the harder truths: your gaps, your weak topics, your broken streaks, because those are what actually hold you back.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 5 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Where PrepAssist fits
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              PrepAssist is built to track the dimensions that matter and turn them into guidance. By holding your coverage, revision, and performance together in one{" "}
              <Link
                href="/services/upsc-ai-app"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                UPSC AI app
              </Link>
              , it helps you see your preparation honestly and act on what you see, rather than relying on a vague feeling of how things are going.
            </p>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The honest limits apply. A preparation tracker cannot guarantee marks, a rank, or selection, and it does not replace the study it measures. What it offers is visibility, turning a blind effort into an informed one, so you can direct your time where it matters most. When you want to compare plans, the{" "}
              <Link
                href="/pricing"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                pricing
              </Link>{" "}
              page lays out the options clearly.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 6 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Final thought
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Effort that cannot be seen cannot be steered. A UPSC preparation tracker gives you sight, measuring not just how hard you work but whether that work is moving you toward the exam. Watch the dimensions that matter, act on what they reveal, and your preparation stops being a blind push and becomes a guided climb.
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
                  What is a UPSC preparation tracker?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  It is a tool that measures the key dimensions of your preparation, such as coverage, revision, and performance, to show real progress.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Why not just track study hours?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Hours measure effort, not outcome. A good tracker watches results like coverage and accuracy, not just time spent.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  What should a tracker measure?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Syllabus coverage, revision cycles, testing accuracy, and consistency over time.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  How does tracking help me act?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  It shows where you are weak so you can direct your study toward gaps rather than guessing.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Should I track only positive metrics?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  No, tracking your gaps and weak topics matters more than tracking comfortable numbers like hours.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Will tracking guarantee success?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  No tool can guarantee results, but visibility helps you use your time far more effectively.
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
              Track your UPSC syllabus coverage, revisions, and quiz accuracy.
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
