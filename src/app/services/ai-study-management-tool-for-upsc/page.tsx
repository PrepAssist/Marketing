import { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import { servicesMetadata } from "@/lib/constants/servicesMetadata";

const SLUG = 'ai-study-management-tool-for-upsc';
const metadataInfo = servicesMetadata[SLUG];

export const metadata: Metadata = {
  title: metadataInfo?.metaTitle || 'AI Study Management Tool for UPSC | PrepAssist',
  description: metadataInfo?.metaDescription || '',
};

export default function AIStudyManagementToolForUPSCPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-500/20">
      <Header />

      <main className="pt-24 pb-16 px-6 max-w-4xl mx-auto relative z-10">

        {/* Hero Section */}
        <div className="mb-16 animate-mobile-enter" style={{ animationDelay: "100ms" }}>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 mb-6 leading-tight">
            AI Study Management Tool for UPSC: Keeping Every Moving Part in Order
          </h1>
          <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed">
            Preparation has many moving parts. Notes, documents, current affairs, practice, revision, progress, all in motion at once, and keeping them coordinated is a job in itself. When these parts fall out of order, preparation becomes chaotic and inefficient. An AI study management tool for UPSC exists to keep every moving part in order, and this article examines the parts it manages and why coordination matters.
          </p>
        </div>

        {/* Main Content Article */}
        <article className="prose prose-slate prose-lg max-w-none prose-headings:font-black prose-headings:tracking-tight prose-a:text-indigo-600 hover:prose-a:text-indigo-800 animate-mobile-enter" style={{ animationDelay: "200ms" }}>

          {/* Section 1 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              The management problem few aspirants name
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              Aspirants focus on studying but rarely on managing their study, yet poor management quietly undermines even hard work. Notes scatter, material gets lost, revision falls out of sync, and progress becomes impossible to track. The studying may be sound, but the lack of coordination wastes it.
            </p>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Management is the invisible layer beneath preparation, and when it fails, everything above it suffers. An AI study management tool addresses this layer, bringing order to the many parts of preparation so your effort is not lost to chaos. Tools built for{" "}
              <Link
                href="/services/ai-for-upsc-preparation"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                AI for UPSC preparation
              </Link>{" "}
              provide this coordination, which is more valuable than it first appears.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 2 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              The parts a management tool keeps in order
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              A study management tool coordinates several moving parts, each prone to disorder without it.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              Your notes and material
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The tool keeps your notes and documents organised and findable, rather than scattered across apps and devices. This ensures the material you build is always accessible, so no effort is lost. A single{" "}
              <Link
                href="/services/upsc-ai-app"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                UPSC AI app
              </Link>{" "}
              that holds everything together is the practical form of this organisation.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              Your practice and testing
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The tool manages your practice, keeping track of what you have tested and generating new practice as needed. A{" "}
              <Link
                href="/services/pdf-to-quiz-generator-upsc"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                PDF to quiz generator for UPSC
              </Link>{" "}
              can produce practice from your material, and the tool coordinates this with the rest of your study so testing is not an afterthought.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              Your revision cycles
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The tool manages revision, tracking what you have revised and when, so topics are revisited before they fade. Without this coordination, revision becomes erratic, and material slips away. The tool keeps your revision on schedule.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              Your progress and priorities
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The tool manages your progress, showing where you stand and what needs attention, so your study is directed. This turns a vague sense of progress into a clear picture that guides your next steps.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 3 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Why coordination multiplies your effort
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              The value of management is that it makes your effort count for more. When the parts are coordinated, each supports the others. Your notes feed your practice, your practice informs your revision, and your progress guides your priorities. This coordination is what turns scattered activities into a coherent preparation.
            </p>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Without management, the same effort produces less, because energy leaks away in disorder, searching, forgetting, and losing track. With management, your effort flows smoothly from one part to the next, so you get more from every hour. Coordination is a quiet multiplier of your work.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 4 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              The mental relief of order
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              There is a psychological benefit too. A well-managed preparation feels controlled rather than chaotic, which reduces the stress and overwhelm that disorder breeds. Knowing that your material is organised, your revision is on track, and your progress is clear brings a calm that supports sustained effort. Order eases the mind as well as the schedule.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 5 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Where PrepAssist fits
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              PrepAssist is built to manage the moving parts of your preparation, keeping your notes, practice, revision, and progress coordinated in one place. Rather than leaving you to juggle these yourself, it provides the management layer that turns scattered effort into coherent preparation.
            </p>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The honest limits apply. An AI study management tool cannot guarantee marks, a rank, or selection, and it does not replace the study it coordinates. What it offers is order, ensuring your effort is not wasted in chaos. When you want to compare plans, the{" "}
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

          {/* Section 6 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Order beneath the effort
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The hardest-working aspirant can still be undermined by disorder, because effort without coordination leaks away. An AI study management tool for UPSC provides the invisible layer of order beneath preparation, keeping your notes, practice, revision, and progress coordinated so nothing is lost and everything supports everything else. Manage the moving parts well, and the same effort yields more, in a preparation that feels controlled rather than chaotic. Order is not glamorous, but it is what lets your hard work finally count.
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
                  What is an AI study management tool for UPSC?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  It is a tool that keeps the many parts of your preparation, notes, practice, revision, and progress, coordinated.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Why does study management matter?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Poor management scatters notes, loses material, and disrupts revision, wasting even hard work.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  What parts does it manage?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Your notes and material, practice and testing, revision cycles, and progress and priorities.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  How does coordination help?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  It makes your effort count for more, as each part supports the others in a coherent whole.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Does management reduce stress?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Yes, well-managed preparation feels controlled rather than chaotic, which eases overwhelm.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Will it guarantee results?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  No tool can guarantee results, but coordination ensures your effort is not wasted on disorder.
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
              Keep your UPSC notes, quizzes, and revision coordinated in one place.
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
