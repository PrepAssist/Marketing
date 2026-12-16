import { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import Header from "@/components/Header";
import { servicesMetadata } from "@/lib/constants/servicesMetadata";

const SLUG = 'ai-learning-dashboard-upsc';
const metadataInfo = servicesMetadata[SLUG];

export const metadata: Metadata = {
  title: metadataInfo?.metaTitle || 'AI Learning Dashboard for UPSC Aspirants | PrepAssist',
  description: metadataInfo?.metaDescription || '',
};

export default function AILearningDashboardUPSCPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-500/20">
      <Header />

      <main className="pt-24 pb-16 px-6 max-w-4xl mx-auto relative z-10">

        {/* Hero Section */}
        <div className="mb-16 animate-mobile-enter" style={{ animationDelay: "100ms" }}>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 mb-6 leading-tight">
            AI Learning Dashboard UPSC: Your Command Center for Smarter Preparation
          </h1>
          <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed mb-4">
            Every pilot has a cockpit. Every control room has a wall of screens. The reason is simple. Complex endeavours need a single place where all the vital information gathers, so the person in charge can see everything and decide wisely. UPSC preparation is a complex endeavour, and an AI learning dashboard for UPSC is the cockpit it deserves, bringing your learning into one command center.
          </p>
          <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed">
            This article breaks down the parts of that cockpit.
          </p>
        </div>

        {/* Main Content Article */}
        <article className="prose prose-slate prose-lg max-w-none prose-headings:font-black prose-headings:tracking-tight prose-a:text-indigo-600 hover:prose-a:text-indigo-800 animate-mobile-enter" style={{ animationDelay: "200ms" }}>

          {/* Section 1 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Why preparation needs a command center
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              UPSC preparation generates a constant stream of information. What you have studied, how you performed, what you have forgotten, what remains. Scattered, this information is useless, because no one can hold it all in their head. A learning dashboard gathers it into one view, so you can actually command your preparation rather than stumble through it.
            </p>
            <p className="mb-4 text-slate-600 leading-relaxed">
              The difference a command center makes is significant.
            </p>
            <ul className="space-y-3 mb-6 not-prose">
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">You see your whole preparation at a glance.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">You spot problems early, while they are small.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">You make decisions based on information, not guesswork.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">You feel in control rather than overwhelmed.</span>
              </li>
            </ul>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Without this center, preparation becomes reactive, lurching from one topic to the next. With it, preparation becomes deliberate.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 2 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              What makes a dashboard a learning dashboard
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              A learning dashboard does more than display numbers. It focuses on your learning, showing not just what you have done but what you need to do to learn better. Tools built for{" "}
              <Link
                href="/services/ai-for-upsc-preparation"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                AI for UPSC preparation
              </Link>{" "}
              can turn raw activity into learning guidance, which is what separates a true learning dashboard from a mere activity log.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 3 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              The instruments on the dashboard
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Like any cockpit, a learning dashboard has several instruments, each showing something vital.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              The coverage gauge
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              One instrument shows how much of the syllabus you have learned, so you always know your position against the whole. This coverage gauge keeps you oriented in a vast syllabus.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              The performance meter
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Another shows how you are performing on tests and practice, revealing your strengths and weaknesses. A{" "}
              <Link
                href="/services/pdf-to-quiz-generator-upsc"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                PDF to quiz generator for UPSC
              </Link>{" "}
              feeds this meter by letting you test your material, so the dashboard reflects real performance.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              The retention indicator
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              A third instrument shows what you are forgetting, flagging topics due for revision before they fade. This retention view is what keeps old learning from quietly slipping away.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              The next-step guide
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The most useful instrument suggests what to do next, turning the other readings into guidance. Instead of leaving you to interpret the data, it points toward your most valuable next action.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 4 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Flying with the dashboard
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              A cockpit is only useful if the pilot reads it and acts. A learning dashboard works the same way.
            </p>
            <p className="mb-4 text-slate-600 leading-relaxed">
              Make reading it a habit.
            </p>
            <ul className="space-y-3 mb-6 not-prose">
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Check it at the start of each study session to set your focus.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Let the performance meter guide where you practise.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Let the retention indicator tell you what to revise.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Follow the next-step guide when you are unsure where to turn.</span>
              </li>
            </ul>
            <p className="mb-6 text-slate-600 leading-relaxed">
              This habit turns the dashboard from a display into a genuine control system, steering your preparation session by session. For Mains preparation, the same command-centre logic applies to writing, where an{" "}
              <Link
                href="/services/upsc-mains-answer-evaluation-ai"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                AI tool for UPSC Mains answer evaluation
              </Link>{" "}
              gives you readings on your answers to act upon.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 5 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Avoiding dashboard overload
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              A caution is worth noting. A dashboard should simplify, not overwhelm. If you spend more time studying your dashboard than your subjects, it has failed its purpose. Read it quickly, extract your decisions, and return to learning. The cockpit serves the flight, not the other way around.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 6 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Where PrepAssist fits
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              PrepAssist is built to be the command center for your preparation. By gathering your coverage, performance, and retention into one{" "}
              <Link
                href="/services/upsc-ai-app"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                UPSC AI app
              </Link>
              , it gives you a learning dashboard that not only shows your position but guides your next step, so you lead your preparation rather than react to it.
            </p>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The honest limits remain. An AI learning dashboard cannot guarantee marks, a rank, or selection, and it does not replace the study it tracks. What it offers is command, bringing scattered information into one view so your decisions rest on evidence. When you want to compare plans, the{" "}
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
              Taking the controls
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              A complex journey without a cockpit is a journey flown blind. An AI learning dashboard for UPSC gives you the controls, gathering the scattered signals of your preparation into one view and guiding your next move. Read your instruments, act on what they show, and keep the cockpit simple, and you will fly your preparation with the deliberate command that a difficult exam demands.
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
                  What is an AI learning dashboard for UPSC?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  It is a single view that gathers your learning data and guides what to do next.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  How is it a command center?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  It brings all your vital preparation information into one place so you can decide and act wisely.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  What instruments does it show?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Coverage, performance, retention, and a guide to your most useful next step.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  How should I use it?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Check it regularly, let it guide your focus and practice, and follow its next-step suggestions.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Can a dashboard overwhelm me?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  It can if overused. Read it quickly, extract decisions, and return to studying.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Will it guarantee results?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  No tool can guarantee results, but command of your information improves your decisions.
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
              Command your UPSC preparation from one AI learning dashboard.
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
