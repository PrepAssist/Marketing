import { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import Header from "@/components/Header";
import { servicesMetadata } from "@/lib/constants/servicesMetadata";

const SLUG = 'upsc-notes-from-telegram-channel';
const metadataInfo = servicesMetadata[SLUG];

export const metadata: Metadata = {
  title: metadataInfo?.metaTitle || 'UPSC Notes from Telegram Channel, Organised by AI',
  description: metadataInfo?.metaDescription || '',
};

export default function UPSCNotesFromTelegramChannelPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-500/20">
      <Header />

      <main className="pt-24 pb-16 px-6 max-w-4xl mx-auto relative z-10">

        {/* Hero Section */}
        <div className="mb-16 animate-mobile-enter" style={{ animationDelay: "100ms" }}>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 mb-6 leading-tight">
            UPSC Notes From Telegram Channel: Turning Scattered Forwards Into Study-Ready Material
          </h1>
          <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed mb-4">
            Open the Telegram app of almost any UPSC aspirant, and you will find the same scene. Dozens of channels, hundreds of forwarded PDFs, current affairs compilations, topper notes, and test papers, all piled on top of each other with no order. The material is valuable, but it is buried. Making usable UPSC notes from a Telegram channel is less about finding good content, which is everywhere, and more about rescuing it from the chaos it arrives in.
          </p>
          <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed">
            This article looks at that specific problem and how PrepAssist helps solve it.
          </p>
        </div>

        {/* Main Content Article */}
        <article className="prose prose-slate prose-lg max-w-none prose-headings:font-black prose-headings:tracking-tight prose-a:text-indigo-600 hover:prose-a:text-indigo-800 animate-mobile-enter" style={{ animationDelay: "200ms" }}>

          {/* Section 1 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Why Telegram becomes a graveyard of good material
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              Telegram channels are generous. They push out compilations, monthly magazines, and subject notes for free, and aspirants join more and more of them in the fear of missing something useful. The result is predictable.
            </p>
            <ul className="space-y-3 mb-6 not-prose">
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Files arrive faster than anyone can read them.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Similar notes pile up from five different channels.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">A PDF you needed last month is impossible to find today.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Nothing is labelled, sorted, or connected to your actual syllabus.</span>
              </li>
            </ul>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The content was never the problem. The absence of structure is. A channel is built to broadcast, not to help you study, so the burden of organising everything falls entirely on you.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 2 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              The hidden cost of scattered notes
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Scattered material costs more than inconvenience. Every time you scroll through a channel hunting for one file, you lose study time and mental energy. Worse, you often give up and simply download the same type of note again, which deepens the clutter. Material you cannot find is material you cannot use, no matter how good it is.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 3 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              From channel chaos to organised notes
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              The fix is to stop treating Telegram as your study space and start treating it only as a source. The real notes should live somewhere organised, where they are understood, connected, and searchable.
            </p>
            <p className="mb-4 text-slate-600 leading-relaxed">
              This is where a structured study system matters. Tools designed for{" "}
              <Link
                href="/services/ai-for-upsc-preparation"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                AI-powered UPSC preparation
              </Link>{" "}
              can take the raw material you have collected and help you turn it into notes that are arranged by subject and topic rather than by the random order in which they were forwarded.
            </p>
            <p className="mb-4 text-slate-600 leading-relaxed">
              The shift looks like this in practice.
            </p>
            <ul className="space-y-3 mb-6 not-prose">
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Collect the genuinely useful files from your channels rather than hoarding everything.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Bring them into one organised place instead of leaving them inside Telegram.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Convert them into clear notes tied to your syllabus.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Make those notes searchable so any point is seconds away.</span>
              </li>
            </ul>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 4 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Keep only what serves your syllabus
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              A disciplined aspirant does not keep every PDF. The UPSC syllabus is the filter. If a forwarded file does not map to a part of the syllabus you need, it is clutter, however impressive it looks. Turning channel content into notes forces this useful discipline, because you decide what is worth keeping rather than letting the channel decide for you.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 5 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Making the notes actually work for you
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              Organised notes are only the beginning. Notes exist to be remembered, and that requires more than storage.
            </p>
            <p className="mb-4 text-slate-600 leading-relaxed">
              Once your Telegram material is converted into clean notes, you can put it to work. A{" "}
              <Link
                href="/services/pdf-to-quiz-generator-upsc"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                UPSC PDF to quiz generator
              </Link>{" "}
              can turn those notes into practice questions, so the compilation you rescued from a channel becomes active revision rather than another file you never open again.
            </p>
            <p className="mb-6 text-slate-600 leading-relaxed">
              This closes the loop that Telegram alone can never close. The channel gives you content, but it cannot test you on it, connect it to the rest of your preparation, or tell you whether you have actually learned it. A proper study system can.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 6 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              A simple weekly habit
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              A light routine keeps the chaos from returning.
            </p>
            <ul className="space-y-3 mb-6 not-prose">
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Once a week, review new files from your channels.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Keep only what fits your syllabus and discard the rest.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Convert the keepers into organised notes.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Quiz yourself on anything new before it fades.</span>
              </li>
            </ul>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Done weekly, this habit turns Telegram from a dumping ground into a controlled, useful source.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 7 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Where PrepAssist fits
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              PrepAssist is built for exactly this gap between having material and using it. Rather than leaving you to manage hundreds of forwards by hand, it helps you organise your study material, understand it, and revise it in one place, so the effort you spent collecting notes is not wasted. Keeping everything inside a single{" "}
              <Link
                href="/services/upsc-ai-app"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                UPSC AI app
              </Link>{" "}
              means your rescued notes are always with you and always findable.
            </p>
            <p className="mb-6 text-slate-600 leading-relaxed">
              It is worth being honest about the limits. No app can guarantee marks, a rank, or selection, and organising your Telegram notes does not replace reading standard books or thinking for yourself. What it does is remove a real and common obstacle: the clutter that stands between you and the good material you already have. When you want to compare plans, the{" "}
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

          {/* Section 8 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              The real takeaway
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The problem was never a shortage of material. Telegram hands aspirants more than they could ever read. The problem is that good notes trapped in a channel are not really notes; they are forwards waiting to be organised. Rescue them, structure them, and test yourself on them, and the content you already have finally starts working for your UPSC preparation instead of sitting idle in a crowded app.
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
                  Can I really make useful notes from Telegram channels?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Yes, the content is often good, but it needs to be organised and tied to your syllabus to become usable study material.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Why is Telegram material so hard to use?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Channels are built to broadcast, not to organise, so files arrive with no labels, order, or connection to your preparation.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Should I keep every PDF a channel sends?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  No, keep only what maps to your syllabus. Hoarding everything simply adds to the clutter.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  How do I stop losing files in Telegram?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Move the useful ones into one organised place outside Telegram, where they can be sorted and searched.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Can these notes be turned into practice?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Yes, you can turn organised notes into quizzes so you actively revise rather than just store them.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Does organising notes guarantee better marks?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  No tool can guarantee results, but removing clutter lets you spend your time studying rather than searching.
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
              Turn scattered Telegram PDFs into an organised syllabus vault.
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
