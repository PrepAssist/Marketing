import { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import Header from "@/components/Header";
import { servicesMetadata } from "@/lib/constants/servicesMetadata";

const SLUG = 'best-upsc-preparation-website';
const metadataInfo = servicesMetadata[SLUG];

export const metadata: Metadata = {
  title: metadataInfo?.metaTitle || 'Best UPSC Preparation Website Powered by AI',
  description: metadataInfo?.metaDescription || '',
};

export default function BestUPSCPreparationWebsitePage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-500/20">
      <Header />

      <main className="pt-24 pb-16 px-6 max-w-4xl mx-auto relative z-10">

        {/* Hero Section */}
        <div className="mb-16 animate-mobile-enter" style={{ animationDelay: "100ms" }}>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 mb-6 leading-tight">
            Best UPSC Preparation Website: The Criteria That Separate Great From Average
          </h1>
          <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed">
            Search for a preparation website, and you will find hundreds, each claiming to be the best. The claims are noise. What cuts through is a clear set of criteria against which any website can be judged. The best UPSC preparation website is the one that meets these criteria, and this article lays them out so you can decide for yourself.
          </p>
        </div>

        {/* Main Content Article */}
        <article className="prose prose-slate prose-lg max-w-none prose-headings:font-black prose-headings:tracking-tight prose-a:text-indigo-600 hover:prose-a:text-indigo-800 animate-mobile-enter" style={{ animationDelay: "200ms" }}>

          {/* Section 1 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Why criteria beat claims
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Every website calls itself the best, which makes the label meaningless. The only reliable way to choose is to judge websites against standards that actually matter, rather than trusting marketing. A set of clear criteria lets you evaluate any website objectively and find the one that genuinely serves your preparation. Tools built for{" "}
              <Link
                href="/services/ai-for-upsc-preparation"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                AI for UPSC preparation
              </Link>{" "}
              can be judged this way too. Here are the criteria that separate great from average.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 2 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              The criteria that matter
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Judge any preparation website against these standards.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              Does it help you understand?
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              A great website helps you understand difficult material, not just access it. Content alone is everywhere, so the real value is explanation that makes concepts clear. Test whether a website helps you genuinely understand, which is the foundation of everything else.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              Does it let you practise and get feedback?
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              A great website supports active practice and feedback, not just passive reading. Practice builds retention, and feedback builds skill. A{" "}
              <Link
                href="/services/pdf-to-quiz-generator-upsc"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                PDF to quiz generator for UPSC
              </Link>{" "}
              for testing and answer feedback for Mains are the kinds of features that distinguish a great website from a mere content library.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              Does it track your progress?
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              A great website shows you where you stand and guides your next step. Progress tracking turns aimless study into directed effort. A website that tracks and guides is more useful than one that leaves you to navigate alone.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              Does it keep everything connected?
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              A great website brings your preparation together rather than scattering it. Integration, where notes, practice, and progress connect, makes study coherent and sustainable. A single{" "}
              <Link
                href="/services/upsc-ai-app"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                UPSC AI app
              </Link>{" "}
              that keeps everything in one place reflects this quality.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              Is it honest and well-suited to you?
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              A great website makes honest claims and fits your needs. Be wary of any that promise guaranteed results, and favour those that suit your stage and study style. The best website for you is one you will actually use and can trust.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 3 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              How to apply the criteria
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              Rather than trust claims, test websites against these criteria yourself.
            </p>
            <ul className="space-y-3 mb-6 not-prose">
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Try the website&apos;s explanation on a concept you find hard.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Check whether it offers genuine practice and feedback.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">See whether it tracks your progress usefully.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Judge whether it keeps your preparation connected.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Assess whether its claims are honest and it fits your routine.</span>
              </li>
            </ul>
            <p className="mb-6 text-slate-600 leading-relaxed">
              A website that performs well across these tests is a strong candidate, whatever its marketing says. Comparing what a website offers against its cost matters too, and the{" "}
              <Link
                href="/pricing"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                pricing
              </Link>{" "}
              page lets you weigh this. For Mains, an{" "}
              <Link
                href="/services/upsc-mains-answer-evaluation-ai"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                AI tool for UPSC Mains answer evaluation
              </Link>{" "}
              is the kind of capability worth checking for.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 4 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Weighing the criteria for your stage
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Not every criterion matters equally for every aspirant. A beginner should weight understanding, while a repeater should weight feedback and tracking. Apply the criteria according to your own stage, and the best website for you emerges clearly.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 5 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Judging for yourself
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The search for the best UPSC preparation website ends not with a name but with a method. Judge websites by whether they help you understand, practise, track progress, stay connected, and make honest claims; test them against your own needs, and weigh the criteria for your stage. Cut through the noise of competing claims with clear standards, and you will find the website that genuinely serves your preparation, which is the only sense in which any website is truly the best.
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
                  How do I find the best UPSC preparation website?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Judge websites against clear criteria rather than trusting their marketing claims.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  What criteria matter most?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Understanding, practice and feedback, progress tracking, integration, and honesty.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Why not trust the best label?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Every website claims to be the best, so the label is meaningless without evidence.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  How do I test a website?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Try its explanation, practice, tracking, and integration against your own needs.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Should I weigh the criteria equally?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  No, weight them according to your stage, such as understanding for beginners or feedback for repeaters.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Will the best website guarantee results?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  No website can guarantee results, but the right one meets the criteria that support your effort.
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
              Test PrepAssist against your own UPSC preparation criteria.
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
