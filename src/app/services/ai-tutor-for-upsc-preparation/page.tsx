import { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import { servicesMetadata } from "@/lib/constants/servicesMetadata";

const SLUG = 'ai-tutor-for-upsc-preparation';
const metadataInfo = servicesMetadata[SLUG];

export const metadata: Metadata = {
  title: metadataInfo?.metaTitle || 'AI Tutor for UPSC Preparation, Available 24/7',
  description: metadataInfo?.metaDescription || '',
};

export default function AITutorForUPSCPreparationPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-500/20">
      <Header />

      <main className="pt-24 pb-16 px-6 max-w-4xl mx-auto relative z-10">

        {/* Hero Section */}
        <div className="mb-16 animate-mobile-enter" style={{ animationDelay: "100ms" }}>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 mb-6 leading-tight">
            AI Tutor for UPSC Preparation: What Good Tutoring Looks Like and How AI Delivers It
          </h1>
          <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed">
            Not all teaching is good teaching. A great tutor does specific things, explains patiently, adapts to the learner, asks the right questions, and never makes you feel foolish for not knowing. The interesting question about an AI tutor for UPSC preparation is not whether it is a tutor but whether it tutors well. This article examines what good tutoring actually looks like and how AI can deliver it.
          </p>
        </div>

        {/* Main Content Article */}
        <article className="prose prose-slate prose-lg max-w-none prose-headings:font-black prose-headings:tracking-tight prose-a:text-indigo-600 hover:prose-a:text-indigo-800 animate-mobile-enter" style={{ animationDelay: "200ms" }}>

          {/* Section 1 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Beyond the label of tutor
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              Calling something a tutor is easy. Tutoring well is hard, and it is defined by qualities, not by the title. A poor tutor lectures, loses patience, and teaches everyone the same way. A good tutor meets the learner where they are and guides them to understanding. To judge an AI tutor fairly, we should ask whether it shows the qualities of good tutoring.
            </p>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Tools built for{" "}
              <Link
                href="/services/ai-for-upsc-preparation"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                AI for UPSC preparation
              </Link>{" "}
              aim to deliver these qualities, so let us examine each and how AI provides it.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 2 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Quality 1: Infinite patience
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              A good tutor never tyres of your questions. You can ask the same thing three ways, admit confusion, and return to a basic point without judgment. This patience matters because confusion dissolves through repeated, unhurried explanation, and fear of annoying a teacher often stops aspirants from asking.
            </p>
            <p className="mb-6 text-slate-600 leading-relaxed">
              An AI tutor delivers this patience perfectly. It will explain a concept as many times and in as many ways as you need, without impatience or judgment. For aspirants who hesitate to ask human teachers repeatedly, this endless patience is genuinely liberating, and it is one of AI tutoring&apos;s clearest strengths.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 3 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Quality 2: Adapting to the learner
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              A good tutor adjusts to you. If an explanation does not land, they try another angle, pitching the idea at your level rather than reciting a fixed script. This adaptation is central to good teaching, because understanding is personal.
            </p>
            <p className="mb-6 text-slate-600 leading-relaxed">
              An AI tutor adapts in the same way. If its first explanation is too complex, you ask for a simpler one, and it adjusts. This responsiveness, shaping the explanation to your needs, is what a fixed textbook cannot offer and a crowded class rarely can. The AI tutor meets you where you are.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              Why adaptation builds understanding
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Understanding forms when an explanation fits how you think, and that fit is found through adaptation. A tutor that can approach an idea from many angles will eventually find the one that clicks for you. AI&apos;s ability to rephrase and adjust is precisely this quality in action.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 4 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Quality 3: Encouraging active thinking
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              A good tutor does not just hand you answers but encourages you to think, prompting you with questions and checking your understanding. This active engagement builds deeper learning than passive listening.
            </p>
            <p className="mb-6 text-slate-600 leading-relaxed">
              An AI tutor can support this by testing your understanding, not just explaining. After clarifying a concept, it can help you check whether you have grasped it, and a{" "}
              <Link
                href="/services/pdf-to-quiz-generator-upsc"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                PDF to quiz generator for UPSC
              </Link>{" "}
              lets you turn understanding into active recall. Good tutoring engages you, and AI can prompt that engagement.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 5 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Quality 4: Supporting skill, not just knowledge
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              A good tutor helps you build skills, not just absorb facts. For UPSC, the key skill is answer writing, and a good tutor would guide your writing, not just your reading.
            </p>
            <p className="mb-6 text-slate-600 leading-relaxed">
              An AI tutor delivers this through answer feedback. An{" "}
              <Link
                href="/services/upsc-mains-answer-evaluation-ai"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                AI tool for UPSC Mains answer evaluation
              </Link>{" "}
              reviews your writing and guides your improvement, acting as a tutor for the skill that Mains rewards. Good tutoring builds skill, and AI can support the writing craft directly.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 6 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Where AI tutoring falls short
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              Honesty requires noting where AI tutoring has limits. It lacks the human relationship, the emotional encouragement, and the seasoned strategic judgment of an experienced mentor. A human tutor can read your mood, motivate you through low periods, and offer wisdom born of experience, which AI cannot replicate.
            </p>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The sensible view is that an AI tutor delivers much of what good tutoring involves, patience, adaptation, engagement, skill support, while human mentors provide the relationship and judgment it cannot. Used together, they cover the full range of good teaching. Keeping the AI side in one{" "}
              <Link
                href="/services/upsc-ai-app"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                UPSC AI app
              </Link>{" "}
              makes it a convenient daily companion, and the{" "}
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
              Tutoring judged by quality
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The question worth asking of an AI tutor for UPSC preparation is not whether it wears the title but whether it tutors well. Judged by the qualities of good teaching, patience, adaptation, engagement, and skill-building, AI delivers a great deal, offering tireless, responsive, skill-focused guidance that many aspirants struggle to find elsewhere. It falls short on the human relationship and seasoned judgment that mentors provide, which is why the two work best together. Judge an AI tutor by the quality of its teaching, pair it with human guidance, and you gain tutoring that genuinely helps you learn.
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
                  What makes good tutoring?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Patience, adapting to the learner, encouraging active thinking, and building skills, not just knowledge.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Does an AI tutor have patience?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Yes, it explains as many times and ways as you need, without judgment.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  How does an AI tutor adapt?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  It adjusts its explanations to your level, trying another angle when one does not land.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Can it build skills like answer writing?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Yes, through answer feedback that guides your writing, not just your reading.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Where does AI tutoring fall short?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  It lacks the human relationship, emotional encouragement, and strategic judgment of a mentor.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Will an AI tutor guarantee results?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  No tool can guarantee results, but it delivers much of what good tutoring involves.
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
              Learn with a 24/7 AI tutor built for UPSC preparation.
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
