import { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import Header from "@/components/Header";
import { servicesMetadata } from "@/lib/constants/servicesMetadata";

const SLUG = 'upsc-smart-study-tracker';
const metadataInfo = servicesMetadata[SLUG];

export const metadata: Metadata = {
  title: metadataInfo?.metaTitle || 'UPSC Smart Study Tracker Powered by AI | PrepAssist',
  description: metadataInfo?.metaDescription || '',
};

export default function UPSCSmartStudyTrackerPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-500/20">
      <Header />

      <main className="pt-24 pb-16 px-6 max-w-4xl mx-auto relative z-10">

        {/* Hero Section */}
        <div className="mb-16 animate-mobile-enter" style={{ animationDelay: "100ms" }}>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 mb-6 leading-tight">
            UPSC Smart Study Tracker: When Your Tracker Starts Thinking With You
          </h1>
          <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed">
            A basic tracker records. You tell it what you did, and it stores the entry. Useful, but passive. A UPSC smart study tracker does something more. It does not just record your preparation; it thinks about it, drawing conclusions and offering guidance. The difference between recording and thinking is what separates an ordinary tracker from a smart one, and it is the subject of this article.
          </p>
        </div>

        {/* Main Content Article */}
        <article className="prose prose-slate prose-lg max-w-none prose-headings:font-black prose-headings:tracking-tight prose-a:text-indigo-600 hover:prose-a:text-indigo-800 animate-mobile-enter" style={{ animationDelay: "200ms" }}>

          {/* Section 1 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              The limits of a tracker that only records
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              A tracker that merely logs your activity is little more than a diary. It tells you what you did, but it leaves all the thinking to you. You must interpret the entries, spot the patterns, and decide what they mean, which most aspirants never do well under the pressure of preparation.
            </p>
            <p className="mb-4 text-slate-600 leading-relaxed">
              The weaknesses show up quickly.
            </p>
            <ul className="space-y-3 mb-6 not-prose">
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">It shows data but offers no conclusions.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">It leaves you to notice your own weaknesses.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">It records the past but says nothing about the future.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">It demands effort to interpret, which often goes undone.</span>
              </li>
            </ul>
            <p className="mb-6 text-slate-600 leading-relaxed">
              A recording tracker is better than nothing, but it places the whole burden of analysis on you. A smart tracker lifts that burden.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 2 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              What thinking adds
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              A smart tracker interprets as well as records. It looks at your data and draws out what matters, so the insight comes to you rather than waiting to be dug out. Tools built for{" "}
              <Link
                href="/services/ai-for-upsc-preparation"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                AI for UPSC preparation
              </Link>{" "}
              can turn your activity into conclusions, which is what makes a tracker genuinely smart.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 3 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              What makes a study tracker smart
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Several qualities mark the leap from recording to thinking.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              It finds patterns for you
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              A smart tracker spots the patterns in your preparation, such as a subject consistently lagging or a topic repeatedly failing in tests. You do not have to hunt for these, because the tracker surfaces them. This is thinking done on your behalf.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              It guides your next step
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Beyond patterns, a smart tracker suggests what to do. Seeing a weak topic, it points you toward practising it. This guidance turns raw observation into useful direction. A{" "}
              <Link
                href="/services/pdf-to-quiz-generator-upsc"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                PDF to quiz generator for UPSC
              </Link>{" "}
              can act on that guidance, generating practice on the weak areas the tracker identifies.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              It anticipates forgetting
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              A smart tracker thinks about the future, not just the past. It anticipates when you are likely to forget a topic and prompts revision before that happens, protecting your retention actively rather than passively recording its decline.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              It adapts to you
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Finally, a smart tracker adapts. As your preparation changes, its guidance changes, staying relevant to where you are now rather than offering fixed, generic advice. This responsiveness is the hallmark of a tool that is truly thinking with you.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 4 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Letting the tracker work with you
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              A smart tracker is a partner, and using it well means engaging with its thinking.
            </p>
            <ul className="space-y-3 mb-6 not-prose">
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Review the patterns it surfaces rather than ignoring them.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Act on the next steps it suggests.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Follow its revision prompts to protect your memory.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Trust its adapting guidance as your preparation evolves.</span>
              </li>
            </ul>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Used this way, the tracker becomes a study partner that watches your preparation and thinks alongside you, which is far more valuable than a passive log. It frees your own attention for the actual studying, while it handles the analysis.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 5 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Keeping judgment in your hands
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              A smart tracker guides, but you decide. Its suggestions are inputs to your judgment, not commands, and you remain in charge of your preparation. The best use treats the tracker as an intelligent adviser whose counsel you weigh, not a boss you obey blindly.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 6 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Where PrepAssist fits
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              PrepAssist is built to be a tracker that thinks with you. By analysing your preparation inside one{" "}
              <Link
                href="/services/upsc-ai-app"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                UPSC AI app
              </Link>
              , it surfaces patterns, suggests next steps, and prompts timely revision, so you receive guidance rather than just a record of what you have done.
            </p>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The honest limits apply. A smart study tracker cannot guarantee marks, a rank, or selection, and it does not replace the study it tracks. What it offers is thinking done alongside yours, turning raw data into guidance so your decisions are better informed. When you want to compare plans, the{" "}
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
              A partner, not a diary
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The gap between a tracker that records and one that thinks is the gap between a diary and an adviser. A UPSC smart study tracker crosses that gap, watching your preparation, drawing conclusions, and guiding your next move. Engage with its thinking, act on its guidance, and keep the final judgment yours, and your tracker stops being a passive log and becomes a partner in your preparation.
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
                  What is a UPSC smart study tracker?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  It is a tracker that not only records your preparation but analyses it and offers guidance.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  How is it different from a basic tracker?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  A basic tracker just records, while a smart one finds patterns and suggests what to do next.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  What makes a tracker smart?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Finding patterns for you, guiding your next step, anticipating forgetting, and adapting to your progress.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Does it make decisions for me?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  No, it offers guidance as input to your judgment, leaving the decisions in your hands.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Can it help me revise in time?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Yes, it anticipates forgetting and prompts revision before topics fade.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Will it guarantee success?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  No tool can guarantee results, but thinking done alongside yours improves your decisions.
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
              Get AI guidance on what to study and revise next.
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
