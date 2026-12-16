import { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import Header from "@/components/Header";
import { servicesMetadata } from "@/lib/constants/servicesMetadata";

const SLUG = 'telegram-to-notes-ai-upsc';
const metadataInfo = servicesMetadata[SLUG];

export const metadata: Metadata = {
  title: metadataInfo?.metaTitle || 'Telegram to Notes AI for UPSC Aspirants | PrepAssist',
  description: metadataInfo?.metaDescription || '',
};

export default function TelegramToNotesAIUPSCPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-500/20">
      <Header />

      <main className="pt-24 pb-16 px-6 max-w-4xl mx-auto relative z-10">

        {/* Hero Section */}
        <div className="mb-16 animate-mobile-enter" style={{ animationDelay: "100ms" }}>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 mb-6 leading-tight">
            Telegram to Notes AI UPSC: How Raw Forwards Become Structured Study Material
          </h1>
          <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed">
            Raw material and study material are not the same thing. A forwarded file in a Telegram channel is raw. A clean, organised, understood note is study material. The distance between the two is where most aspirants lose both time and good content. This article is about crossing that distance, using Telegram to notes AI for UPSC to transform raw forwards into something you can genuinely learn from.
          </p>
        </div>

        {/* Main Content Article */}
        <article className="prose prose-slate prose-lg max-w-none prose-headings:font-black prose-headings:tracking-tight prose-a:text-indigo-600 hover:prose-a:text-indigo-800 animate-mobile-enter" style={{ animationDelay: "200ms" }}>

          {/* Section 1 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Stage one: the raw forward
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              Everything begins as a raw forward. A channel posts a PDF, and in its raw state it is simply a file, unlabelled, unsorted, and disconnected from your preparation. It may contain excellent content, but it is not yet usable, because raw material carries no structure.
            </p>
            <p className="mb-6 text-slate-600 leading-relaxed">
              In this stage, the file has potential and nothing more. Left here, as most forwards are, that potential is wasted. The job of transformation is to carry it forward through the next stages.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 2 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Why raw material usually stays raw
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Raw forwards stay raw because transforming them by hand is tedious. Reading, sorting, and rewriting dozens of files is exhausting, so aspirants collect far more than they ever process. The raw pile grows while the usable notes stay thin. This is the exact bottleneck that an AI-assisted process is meant to break.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 3 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Stage two: understanding the content
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              The first real transformation is understanding. A raw PDF often contains dense or unclear passages, and before it can become a useful note, its content must be understood. This is where AI assistance earns its place, explaining difficult sections in plain language so the material becomes clear.
            </p>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Tools built for{" "}
              <Link
                href="/services/ai-for-upsc-preparation"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                AI for UPSC preparation
              </Link>{" "}
              can take a confusing passage from a forwarded file and make it understandable, which is the step that turns raw text into graspable knowledge. Without understanding, a note is just copied words. With it, the note reflects real comprehension.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 4 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Understanding filters the useful from the noise
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Understanding also acts as a filter. Once you grasp what a file actually contains, you can judge whether it is worth keeping, so transformation naturally discards the noise and retains the signal. The UPSC syllabus remains the measure of what matters.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 5 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Stage three: structuring into notes
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              Understood content must then be structured. Raw material has no order, but a note does, arranged by topic, free of duplication, and connected to the rest of your preparation. Structuring is what turns understood content into an organised note you can revise from.
            </p>
            <p className="mb-4 text-slate-600 leading-relaxed">
              This stage brings several benefits.
            </p>
            <ul className="space-y-3 mb-6 not-prose">
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">The topic is captured in one coherent place.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Duplication from multiple sources is removed.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">The note connects to related material in your study system.</span>
              </li>
            </ul>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The forward has now travelled a long way from its raw origin. It is no longer a file in a channel but a structured note in your preparation.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 6 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Stage four: putting notes to work
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              The final stage is use. A structured note is valuable only when it is actively studied, so the transformation ends by turning notes into practice and application.
            </p>
            <ul className="space-y-3 mb-6 not-prose">
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Convert the note into quizzes to test your recall.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Revise it alongside related topics.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Draw on it when you write answers.</span>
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
              lets you turn a structured note into practice within moments, completing the journey from raw forward to active revision. Keeping the finished notes together in one{" "}
              <Link
                href="/services/upsc-ai-app"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                UPSC AI app
              </Link>{" "}
              ensures they stay usable rather than scattering again.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 7 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              The full journey in one view
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The transformation runs through four stages. A raw forward is understood, then structured into a note, then put to work in practice. Each stage adds value the previous one lacked, and the end result is study material that the original forward could never be on its own.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 8 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Where PrepAssist fits
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              PrepAssist is built to carry your material through this whole journey, from raw forward to usable, tested notes. Rather than leaving you to process every file by hand, it helps you understand, structure, and practise your material in one place.
            </p>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The honest limits hold. This transformation cannot guarantee marks, a rank, or selection, and it does not replace reading standard sources or your own thinking. What it offers is a way to close the distance between raw material and real study material, so the content you collect actually becomes knowledge. When you want to compare plans, the{" "}
              <Link
                href="/pricing"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                pricing
              </Link>{" "}
              page keeps the options clear.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 9 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              The point in one line
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              A forward is potential, and a note is preparation. The journey from Telegram to notes AI for UPSC is the journey from one to the other, through understanding, structuring, and practice. Cross that distance, and the material you have been collecting for months finally becomes the study material it was always meant to be.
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
                  What does Telegram to notes AI for UPSC do?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  It transforms raw forwarded files into understood, structured, and usable study notes.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Why are raw forwards not study material?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  They have no structure, order, or connection to your preparation, so they cannot be studied effectively as they are.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  How does AI help in the process?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  It explains difficult passages so the content is understood before it is turned into notes.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  What does structuring a note involve?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Arranging content by topic, removing duplication, and connecting it to the rest of your preparation.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Can the final notes be tested?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Yes, structured notes can be converted into quizzes for active revision.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Will this guarantee better results?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  No tool can guarantee results, but it turns collected material into usable knowledge rather than idle files.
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
              Turn raw Telegram forwards into structured UPSC study notes.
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
