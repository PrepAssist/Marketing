import { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import Header from "@/components/Header";
import { servicesMetadata } from "@/lib/constants/servicesMetadata";

const SLUG = 'upsc-syllabus-tracker-app';
const metadataInfo = servicesMetadata[SLUG];

export const metadata: Metadata = {
  title: metadataInfo?.metaTitle || 'UPSC Syllabus Tracker App for Prelims & Mains',
  description: metadataInfo?.metaDescription || '',
};

export default function UPSCSyllabusTrackerAppPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-500/20">
      <Header />

      <main className="pt-24 pb-16 px-6 max-w-4xl mx-auto relative z-10">

        {/* Hero Section */}
        <div className="mb-16 animate-mobile-enter" style={{ animationDelay: "100ms" }}>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 mb-6 leading-tight">
            UPSC Syllabus Tracker App: Conquering a Vast Syllabus One Topic at a Time
          </h1>
          <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed mb-4">
            The UPSC syllabus is famous for its size. It spans history, polity, economy, geography, environment, science, ethics, current affairs, and more, and its breadth is the first thing that overwhelms new aspirants. Facing it without a map is like being handed a continent and told to walk across it. A UPSC syllabus tracker app is that map, showing you where you have been, where you are, and where you still must go.
          </p>
          <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed">
            This article explains how to use such a tracker to tame the syllabus.
          </p>
        </div>

        {/* Main Content Article */}
        <article className="prose prose-slate prose-lg max-w-none prose-headings:font-black prose-headings:tracking-tight prose-a:text-indigo-600 hover:prose-a:text-indigo-800 animate-mobile-enter" style={{ animationDelay: "200ms" }}>

          {/* Section 1 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Why the syllabus overwhelms without a tracker
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              The syllabus feels impossible not because any single topic is hard, but because there are so many, and it is easy to lose track of what you have and have not covered. Without a clear record, aspirants fall into predictable traps.
            </p>
            <ul className="space-y-3 mb-6 not-prose">
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">They over-study the topics they enjoy and avoid the rest.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">They forget which areas they have already covered.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">They discover gaps late, when there is little time to fix them.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">They carry a constant, vague anxiety about what they might be missing.</span>
              </li>
            </ul>
            <p className="mb-6 text-slate-600 leading-relaxed">
              That anxiety is corrosive. Not knowing where you stand against the syllabus makes preparation feel endless and uncertain, even when you are working hard.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 2 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              The power of seeing the whole map
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              A syllabus tracker replaces that uncertainty with sight. When you can see the entire syllabus laid out, with your coverage marked, the continent becomes a map with a route. The size does not shrink, but it becomes navigable, and navigability is what makes it manageable.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 3 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              How a syllabus tracker tames the breadth
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              A good syllabus tracker does several things that directly counter the traps above.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              It shows coverage at a glance
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The tracker displays the whole syllabus and marks what you have covered, so you always know your position. This single feature removes the guesswork that fuels anxiety.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              It exposes neglected areas
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Because the tracker shows the whole picture, the topics you have been avoiding become visible. You can no longer unknowingly skip an entire area, and you can deliberately turn toward your gaps. Tools built for{" "}
              <Link
                href="/services/ai-for-upsc-preparation"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                AI for UPSC preparation
              </Link>{" "}
              can make these gaps clear, so you study the whole syllabus rather than only your favourites.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              It breaks the syllabus into steps
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              A tracker turns an overwhelming whole into a series of manageable topics. Instead of facing the entire syllabus, you face the next topic, then the one after, which makes steady progress psychologically possible. Conquering a syllabus one topic at a time is far easier than staring at all of it at once.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 4 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              From coverage to mastery
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              Covering a topic is not the same as mastering it, and a good syllabus tracker distinguishes the two. Marking a topic as covered should mean you have understood and tested it, not merely read it once.
            </p>
            <p className="mb-4 text-slate-600 leading-relaxed">
              This is where tracking connects to practice.
            </p>
            <ul className="space-y-3 mb-6 not-prose">
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Study a topic, then mark it as covered.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Test yourself on it to confirm understanding.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Revise it on a schedule so it does not fade.</span>
              </li>
            </ul>
            <p className="mb-6 text-slate-600 leading-relaxed">
              A{" "}
              <Link
                href="/services/pdf-to-quiz-generator-upsc"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                PDF to quiz generator for UPSC
              </Link>{" "}
              lets you test a topic as you cover it, so your tracker reflects genuine mastery rather than superficial contact. For those preparing for Mains, an{" "}
              <Link
                href="/services/upsc-mains-answer-evaluation-ai"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                AI tool for UPSC Mains answer evaluation
              </Link>{" "}
              helps you confirm you can write on a topic, not just recognise it.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 5 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Tracking revision, not just first coverage
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The best syllabus trackers record not only what you have covered once but how recently you revised it. Because UPSC demands retention across a long preparation, a topic covered six months ago and never revisited is a hidden gap. Tracking revision keeps your coverage honest and your knowledge fresh.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 6 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Where PrepAssist fits
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              PrepAssist is built to turn the daunting UPSC syllabus into a navigable map. By holding your coverage and revision in one{" "}
              <Link
                href="/services/upsc-ai-app"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                UPSC AI app
              </Link>
              , it shows you exactly where you stand against the syllabus and what to tackle next, so the breadth that overwhelms so many aspirants becomes a route you can follow.
            </p>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The honest limits remain. A syllabus tracker cannot guarantee marks, a rank, or selection, and it does not replace the study it records. What it offers is orientation, replacing the anxiety of not knowing with the clarity of a map. When you want to compare plans, the{" "}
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

          {/* Section 7 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              The journey mapped
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              A vast syllabus is only overwhelming while it remains uncharted. A UPSC syllabus tracker app draws the map, marks your trail, and points to the ground still ahead, turning an intimidating continent into a journey of single, achievable steps. Cover each topic, confirm it with testing, revise it in time, and the syllabus that once felt impossible becomes, step by step, something you have conquered.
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
                  What is a UPSC syllabus tracker app?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  It is a tool that maps the entire syllabus and marks your coverage, so you always know where you stand.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Why does the syllabus feel overwhelming?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Its breadth makes it hard to track what you have covered, which creates anxiety and hidden gaps.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  How does a tracker help?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  It shows coverage at a glance, exposes neglected areas, and breaks the syllabus into manageable steps.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Does covered mean mastered?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Not by itself. A good tracker ties coverage to testing and revision, so it reflects real mastery.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Should a tracker record revision?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Yes, tracking revision keeps old topics from becoming hidden gaps as your preparation stretches on.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Will a tracker guarantee success?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  No tool can guarantee results, but a clear map helps you cover the whole syllabus efficiently.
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
              Map your entire UPSC syllabus and track every topic to mastery.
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
