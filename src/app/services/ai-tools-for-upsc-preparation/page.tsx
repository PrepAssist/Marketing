import { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import Header from "@/components/Header";
import { servicesMetadata } from "@/lib/constants/servicesMetadata";

const SLUG = 'ai-tools-for-upsc-preparation';
const metadataInfo = servicesMetadata[SLUG];

export const metadata: Metadata = {
  title: metadataInfo?.metaTitle || 'AI Tools for UPSC Preparation in One App | PrepAssist',
  description: metadataInfo?.metaDescription || '',
};

export default function AIToolsForUPSCPreparationPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-500/20">
      <Header />

      <main className="pt-24 pb-16 px-6 max-w-4xl mx-auto relative z-10">

        {/* Hero Section */}
        <div className="mb-16 animate-mobile-enter" style={{ animationDelay: "100ms" }}>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 mb-6 leading-tight">
            AI Tools for UPSC Preparation: A Guide to the Different Types and What Each Does
          </h1>
          <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed">
            The phrase covers far more than a single product. When people talk about AI tools for UPSC preparation, they are really describing a whole landscape of different tools, each built for a different job. Understanding this landscape helps you see what is available and choose what you need. This article maps the main types of AI tools and explains what each one does.
          </p>
        </div>

        {/* Main Content Article */}
        <article className="prose prose-slate prose-lg max-w-none prose-headings:font-black prose-headings:tracking-tight prose-a:text-indigo-600 hover:prose-a:text-indigo-800 animate-mobile-enter" style={{ animationDelay: "200ms" }}>

          {/* Section 1 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Why it helps to think in types
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              Aspirants often treat AI as one thing, which leads to confusion about what it can do. In reality, AI tools come in distinct types, each addressing a different part of preparation. Seeing them as separate categories clarifies the landscape and helps you match a tool to a task. Many platforms combine several of these types, but knowing them individually is the first step to choosing wisely.
            </p>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Tools built for{" "}
              <Link
                href="/services/ai-for-upsc-preparation"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                AI for UPSC preparation
              </Link>{" "}
              often bring these types together, yet each type does a specific job worth understanding on its own.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 2 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Type 1: Explanation and tutoring tools
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              The first type helps you understand. These tools explain difficult concepts in plain language, answer your doubts, and adapt until an idea makes sense. They act like a patient tutor available anytime.
            </p>
            <p className="mb-4 text-slate-600 leading-relaxed">
              What they do:
            </p>
            <ul className="space-y-3 mb-6 not-prose">
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Clarify concepts you find confusing.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Answer follow-up questions until understanding forms.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Adapt explanations to your level.</span>
              </li>
            </ul>
            <p className="mb-6 text-slate-600 leading-relaxed">
              This type is most valuable when your bottleneck is understanding, especially for self-study aspirants without a teacher to ask.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 3 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Type 2: Practice and testing tools
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              The second type helps you remember through active recall. These tools turn your material into practice questions, so you test yourself rather than passively reread.
            </p>
            <p className="mb-4 text-slate-600 leading-relaxed">
              What they do:
            </p>
            <ul className="space-y-3 mb-6 not-prose">
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Generate questions from your notes and documents.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Let you test yourself on what you have studied.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Support spaced repetition for lasting memory.</span>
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
              is a prime example, converting your material into quizzes in moments. This type matters most when your challenge is retention.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 4 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Type 3: Answer evaluation tools
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              The third type helps you improve your writing. These tools review your Mains answers and give feedback on structure, coverage, and relevance.
            </p>
            <p className="mb-4 text-slate-600 leading-relaxed">
              What they do:
            </p>
            <ul className="space-y-3 mb-6 not-prose">
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Evaluate your written answers quickly.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Point out specific weaknesses to fix.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Let you practise writing far more than manual review allows.</span>
              </li>
            </ul>
            <p className="mb-6 text-slate-600 leading-relaxed">
              An{" "}
              <Link
                href="/services/upsc-mains-answer-evaluation-ai"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                AI tool for UPSC Mains answer evaluation
              </Link>{" "}
              is this type, addressing the hardest part of preparation. It matters most when you are at the Mains stage.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 5 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Type 4: Organisation and tracking tools
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              The fourth type helps you manage your preparation. These tools keep your material organised and your progress visible.
            </p>
            <p className="mb-4 text-slate-600 leading-relaxed">
              What they do:
            </p>
            <ul className="space-y-3 mb-6 not-prose">
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Store and organise your notes and material.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Track your coverage, performance, and consistency.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Guide what to study next based on your data.</span>
              </li>
            </ul>
            <p className="mb-6 text-slate-600 leading-relaxed">
              This type matters most when your challenge is managing a vast preparation without losing track.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 6 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Type 5: Current affairs tools
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              The fifth type helps you handle the endless flow of news. These tools filter, summarise, and organise current affairs.
            </p>
            <p className="mb-4 text-slate-600 leading-relaxed">
              What they do:
            </p>
            <ul className="space-y-3 mb-6 not-prose">
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Surface the developments relevant to UPSC.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Condense long articles into exam-focused points.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Connect current events to static topics.</span>
              </li>
            </ul>
            <p className="mb-6 text-slate-600 leading-relaxed">
              This type matters because current affairs never stop, and managing it by hand is exhausting.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 7 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              How the types work together
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Although each type does a distinct job, they are most powerful together. Understanding feeds practice, practice informs tracking, and current affairs connects to everything. An integrated platform combines these types so they reinforce one another, which is why keeping everything in one{" "}
              <Link
                href="/services/upsc-ai-app"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                UPSC AI app
              </Link>{" "}
              is often more effective than assembling separate single-purpose tools.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 8 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Choosing which types you need
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Start by identifying which part of your preparation is weakest, then prioritise the type that addresses it. You may need several types, but knowing them individually lets you choose deliberately rather than randomly. Comparing what a platform offers across these types against its cost helps you decide, and the{" "}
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

          {/* Section 9 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Mapping the landscape
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The world of AI tools for UPSC preparation is not one product but a landscape of types, each doing a distinct job: explaining, testing, evaluating, organising, and handling current affairs. Understanding these types turns confusion into clarity, letting you see what is available and choose what your preparation actually needs. Map the landscape, identify your weak areas, and pick the types that serve them, ideally within one connected platform, and you will use AI with purpose rather than guesswork.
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
                  What are the main types of AI tools for UPSC?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Explanation, practice, answer evaluation, organisation and tracking, and current affairs tools.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Why think in types?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Because seeing AI as distinct categories clarifies what each tool does and helps you choose.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Which type helps with understanding?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Explanation and tutoring tools, which clarify concepts and answer your doubts.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Which type helps with retention?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Practice and testing tools, which turn your material into active recall.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Do the types work together?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Yes, they reinforce one another, which is why integrated platforms are often most effective.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  How do I choose which types I need?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Identify your weakest area and prioritise the type that addresses it.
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
              Get every AI tool for UPSC preparation in one connected app.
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
