import { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import Header from "@/components/Header";
import { servicesMetadata } from "@/lib/constants/servicesMetadata";

const SLUG = 'visual-notes-upsc-preparation';
const metadataInfo = servicesMetadata[SLUG];

export const metadata: Metadata = {
  title: metadataInfo?.metaTitle || 'Visual Notes for UPSC Preparation | PrepAssist',
  description: metadataInfo?.metaDescription || '',
};

export default function VisualNotesUPSCPreparationPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-500/20">
      <Header />

      <main className="pt-24 pb-16 px-6 max-w-4xl mx-auto relative z-10">

        {/* Hero Section */}
        <div className="mb-16 animate-mobile-enter" style={{ animationDelay: "100ms" }}>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 mb-6 leading-tight">
            Visual Notes UPSC Preparation: Studying With Your Eyes, Not Just Your Words
          </h1>
          <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed mb-4">
            Close your eyes and recall a diagram you once studied. For many people, the image returns more easily than a paragraph of text ever would. This is not a quirk. It reflects how human memory favours the visual, and it is the entire reason visual notes for UPSC preparation can transform how much you retain. When you study with your eyes, not just your words, information often sticks in ways plain text cannot match.
          </p>
          <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed">
            This article explains why visual notes work and how to use them well.
          </p>
        </div>

        {/* Main Content Article */}
        <article className="prose prose-slate prose-lg max-w-none prose-headings:font-black prose-headings:tracking-tight prose-a:text-indigo-600 hover:prose-a:text-indigo-800 animate-mobile-enter" style={{ animationDelay: "200ms" }}>

          {/* Section 1 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              The case for seeing your notes
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              Most notes are walls of words. They are thorough, but they are hard to remember, because text engages only one way of encoding information. Visual notes add another, using images, diagrams, colour, and layout to give the mind more hooks on which to hang a memory.
            </p>
            <p className="mb-4 text-slate-600 leading-relaxed">
              The advantages are practical.
            </p>
            <ul className="space-y-3 mb-6 not-prose">
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Visuals are recalled faster than equivalent text.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Relationships become obvious when drawn rather than described.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Colour and layout make notes easier to navigate and revise.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">A single visual can capture what would take paragraphs to write.</span>
              </li>
            </ul>
            <p className="mb-6 text-slate-600 leading-relaxed">
              For a syllabus as large as UPSC, anything that improves recall and speeds revision is worth adopting, and visual notes do both.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 2 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Why visuals aid memory
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Research on learning consistently shows that combining visual and verbal information improves retention compared to words alone. The mind stores a picture and a word as two linked traces, giving you two routes to the same memory. Tools built for{" "}
              <Link
                href="/services/ai-for-upsc-preparation"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                AI for UPSC preparation
              </Link>{" "}
              can help you organise material in ways that support this richer, more memorable encoding.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 3 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Kinds of visual notes that work
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Visual notes come in several forms, each suited to different material.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              Diagrams and flowcharts
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              For processes and sequences, a flowchart shows the flow far better than text. The monsoon cycle, the passage of a bill, or an economic chain of effects all become clearer as diagrams. The eye follows the arrows and the logic settles.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              Colour coding
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Colour adds meaning at a glance. Using consistent colours for themes, such as one for causes and another for effects, lets you read structure instantly. Colour turns a flat note into a navigable one.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              Timelines
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              For history and any subject with a temporal order, a timeline lays events along a line so their sequence and spacing are visible. This spatial sense of time is far easier to recall than a list of dates.
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              Symbols and icons
            </h3>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Small symbols can tag recurring ideas, so a glance tells you what a point concerns. These visual markers speed both study and revision.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 4 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Putting visual notes to work
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              Visual notes are not just prettier; they are more functional across your study.
            </p>
            <ul className="space-y-3 mb-6 not-prose">
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">For revision, a visual note brings a topic back in seconds.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">For understanding, drawing a concept forces you to clarify it.</span>
              </li>
              <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">For testing, the structure of a visual note supports quick self-checks.</span>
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
              can turn the content of your visual notes into practice questions, so the visuals that helped you understand also help you test your recall. Seeing and testing together build strong memory.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 5 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Keeping visual notes efficient
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              A caution is worth adding. Visual notes should save time, not consume it. The aim is a clear, functional visual, not a work of art, so avoid spending hours decorating a single note. A quick, clear diagram beats a beautiful one that took too long.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 6 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Where PrepAssist fits
            </h2>
            <p className="mb-4 text-slate-600 leading-relaxed">
              PrepAssist supports a study approach that goes beyond walls of text. By helping you organise and revise your material in one{" "}
              <Link
                href="/services/upsc-ai-app"
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                UPSC AI app
              </Link>
              , it makes it easier to build a preparation that uses visual structure and connection, which aids both understanding and recall.
            </p>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The honest limits remain. Visual notes cannot guarantee marks, a rank, or selection, and they do not replace reading standard sources or your own thinking. What they offer is a more memorable way to encode information, drawing on how the mind naturally works. When you want to compare plans, the{" "}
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

          {/* Section 7 */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Seeing is remembering
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The mind holds a picture more readily than a paragraph, and visual notes for UPSC preparation put that truth to work. By turning dense text into diagrams, timelines, and colour, you give your memory more to grip and your revision more to scan. Study with your eyes as well as your words; keep the visuals quick and clear, and you will find that what you have seen is often what you remember best.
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
                  What are visual notes for UPSC preparation?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  They are notes that use diagrams, colour, timelines, and layout to make information easier to understand and recall.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Why do visual notes aid memory?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Combining visual and verbal information gives the mind two linked routes to the same memory, improving retention.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  What types of visual notes work?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Diagrams, flowcharts, colour coding, timelines, and symbols each suit different kinds of material.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Are visual notes only for some subjects?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  They help across subjects, but processes, sequences, and connected topics benefit most.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Can visual notes be tested?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Yes, their content can be turned into quizzes so the visuals also support active recall.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Will visual notes guarantee better marks?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  No tool can guarantee results, but they encode information in a more memorable way.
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
              Turn dense UPSC PDFs into visual notes you actually remember.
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
