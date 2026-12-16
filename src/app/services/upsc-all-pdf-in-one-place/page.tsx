import { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import Header from "@/components/Header";
import { servicesMetadata } from "@/lib/constants/servicesMetadata";

const SLUG = 'upsc-all-pdf-in-one-place';
const metadataInfo = servicesMetadata[SLUG];

export const metadata: Metadata = {
  title: metadataInfo?.metaTitle || 'UPSC All PDF in One Place: Your AI Study Vault',
  description: metadataInfo?.metaDescription || '',
};

export default function UPSCAllPDFInOnePlacePage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-500/20">
      <Header />

      <main className="pt-24 pb-16 px-6 max-w-4xl mx-auto relative z-10">

        {/* Hero Section */}
        <div className="mb-16 animate-mobile-enter" style={{ animationDelay: "100ms" }}>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 mb-6 leading-tight">
            UPSC All PDFs in One Place: Building a Single Home for Your Study Material
          </h1>
          <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed mb-4">
            Scattered. That one word describes how most aspirants store their study PDFs. Some sit in Telegram, others in a downloads folder, a few in email attachments, and more on a second device. The material exists, but it has no home. Bringing all your UPSC PDFs into one place is less a technical task than a decision to give your preparation a center of gravity.
          </p>
          <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed">
            Here is why that decision matters and how to act on it.
          </p>
        </div>

        {/* Main Content Article */}
        <article className="prose prose-slate prose-lg max-w-none prose-headings:font-black prose-headings:tracking-tight prose-a:text-indigo-600 hover:prose-a:text-indigo-800 animate-mobile-enter" style={{ animationDelay: "200ms" }}>

          {/* Section 1 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              The true cost of scattered PDFs
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              When PDFs live everywhere, they effectively live nowhere. You cannot rely on finding what you need, so you waste time searching, and often you give up and download a fresh copy, which scatters things further. The scattering feeds on itself.
            </p>
            <p className="mb-4 text-slate-600 leading-relaxed">
              The costs show up constantly.
            </p>
            <ul className="space-y-3 mb-6 not-prose">
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Time lost hunting across apps, folders, and devices.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">The same files downloaded repeatedly out of frustration.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Good material forgotten simply because you cannot locate it.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">A vague, stressful sense that your preparation is disorganised.</span>
              </li>
            </ul>
            <p className="mb-6 text-slate-600 leading-relaxed">
              That last cost is underrated. Disorganisation is not just inefficient; it is mentally draining, and a cluttered store of material makes preparation feel heavier than it needs to.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 2 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Why aspirants accumulate this mess
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              No one plans to scatter their material. It happens naturally because files arrive from many sources on many devices, and there is never a single obvious place to put them. Without a deliberate home, the default is scatter. Choosing one place is the fix.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 3 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              What a single home gives you
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Bringing all your PDFs into one place changes the experience of preparation in several ways.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              Everything is findable
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              When all your material lives in one place, any file is a search away. You stop hunting and start studying. Findability alone saves hours across preparation.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              Nothing is lost
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              A single home protects your material. The compilation you saved months ago is still there, not stranded on a device you no longer use. The effort you spent collecting is preserved.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              Your preparation feels whole
            </h3>
            <p className="mb-4 text-slate-600 leading-relaxed">
              There is a psychological benefit too. Seeing your material gathered in one place gives your preparation a sense of order and control that scattered files never provide. That calm is worth more than it sounds during a long, demanding preparation.
            </p>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Tools built for{" "}
              <Link
                href="/services/ai-for-upsc-preparation"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                AI for UPSC preparation
              </Link>{" "}
              are designed to be that single home, holding your material together so it is organised rather than scattered.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 4 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Making the single home productive
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              A home for your PDFs is valuable only if the material inside it is used. Storage is the start, not the goal.
            </p>
            <p className="mb-4 text-slate-600 leading-relaxed">
              Once everything is in one place, you can do far more with it.
            </p>
            <ul className="space-y-3 mb-6 not-prose">
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Organise it by subject and topic so it is not just gathered but structured.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Revise it efficiently because everything is together.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Test yourself on it to turn reading into retention.</span>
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
              can turn the material in your single home into practice questions, so your gathered PDFs become active revision rather than a tidy but idle archive. The point of gathering everything is to use everything.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 5 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              A gathering routine
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              Bringing material together is a habit, not a one-time act.
            </p>
            <ul className="space-y-3 mb-6 not-prose">
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Whenever a useful PDF arrives, send it to your single home rather than leaving it where it landed.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Periodically sweep your devices and apps for stray files and gather them in.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Organise new arrivals by topic so the home stays usable.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Keep only what serves your syllabus so the home stays lean.</span>
              </li>
            </ul>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 6 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Where PrepAssist fits
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              PrepAssist is built to be the one place your UPSC PDFs belong. By holding your material in a single{" "}
              <Link
                href="/services/upsc-ai-app"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                UPSC AI app
              </Link>
              , it ensures your files are findable, safe, and ready to study, so the material you gathered works for you rather than hiding across your devices.
            </p>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The honest limits remain. Gathering your PDFs cannot guarantee marks, a rank, or selection, and it does not replace reading standard sources or your own thinking. What it offers is order in place of scatter, which saves time and eases the mental load of preparation. When you want to compare plans, the{" "}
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
              To close
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Giving your UPSC PDFs a single home is one of the simplest and most underrated decisions in preparation. It ends the hunting, protects your material, and brings a sense of order to the whole effort. Gather everything in one place, keep it organised, and test yourself on it, and the material you worked to collect finally becomes a resource rather than a mess.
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
                  What does keeping all UPSC PDFs in one place mean?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  It means gathering your study PDFs from across apps and devices into a single organised location.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Why are scattered PDFs a problem?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  They waste time in searching, lead to duplicate downloads, and cause good material to be forgotten.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Does a single home just mean storage?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  No, the real value comes from organising and using the material, not merely storing it.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Can gathered PDFs be used for practice?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Yes, material in one place can be turned into quizzes for active revision.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Does gathering material help mentally?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Yes, seeing your preparation in one place gives a sense of order that scattered files cannot.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Will this guarantee better marks?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  No tool can guarantee results, but order saves time and eases the burden of preparation.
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
              Keep every UPSC PDF in one searchable AI study vault.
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
