import { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import Header from "@/components/Header";
import { servicesMetadata } from "@/lib/constants/servicesMetadata";

const SLUG = 'upsc-subject-visualization-tool';
const metadataInfo = servicesMetadata[SLUG];

export const metadata: Metadata = {
  title: metadataInfo?.metaTitle || 'UPSC Subject Visualization Tool | PrepAssist',
  description: metadataInfo?.metaDescription || '',
};

export default function UPSCSubjectVisualizationToolPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-500/20">
      <Header />

      <main className="pt-24 pb-16 px-6 max-w-4xl mx-auto relative z-10">

        {/* Hero Section */}
        <div className="mb-16 animate-mobile-enter" style={{ animationDelay: "100ms" }}>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 mb-6 leading-tight">
            UPSC Subject Visualization Tool: Seeing the Architecture Behind Every Subject
          </h1>
          <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed mb-4">
            Ask an architect to describe a building, and they will not list bricks. They will show you the structure, how the floors stack, how the rooms connect, how the whole thing holds together. A subject is no different. Beneath its details lies an architecture, and most aspirants study the bricks while missing the design. A UPSC subject visualization tool lets you see that architecture, turning a subject from a list of facts into a structure you can understand.
          </p>
          <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed">
            This article explores what such visualization reveals.
          </p>
        </div>

        {/* Main Content Article */}
        <article className="prose prose-slate prose-lg max-w-none prose-headings:font-black prose-headings:tracking-tight prose-a:text-indigo-600 hover:prose-a:text-indigo-800 animate-mobile-enter" style={{ animationDelay: "200ms" }}>

          {/* Section 1 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Why subjects have a hidden structure
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              Every UPSC subject has an underlying shape. Polity is organised around institutions and their relationships. History flows through eras linked by cause and effect. Economy is built on mechanisms that connect to one another. This structure is what makes a subject coherent, yet it is rarely visible when you study topic by topic in a linear way.
            </p>
            <p className="mb-4 text-slate-600 leading-relaxed">
              The cost of not seeing the structure is real.
            </p>
            <ul className="space-y-3 mb-6 not-prose">
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Topics feel disconnected, so they are harder to remember.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">You miss how one part of a subject supports another.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Answers lack the integrated view that higher marks reward.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Revision feels like relearning scattered pieces.</span>
              </li>
            </ul>
            <p className="mb-6 text-slate-600 leading-relaxed">
              When the architecture stays hidden, a subject feels heavier and more fragmented than it truly is.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 2 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              What visualization makes visible
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              A visualization tool draws the structure out. It shows the major components of a subject and how they relate, so you see the design rather than just the details. Tools built for{" "}
              <Link
                href="/services/ai-for-upsc-preparation"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                AI for UPSC preparation
              </Link>{" "}
              can help you organise a subject so its architecture becomes clear, which changes understanding from memorising parts to grasping a whole.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 3 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              What you see when you visualize a subject
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              A good subject visualization reveals several things that plain study hides.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              The main pillars
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Visualization shows the major divisions of a subject, its pillars. In economics, these might be growth, money and banking, public finance, and the external sector. Seeing the pillars gives you a mental framework onto which every detail can attach.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              The connections between parts
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              More valuable still, visualization shows how the pillars connect. You see that fiscal policy relates to growth, that banking relates to inflation, and these links turn separate pillars into one connected structure. Understanding the connections is what makes a subject feel logical.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              The place of each topic
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Visualization also shows where any given topic sits within the whole. Instead of a topic floating alone, you see it as part of a pillar, connected to neighbours. This placement makes the topic easier to remember and easier to use in answers.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 4 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Turning the visual into real learning
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              Seeing a subject&apos;s structure is powerful, but it must lead to active study to pay off.
            </p>
            <p className="mb-4 text-slate-600 leading-relaxed">
              Once you can see the architecture, you can study with it in mind.
            </p>
            <ul className="space-y-3 mb-6 not-prose">
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Learn each topic in its place within the structure.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Revise by scanning the structure to bring the whole subject back.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Write answers that reflect the connections you can now see.</span>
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
              can test the connections a visualization reveals, turning structural understanding into active recall. The visual shows the design, and the quiz confirms you have internalised it.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 5 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Visualization as a revision anchor
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              A subject visualization also serves as a revision anchor near the exam. A single structured view can trigger recall of an entire subject far faster than rereading pages of notes. For rapid final revision, this architectural overview is invaluable, letting you check your grasp of a whole subject at a glance.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 6 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Where PrepAssist fits
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              PrepAssist supports a structured way of understanding subjects. By helping you organise and connect your material inside one{" "}
              <Link
                href="/services/upsc-ai-app"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                UPSC AI app
              </Link>
              , it makes it easier to see how a subject fits together, which is the architectural understanding a visualization tool is built to provide.
            </p>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The honest limits apply. A subject visualization tool cannot guarantee marks, a rank, or selection, and it does not replace reading standard sources or your own thinking. What it offers is a view of the structure behind a subject, which aids both understanding and recall. When you want to compare plans, the{" "}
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
              Seeing the whole
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Study the bricks and a subject stays a pile. See the architecture and it becomes a building you can navigate. A UPSC subject visualization tool reveals that architecture, showing the pillars of a subject, the connections between them, and the place of every topic. Learn with the structure in view, test the connections, and the subject that once felt like scattered facts becomes a design you understand and remember.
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
                  What is a UPSC subject visualization tool?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  It is a tool that shows the structure of a subject, revealing its main parts and how they connect.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Why does a subject&apos;s structure matter?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Seeing the structure turns scattered topics into a connected whole that is easier to understand and recall.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  What does visualization reveal?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  The main pillars of a subject, the connections between them, and where each topic fits.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  How does it help revision?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  A single structured view can bring a whole subject back quickly, which speeds final revision.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Can the connections be tested?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Yes, the links a visualization reveals can be turned into quizzes for active recall.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Will it guarantee better marks?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  No tool can guarantee results, but it aids understanding and recall of a subject&apos;s structure.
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
              See the architecture behind every UPSC subject.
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
