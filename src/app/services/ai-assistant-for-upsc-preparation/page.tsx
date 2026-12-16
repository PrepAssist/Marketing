import { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import { servicesMetadata } from "@/lib/constants/servicesMetadata";

const SLUG = 'ai-assistant-for-upsc-preparation';
const metadataInfo = servicesMetadata[SLUG];

export const metadata: Metadata = {
  title: metadataInfo?.metaTitle || 'AI Assistant for UPSC Preparation | PrepAssist',
  description: metadataInfo?.metaDescription || '',
};

export default function AIAssistantForUPSCPreparationPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-500/20">
      <Header />

      <main className="pt-24 pb-16 px-6 max-w-4xl mx-auto relative z-10">

        {/* Hero Section */}
        <div className="mb-16 animate-mobile-enter" style={{ animationDelay: "100ms" }}>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 mb-6 leading-tight">
            AI Assistant for UPSC Preparation: The Everyday Frustrations It Quietly Removes
          </h1>
          <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed">
            Preparation is full of small frustrations that rarely get named but steadily wear aspirants down. The doubt you cannot resolve, the note you cannot find, the uncertainty about what to study next. An AI assistant for UPSC preparation earns its value not through grand promises but by quietly removing these everyday frustrations. This article looks at the specific irritations an assistant dissolves, one by one.
          </p>
        </div>

        {/* Main Content Article */}
        <article className="prose prose-slate prose-lg max-w-none prose-headings:font-black prose-headings:tracking-tight prose-a:text-indigo-600 hover:prose-a:text-indigo-800 animate-mobile-enter" style={{ animationDelay: "200ms" }}>

          {/* Section 1 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              The friction that adds up
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              Big obstacles get attention, but it is the small, constant frictions that quietly drain preparation. Each one seems minor, yet together they consume time, break focus, and sap motivation. An AI assistant addresses these frictions directly, and in doing so it makes preparation smoother in ways that are easy to underestimate.
            </p>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Let us name the frustrations an assistant removes, because recognising them shows exactly where its value lies. Tools built for{" "}
              <Link
                href="/services/ai-for-upsc-preparation"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                AI for UPSC preparation
              </Link>{" "}
              are designed to dissolve precisely these irritations.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 2 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Frustration 1: The doubt with no one to ask
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              You hit a confusing concept late at night, and there is no one to ask. The doubt lingers, grows, and disrupts your study. This frustration is especially sharp for self-study aspirants without a teacher on hand.
            </p>
            <p className="mb-6 text-slate-600 leading-relaxed">
              An assistant removes it by being available anytime. You ask, it explains, and you ask again until it is clear. The doubt that would have festered is resolved in minutes, and your study continues unbroken.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 3 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Frustration 2: The note you cannot find
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              You know you made a note on this topic, but you cannot find it among your scattered material. Time drains away in the search, and often you give up. This frustration recurs constantly over a long preparation.
            </p>
            <p className="mb-6 text-slate-600 leading-relaxed">
              An assistant removes it by keeping your material organised and findable. Instead of hunting, you ask for what you need and get it. A single{" "}
              <Link
                href="/services/upsc-ai-app"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                UPSC AI app
              </Link>{" "}
              that holds your material together ends the endless searching.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 4 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Frustration 3: Not knowing what to study next
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              You sit down to study and waste the first twenty minutes deciding what to do. This decision fatigue, faced daily, drains energy before real study begins. Many aspirants study by mood rather than need because they lack guidance.
            </p>
            <p className="mb-6 text-slate-600 leading-relaxed">
              An assistant removes this by guiding your next step. Knowing your weak areas and progress, it suggests what to focus on, so you begin studying immediately rather than deliberating. The frustration of aimless starts disappears.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 5 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Frustration 4: Reading that does not stick
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              You read a chapter, understand it, and forget it within weeks, which is deeply frustrating after the effort invested. Passive reading simply does not retain well, yet making practice by hand is tedious.
            </p>
            <p className="mb-6 text-slate-600 leading-relaxed">
              An assistant removes this by turning reading into testing. A{" "}
              <Link
                href="/services/pdf-to-quiz-generator-upsc"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                PDF to quiz generator for UPSC
              </Link>{" "}
              converts your material into quizzes instantly, so active recall fixes what reading alone would lose. The frustration of forgetting fades.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 6 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Frustration 5: Slow feedback on answers
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              You write a Mains answer and wait days for feedback, if you get it at all, which stalls your improvement. This frustration keeps many aspirants writing too little.
            </p>
            <p className="mb-6 text-slate-600 leading-relaxed">
              An assistant removes it with fast feedback. An{" "}
              <Link
                href="/services/upsc-mains-answer-evaluation-ai"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                AI tool for UPSC Mains answer evaluation
              </Link>{" "}
              reviews your answer in minutes, so you learn and rewrite while the lesson is fresh. The frustration of slow, scarce feedback ends.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 7 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              The cumulative relief
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Each of these frustrations is small, but removing all of them transforms the daily experience of preparation. Study becomes smoother, focus holds, and energy that was lost to friction goes into learning. This cumulative relief is the real value of an assistant, less a dramatic breakthrough than a steady easing of the daily grind.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 8 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Why smoothness matters
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Smooth preparation is sustainable preparation. The frictions that an assistant removes are often what make aspirants lose motivation or fall out of routine. By easing them, an assistant helps you keep going, which over a long preparation matters enormously. Comparing what an assistant offers against its cost helps you decide, and the{" "}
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
              The quiet difference
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              An AI assistant for UPSC preparation rarely announces its value in dramatic terms. It works quietly, dissolving the small frustrations, the lingering doubts, the lost notes, the aimless starts, the forgotten reading, the slow feedback that wear aspirants down day after day. The relief is cumulative, turning a grinding preparation into a smoother, more sustainable one. Let an assistant remove the daily friction, and you free your energy for the learning that actually matters, which is the quiet difference that carries you forward.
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
                  What frustrations does an AI assistant remove?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Unresolved doubts, lost notes, aimless starts, forgetting what you read, and slow answer feedback.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  How does it handle doubts?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  It is available anytime to explain concepts and answer follow-ups until they are clear.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  How does it stop me losing notes?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  It keeps your material organised and findable, so you ask for what you need instead of searching.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Can it tell me what to study next?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Yes, knowing your weak areas and progress, it guides your next step.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  How does it help retention?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  It turns your reading into quizzes, so active recall fixes what reading alone would lose.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Will an assistant guarantee results?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  No tool can guarantee results, but removing friction makes preparation smoother and more sustainable.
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
              Remove everyday UPSC study friction with your AI assistant.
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
