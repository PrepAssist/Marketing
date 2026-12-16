import { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import Header from "@/components/Header";
import { servicesMetadata } from "@/lib/constants/servicesMetadata";

const SLUG = 'upsc-performance-analytics';
const metadataInfo = servicesMetadata[SLUG];

export const metadata: Metadata = {
  title: metadataInfo?.metaTitle || 'UPSC Performance Analytics with AI Insights | PrepAssist',
  description: metadataInfo?.metaDescription || '',
};

export default function UPSCPerformanceAnalyticsPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-500/20">
      <Header />

      <main className="pt-24 pb-16 px-6 max-w-4xl mx-auto relative z-10">

        {/* Hero Section */}
        <div className="mb-16 animate-mobile-enter" style={{ animationDelay: "100ms" }}>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 mb-6 leading-tight">
            UPSC Performance Analytics: Turning Your Scores Into Insights You Can Act On
          </h1>
          <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed mb-4">
            A test score tells you one thing. You got a certain number right. But hidden inside your scores, across many tests and topics, lies a wealth of information most aspirants never extract. UPSC performance analytics is the practice of mining that information, converting raw scores into insights that tell you not just how you did but why, and what to do about it.
          </p>
          <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed">
            Let us explore what analytics can reveal.
          </p>
        </div>

        {/* Main Content Article */}
        <article className="prose prose-slate prose-lg max-w-none prose-headings:font-black prose-headings:tracking-tight prose-a:text-indigo-600 hover:prose-a:text-indigo-800 animate-mobile-enter" style={{ animationDelay: "200ms" }}>

          {/* Section 1 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Beyond the score: what analytics uncovers
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              A single score is a blunt instrument. It summarises a performance into one number and discards the detail. Analytics does the opposite. It looks across your performances and finds the patterns, the trends, and the weak spots that a score alone conceals.
            </p>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The shift is from asking how did I do to asking what does my performance tell me. That second question is far more useful, because it points toward action.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 2 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              The limitation of looking at scores alone
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Scores in isolation mislead. A good score can hide a weak topic that happened not to appear, and a poor score can discourage you without telling you why. Analytics rescues you from both errors by looking deeper than the headline number. Tools built for{" "}
              <Link
                href="/services/ai-for-upsc-preparation"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                AI for UPSC preparation
              </Link>{" "}
              can surface these deeper patterns, so you learn from every test rather than just scoring it.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 3 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              The insights performance analytics provides
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Good analytics yields several kinds of insight, each guiding a different decision.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              Topic-level weakness
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The most actionable insight is which specific topics you keep getting wrong. A score says you scored seventy percent. Analytics says you are losing marks consistently in a handful of topics. That precision tells you exactly what to study. A{" "}
              <Link
                href="/services/pdf-to-quiz-generator-upsc"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                PDF to quiz generator for UPSC
              </Link>{" "}
              lets you generate targeted practice on those weak topics, turning insight into improvement.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              Trends over time
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              A second insight is direction. Are you improving, stagnating, or slipping? A single score cannot tell you, but analytics tracking your performance over time reveals the trend. A rising trend confirms your approach is working. A flat one signals a need to change.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              Accuracy versus attempt patterns
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              A third insight concerns how you handle the test itself. Analytics can show whether you lose marks by not attempting enough, by attempting too much and guessing wrong, or by genuine gaps in knowledge. Each pattern calls for a different fix, and only analytics distinguishes them.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              Consistency of performance
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              A fourth insight is reliability. Analytics reveals whether your performance is steady or erratic across tests, which tells you how dependable your preparation is. Erratic results point to shallow understanding that holds in some tests and fails in others.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 4 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              From insight to action
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              Analytics that does not change your behaviour is wasted. The point of every insight is a decision.
            </p>
            <ul className="space-y-3 mb-6 not-prose">
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">A weak topic means study and practise that topic.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">A flat trend means change your method, not just your effort.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">A poor attempt pattern means adjust your test strategy.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Erratic performance means deepen your understanding.</span>
              </li>
            </ul>
            <p className="mb-6 text-slate-600 leading-relaxed">
              This translation from insight to action is where analytics proves its worth. For Mains preparation, the same analytical lens applies to writing, where an{" "}
              <Link
                href="/services/upsc-mains-answer-evaluation-ai"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                AI tool for UPSC Mains answer evaluation
              </Link>{" "}
              can reveal recurring weaknesses in your answers to work on.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 5 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Avoiding analysis for its own sake
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              A word of caution. Analytics can become a distraction if you study your data instead of your subjects. The goal is not to admire charts but to extract a few clear actions and then return to studying. Keep analytics in its place, as a guide to action, not a substitute for work.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 6 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Where PrepAssist fits
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              PrepAssist is built to turn your performance data into usable insight. By gathering your results and surfacing patterns inside one{" "}
              <Link
                href="/services/upsc-ai-app"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                UPSC AI app
              </Link>
              , it helps you see beyond the score to the weaknesses and trends that actually guide improvement, so every test teaches you something.
            </p>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The honest limits remain. Performance analytics cannot guarantee marks, a rank, or selection, and it does not replace the study it measures. What it offers is understanding, converting raw scores into insights you can act on so your effort is better directed. When you want to compare plans, the{" "}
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
              The deeper reading
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Your scores are not just results. They are data waiting to be read. UPSC performance analytics teaches you to read that data, pulling out the weaknesses, trends, and patterns that a bare number hides. Extract the insights, turn them into action, and every test you take becomes a lesson in exactly how to improve, rather than just a mark to feel good or bad about.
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
                  What is UPSC performance analytics?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  It is the practice of analysing your test results to find patterns, trends, and weaknesses beyond the raw score.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Why are scores alone not enough?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  A single score hides the detail, concealing weak topics and failing to show whether you are improving.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  What insights does analytics give?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Topic-level weaknesses, trends over time, attempt patterns, and the consistency of your performance.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  How does analytics help me act?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Each insight points to a specific decision, such as practising a weak topic or changing your method.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Can analytics be a distraction?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Yes, if you study data instead of subjects. Use it to extract a few actions, then get back to studying.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Will analytics guarantee results?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  No tool can guarantee results, but acting on insight directs your effort far more effectively.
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
              Turn your UPSC test scores into actionable insights.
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
