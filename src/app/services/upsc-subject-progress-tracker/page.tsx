import { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import Header from "@/components/Header";
import { servicesMetadata } from "@/lib/constants/servicesMetadata";

const SLUG = 'upsc-subject-progress-tracker';
const metadataInfo = servicesMetadata[SLUG];

export const metadata: Metadata = {
  title: metadataInfo?.metaTitle || 'UPSC Subject Progress Tracker for GS Papers | PrepAssist',
  description: metadataInfo?.metaDescription || '',
};

export default function UPSCSubjectProgressTrackerPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-500/20">
      <Header />

      <main className="pt-24 pb-16 px-6 max-w-4xl mx-auto relative z-10">

        {/* Hero Section */}
        <div className="mb-16 animate-mobile-enter" style={{ animationDelay: "100ms" }}>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 mb-6 leading-tight">
            UPSC Subject Progress Tracker: Why Balancing All Your Subjects Decides Your Score
          </h1>
          <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed mb-4">
            Two aspirants study for the same number of hours. One clears the exam; the other does not. Often the difference is not effort but balance. The first spread their work evenly across subjects, while the second poured time into favourites and neglected the rest. A UPSC subject progress tracker exists to prevent that second fate by showing you how each subject is doing, so no area is left behind.
          </p>
          <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed">
            This article looks at preparation through the lens of balance, subject by subject.
          </p>
        </div>

        {/* Main Content Article */}
        <article className="prose prose-slate prose-lg max-w-none prose-headings:font-black prose-headings:tracking-tight prose-a:text-indigo-600 hover:prose-a:text-indigo-800 animate-mobile-enter" style={{ animationDelay: "200ms" }}>

          {/* Section 1 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              The hidden danger of uneven preparation
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              UPSC does not let you choose your strong subjects and ignore the weak ones. The syllabus spreads marks across many areas, and a serious weakness in even one can drag down an otherwise strong performance. Yet uneven preparation is extremely common, because aspirants naturally gravitate toward what they enjoy.
            </p>
            <p className="mb-4 text-slate-600 leading-relaxed">
              The pattern usually looks like this.
            </p>
            <ul className="space-y-3 mb-6 not-prose">
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Comfortable subjects get studied often because they feel rewarding.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Difficult subjects get avoided because they feel frustrating.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">The gap between strong and weak subjects widens over time.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">The neglected subjects become a liability that surfaces in the exam.</span>
              </li>
            </ul>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The tragedy is that this imbalance is invisible without tracking. You feel productive studying your strong subjects, unaware that your weak ones are quietly falling behind.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 2 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Why feelings mislead you
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Your sense of how prepared you are is shaped by what you study most, which is usually your strong subjects. This creates false confidence, because the areas you avoid are exactly the ones you think about least. A subject progress tracker replaces this feeling with fact, showing each subject honestly rather than through the flattering lens of preference.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 3 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              How a subject tracker restores balance
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              A subject progress tracker treats each subject as its own measure, so you can see at a glance which are advancing and which are lagging. This per-subject view is what makes balance possible.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              It makes imbalance visible
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The first thing a tracker does is expose the gap. When you see polity far ahead of economy, the imbalance is impossible to ignore, and you can correct it deliberately. Tools built for{" "}
              <Link
                href="/services/ai-for-upsc-preparation"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                AI for UPSC preparation
              </Link>{" "}
              can surface these differences clearly, so your weak subjects stop hiding.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              It guides where to study next
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              A subject tracker turns the question of what to study next from a matter of mood into a matter of evidence. The subject that is lagging is the one that needs attention, regardless of whether you enjoy it. This simple discipline, studying the laggard rather than the favourite, is how balance is maintained.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              It tracks each subject to mastery
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Balance is not just about coverage but about depth. A good subject tracker records not only whether you have studied a subject but how well you perform in it, so you can see which subjects are genuinely strong. A{" "}
              <Link
                href="/services/pdf-to-quiz-generator-upsc"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                PDF to quiz generator for UPSC
              </Link>{" "}
              lets you test each subject, and tracking those results shows true mastery rather than mere coverage.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 4 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Using the tracker week by week
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              A subject tracker works best as a regular guide rather than an occasional glance.
            </p>
            <ul className="space-y-3 mb-6 not-prose">
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Review your subjects at the start of each week.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Identify the one or two lagging furthest behind.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Weight your week toward those subjects.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Confirm progress with testing before moving on.</span>
              </li>
            </ul>
            <p className="mb-6 text-slate-600 leading-relaxed">
              This rhythm steadily pulls your weak subjects up toward your strong ones, closing the gaps that would otherwise cost you. Over a full preparation, this consistent rebalancing produces an even, resilient readiness across the whole syllabus.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 5 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              The confidence of knowing
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              There is a quieter benefit too. Knowing that every subject is progressing, not just your favourites, brings a settled confidence that uneven preparation never provides. You walk toward the exam aware that you have left no obvious hole, which steadies the nerves as much as the knowledge.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 6 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Where PrepAssist fits
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              PrepAssist is built to track your progress subject by subject and keep your preparation balanced. By holding each subject&apos;s coverage and performance together in one{" "}
              <Link
                href="/services/upsc-ai-app"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                UPSC AI app
              </Link>
              , it shows you where you are uneven and what to strengthen next, so no subject is silently neglected.
            </p>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The honest limits apply. A subject progress tracker cannot guarantee marks, a rank, or selection, and it does not replace the study it measures. What it offers is balance, ensuring your effort is spread where the marks are rather than only where you feel comfortable. When you want to compare plans, the{" "}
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
              The balance that wins
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Clearing UPSC is rarely about being brilliant in one subject. It is about being solid across all of them. A UPSC subject progress tracker keeps that balance in view, exposing the gaps your preferences would otherwise hide and guiding your effort toward the subjects that need it. Study by evidence rather than by mood, and you arrive at the exam even and ready, with no weak link waiting to break.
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
                  What is a UPSC subject progress tracker?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  It is a tool that tracks your progress in each subject separately so you can keep your preparation balanced.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Why does subject balance matter?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  UPSC spreads marks across subjects, so a weakness in even one can drag down your whole performance.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Why do aspirants study unevenly?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  They naturally favour subjects they enjoy and avoid difficult ones, widening the gap over time.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  How does a tracker help?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  It makes imbalance visible and guides you to study the lagging subjects rather than your favourites.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Does covered mean strong?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  No, a good tracker measures performance too, so you see genuine mastery, not just coverage.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Will a tracker guarantee success?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  No tool can guarantee results, but balance ensures your effort is spread where the marks are.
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
              Keep every GS subject balanced and track your mastery.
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
