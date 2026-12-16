import { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import Header from "@/components/Header";
import { servicesMetadata } from "@/lib/constants/servicesMetadata";

const SLUG = 'combine-upsc-pdfs-into-notes';
const metadataInfo = servicesMetadata[SLUG];

export const metadata: Metadata = {
  title: metadataInfo?.metaTitle || 'Combine UPSC PDFs into Notes with AI | PrepAssist',
  description: metadataInfo?.metaDescription || '',
};

export default function CombineUPSCPDFsIntoNotesPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-500/20">
      <Header />

      <main className="pt-24 pb-16 px-6 max-w-4xl mx-auto relative z-10">

        {/* Hero Section */}
        <div className="mb-16 animate-mobile-enter" style={{ animationDelay: "100ms" }}>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 mb-6 leading-tight">
            Combine UPSC PDFs Into Notes: From a Pile of Files to One Clear Resource
          </h1>
          <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed mb-4">
            Picture your UPSC PDFs laid out in front of you. A polity compilation here, three overlapping economy notes there, a geography file from one channel and a similar one from another. Each is useful alone, but together they are a jumble. The skill of learning to combine UPSC PDFs into notes is what turns that jumble into a single, clear resource you can actually study from.
          </p>
          <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed">
            This article walks through why combining matters and how to do it well.
          </p>
        </div>

        {/* Main Content Article */}
        <article className="prose prose-slate prose-lg max-w-none prose-headings:font-black prose-headings:tracking-tight prose-a:text-indigo-600 hover:prose-a:text-indigo-800 animate-mobile-enter" style={{ animationDelay: "200ms" }}>

          {/* Section 1 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              The problem with keeping PDFs separate
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              Separate PDFs create three quiet problems that most aspirants never name.
            </p>
            <p className="mb-4 text-slate-600 leading-relaxed">
              First, there is duplication. Five channels send five versions of the same topic, and you end up rereading the same points in slightly different wording, wasting time.
            </p>
            <p className="mb-4 text-slate-600 leading-relaxed">
              Second, there is fragmentation. A single topic is split across several files, so your understanding of it is split too, and you never see it whole.
            </p>
            <p className="mb-4 text-slate-600 leading-relaxed">
              Third, there is friction. Studying a topic means opening several PDFs, hunting through each, and mentally stitching them together every time.
            </p>
            <p className="mb-6 text-slate-600 leading-relaxed">
              None of this is studying. It is the overhead of disorganisation.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 2 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Why one resource beats many files
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              A single combined note on a topic solves all three problems at once. Duplication is removed because you keep the best points once. Fragmentation is healed because the whole topic sits in one place. Friction disappears because you open one note, not five files. The goal is one clear resource per topic, not a drawer full of overlapping PDFs.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 3 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              How to combine PDFs into useful notes
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              Combining is not just merging files into a longer PDF. A long merged file is still a pile, only now it is one big pile. Real combining means distilling several sources into clean, non-repetitive notes.
            </p>
            <p className="mb-4 text-slate-600 leading-relaxed">
              Here is the approach.
            </p>
            <ul className="space-y-3 mb-6 not-prose">
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Gather all your PDFs on a single topic.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Identify the genuinely useful points across them.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Remove duplication, keeping the clearest version of each point.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Arrange the points into one coherent note.</span>
              </li>
            </ul>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The result is a note that captures everything worth knowing on the topic, with none of the clutter.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 4 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Understanding comes before combining
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              A good combined note reflects understanding, not just assembly. Before merging points, make sure you grasp them, because notes built from understanding serve you far better than notes copied mechanically. Tools built for{" "}
              <Link
                href="/services/ai-for-upsc-preparation"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                AI for UPSC preparation
              </Link>{" "}
              can help you understand difficult sections of a PDF before you fold them into your notes, so the combined result is clear rather than confusing.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 5 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Making combined notes do more
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              A well-combined note is a strong base for active study, because everything on the topic is finally in one place.
            </p>
            <ul className="space-y-3 mb-6 not-prose">
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Revision becomes faster, since you review one note instead of many files.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Testing becomes easier, since the note is clean and structured.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Recall improves, because the topic is seen whole rather than in fragments.</span>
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
              can turn a combined note into practice questions, so the resource you built from many PDFs becomes active revision. Combining is not the end, it is the foundation for testing yourself.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 6 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Keep combined notes in one place
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Combined notes lose their value if they scatter again. Keeping them together in one{" "}
              <Link
                href="/services/upsc-ai-app"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                UPSC AI app
              </Link>{" "}
              means each topic&apos;s single clear resource is always where you expect it, ready to revise.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 7 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Where PrepAssist helps
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              PrepAssist is built to help you turn many sources into clear, usable notes rather than leaving you to merge files by hand. By helping you understand, organise, and combine your material, it replaces a drawer of overlapping PDFs with one clear resource per topic.
            </p>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The honest limits remain. Combining PDFs into notes cannot guarantee marks, a rank, or selection, and it does not replace reading standard sources or thinking for yourself. What it offers is relief from duplication and fragmentation, so your study time is spent learning rather than stitching files together. When you want to compare plans, the{" "}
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

          {/* Section 8 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              To sum up
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              A pile of overlapping PDFs is not a resource; it is a chore waiting to happen. Learning to combine UPSC PDFs into notes replaces that chore with clarity, giving you one clean, complete resource for each topic. Study from that, test yourself on it, and the many files you collected finally serve a single, focused purpose.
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
                  What does it mean to combine UPSC PDFs into notes?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  It means distilling several PDFs on a topic into one clear, non-repetitive note rather than keeping them as separate files.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Is this just merging PDFs into one file?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  No, merging creates one long pile. Combining means removing duplication and arranging the useful points into coherent notes.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Why keep one note per topic?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  One clear note removes duplication, heals fragmentation, and lets you study a topic whole instead of across many files.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Should I understand the content before combining?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Yes, notes built from understanding are far more useful than points copied mechanically.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Can combined notes be used for practice?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Yes, a clean combined note can be turned into quizzes for active revision.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Will combining notes guarantee better marks?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  No tool can guarantee results, but it removes clutter so your study time is used efficiently.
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
              Combine overlapping UPSC PDFs into one clear note per topic.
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
