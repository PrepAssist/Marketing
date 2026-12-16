import { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import Header from "@/components/Header";
import { servicesMetadata } from "@/lib/constants/servicesMetadata";

const SLUG = 'upsc-news-analysis-with-syllabus-mapping';
const metadataInfo = servicesMetadata[SLUG];

export const metadata: Metadata = {
  title: metadataInfo?.metaTitle || 'UPSC News Analysis with Syllabus Mapping | PrepAssist',
  description: metadataInfo?.metaDescription || '',
};

export default function UPSCNewsAnalysisWithSyllabusMappingPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-500/20">
      <Header />

      <main className="pt-24 pb-16 px-6 max-w-4xl mx-auto relative z-10">

        {/* Hero Section */}
        <div className="mb-16 animate-mobile-enter" style={{ animationDelay: "100ms" }}>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 mb-6 leading-tight">
            UPSC News Analysis With Syllabus Mapping: Connecting Every Headline to the Exam
          </h1>
          <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed">
            A news item floating free of the syllabus is just information. The same item connected to a specific topic becomes preparation. This connection is the whole purpose of UPSC news analysis with syllabus mapping, a method that ties every relevant headline to the part of the exam it serves. This article explains how mapping works and why it transforms current affairs.
          </p>
        </div>

        {/* Main Content Article */}
        <article className="prose prose-slate prose-lg max-w-none prose-headings:font-black prose-headings:tracking-tight prose-a:text-indigo-600 hover:prose-a:text-indigo-800 animate-mobile-enter" style={{ animationDelay: "200ms" }}>

          {/* Section 1 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Why unmapped current affairs falls flat
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              Many aspirants treat current affairs as a separate stream, reading the news without linking it to the syllabus they study. This separation weakens both. The news feels like an endless list of disconnected facts, and the static syllabus misses the reinforcement that current events could provide.
            </p>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Syllabus mapping fixes this by connecting each news item to the topic it relates to. A development on monetary policy maps to the economy portion, an environmental ruling to the environment section, and so on. This mapping turns current affairs from a disconnected burden into a reinforcement of your wider preparation. Tools built for{" "}
              <Link
                href="/services/ai-for-upsc-preparation"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                AI for UPSC preparation
              </Link>{" "}
              can perform this mapping, making the connections clear.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 2 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              How syllabus mapping works
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Mapping is a deliberate process of connection.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              It identifies the relevant topic
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              For each news item, mapping identifies which part of the syllabus it relates to. This immediately gives the news a place in your preparation rather than leaving it floating.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              It links current to static
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Mapping connects the current development to the static concept behind it. A news item on a scheme links to the governance concepts it illustrates, so the current event reinforces the static knowledge and vice versa.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              It builds a connected picture
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Over time, mapping builds a web where current affairs and static topics are woven together. This connected picture is far stronger than two separate streams, because it reflects how the exam actually tests, often blending current and static knowledge.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 3 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Why mapping matters for the exam
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              Syllabus mapping pays off across the exam.
            </p>
            <ul className="space-y-3 mb-6 not-prose">
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">It strengthens Mains answers, which reward blending current and static knowledge.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">It makes current affairs easier to remember, because connected facts stick better.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">It reinforces static topics through their link to current events.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">It prepares you for questions that span both current and static material.</span>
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
              can help you use mapped current affairs effectively in your answers, where the blend of current and static is especially valued.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 4 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Retaining mapped knowledge
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Mapped current affairs should still be tested to be retained. A{" "}
              <Link
                href="/services/pdf-to-quiz-generator-upsc"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                PDF to quiz generator for UPSC
              </Link>{" "}
              can turn your mapped notes into quizzes, reinforcing both the current event and its static connection. Keeping everything in one{" "}
              <Link
                href="/services/upsc-ai-app"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                UPSC AI app
              </Link>{" "}
              maintains the connected picture mapping builds.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 5 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Making mapping a habit
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Syllabus mapping works best as a daily habit. As you read each relevant news item, ask which part of the syllabus it connects to, and note that link. Done consistently, this habit weaves your current affairs and static preparation together over months, producing the integrated understanding the exam rewards. The effort of mapping is small each day, but the compounding benefit is large. The{" "}
              <Link
                href="/pricing"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                pricing
              </Link>{" "}
              page lays out tools to support the habit.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 6 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Every headline in its place
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Current affairs reaches its full value only when connected to the syllabus, and UPSC news analysis with syllabus mapping is the method that makes those connections. By tying every relevant headline to the topic it serves, mapping turns a disconnected stream of news into a reinforcement of your static knowledge, building the integrated understanding the exam rewards. Map each day as you read, test what you connect, and carry the blend into your answers, and current affairs stops floating free and takes its proper place in your preparation.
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
                  What is UPSC news analysis with syllabus mapping?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  It is connecting each relevant news item to the part of the syllabus it relates to.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Why map news to the syllabus?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Because it turns disconnected current affairs into reinforcement of your wider preparation.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  How does mapping work?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  It identifies the relevant topic, links current to static knowledge, and builds a connected picture.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Why does mapping help the exam?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Mains and many questions reward blending current and static knowledge, which mapping builds.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Should mapping be a daily habit?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Yes, mapping each day weaves current and static preparation together over time.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Will mapping guarantee better marks?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  No tool can guarantee results, but integrated knowledge strengthens your answers.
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
              Map every UPSC news story directly to your GS syllabus.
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
