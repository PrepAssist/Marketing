import { Metadata } from "next";
import { CheckCircle2, Sparkles } from "lucide-react";
import Link from "next/link";
import Header from "@/components/Header";
import { servicesMetadata } from "@/lib/constants/servicesMetadata";

const SLUG = 'upsc-document-management-ai';
const metadataInfo = servicesMetadata[SLUG];

export const metadata: Metadata = {
  title: metadataInfo?.metaTitle || 'UPSC Document Management AI | Search Beyond the File Name',
  description: metadataInfo?.metaDescription || '',
};

export default function UPSCDocumentManagementAIPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-500/20">
      <Header />

      <main className="pt-24 pb-16 px-6 max-w-4xl mx-auto relative z-10">

        {/* Hero Section */}
        <div className="mb-16 animate-mobile-enter" style={{ animationDelay: "100ms" }}>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 mb-6 leading-tight">
            UPSC Document Management AI: Organise Every Note, PDF, and Answer in One Intelligent System
          </h1>
          <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed mb-8">
            Most UPSC aspirants spend more time hunting for notes than actually studying them. UPSC document management AI solves this by automatically classifying, tagging, and retrieving every piece of study material you own, so your preparation time goes toward mastering content, not managing files. Platforms like Prepassist are built precisely for this shift, offering{" "}
            <Link 
              href="/services" 
              className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
            >
              services
            </Link>{" "}
            that cover the full preparation lifecycle.
          </p>
        </div>

        {/* Main Content Article */}
        <article className="prose prose-slate prose-lg max-w-none prose-headings:font-black prose-headings:tracking-tight prose-a:text-indigo-600 hover:prose-a:text-indigo-800 animate-mobile-enter" style={{ animationDelay: "200ms" }}>

          {/* Section 1 */}
          <section>
            <h3 className="text-2xl font-black text-slate-900 mb-4">
              Why Document Chaos Is a Hidden UPSC Preparation Risk
            </h3>

            <h4 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              The Real Productivity Cost of Unstructured Study Material
            </h4>
            <p className="mb-4 text-slate-600 leading-relaxed">
              A typical UPSC aspirant accumulates material across GS Paper 1 through 4, Essay, and an optional subject, often totalling several hundred documents within a single preparation cycle. Without a structured system, retrieval becomes guesswork, and revision suffers because you cannot locate the right note at the right time. In practice, fragmented document storage is one of the most underreported reasons aspirants repeat the Prelims stage.
            </p>

            <h4 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              How AI Changes the Document Organisation Equation
            </h4>
            <p className="mb-6 text-slate-600 leading-relaxed">
              AI-powered document management applies natural language processing to automatically label content by GS paper, topic cluster, and syllabus unit, removing the manual tagging burden entirely. Unlike a simple folder system, an AI layer understands that a note on &ldquo;river interlinking&rdquo; belongs simultaneously under Geography, Environment, and Polity-Governance contexts. This multi-label classification is what separates intelligent document management from basic cloud storage.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 2 */}
          <section>
            <h3 className="text-2xl font-black text-slate-900 mb-4">
              Core Capabilities That Define Effective UPSC Document Management AI
            </h3>

            <h4 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              Intelligent Classification and Retrieval
            </h4>
            <p className="mb-4 text-slate-600 leading-relaxed">
              The minimum viable feature set for any UPSC document management AI includes syllabus-mapped tagging, semantic search, and cross-topic linking. Semantic search matters because UPSC questions rarely use the exact phrase from your notes; the AI must surface relevant content even when your query uses different terminology. Prepassist applies this logic to connect your uploaded notes with its{" "}
              <Link 
                href="/services/pdf-to-quiz-generator" 
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                PDF to Quiz Generator
              </Link>{" "}
              and Mains answer evaluation, creating a closed-loop study system rather than an isolated file archive.
            </p>

            <h4 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              Answer Evaluation Integrated With Your Own Documents
            </h4>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The most advanced UPSC document management AI platforms do not just store material; they actively use it to evaluate your Mains answers against the content you have already studied. This means feedback is personalised to your own knowledge base, not a generic rubric. Prepassist&apos;s AI answer evaluation engine reads your uploaded notes and flags gaps between what you wrote and what your own study material already contains, revising targeted rather than speculative.
            </p>

            {/* Table 1: Feature Matrix */}
            <div className="not-prose overflow-x-auto bg-white rounded-2xl border border-slate-200 mb-8 shadow-sm">
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead>
                  <tr className="bg-slate-50 text-slate-900 border-b border-slate-200">
                    <th className="p-4 font-bold text-sm">Feature</th>
                    <th className="p-4 font-bold text-sm">Basic Cloud Storage</th>
                    <th className="p-4 font-bold text-sm">Generic AI Tool</th>
                    <th className="p-4 font-bold text-sm text-indigo-700 bg-indigo-50/50">Prepassist</th>
                  </tr>
                </thead>
                <tbody className="text-sm divide-y divide-slate-100">
                  <tr>
                    <td className="p-4 font-semibold text-slate-800">Syllabus-mapped tagging</td>
                    <td className="p-4 text-slate-400">No</td>
                    <td className="p-4 text-slate-500">Partial</td>
                    <td className="p-4 text-emerald-600 font-bold bg-indigo-50/30">Yes</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-slate-800">Semantic search across notes</td>
                    <td className="p-4 text-slate-400">No</td>
                    <td className="p-4 text-slate-500">Limited</td>
                    <td className="p-4 text-emerald-600 font-bold bg-indigo-50/30">Yes</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-slate-800">MCQ generation from uploaded docs</td>
                    <td className="p-4 text-slate-400">No</td>
                    <td className="p-4 text-slate-400">No</td>
                    <td className="p-4 text-emerald-600 font-bold bg-indigo-50/30">Yes</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-slate-800">Mains answer evaluation</td>
                    <td className="p-4 text-slate-400">No</td>
                    <td className="p-4 text-slate-400">No</td>
                    <td className="p-4 text-emerald-600 font-bold bg-indigo-50/30">Yes</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-slate-800">Cross-topic concept linking</td>
                    <td className="p-4 text-slate-400">No</td>
                    <td className="p-4 text-slate-500">Partial</td>
                    <td className="p-4 text-emerald-600 font-bold bg-indigo-50/30">Yes</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 3 */}
          <section>
            <h3 className="text-2xl font-black text-slate-900 mb-4">
              How to Evaluate a UPSC Document Management AI Platform Before Committing
            </h3>

            <h4 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              Five Criteria That Separate Useful Tools From Overhyped Ones
            </h4>
            <ol className="space-y-3 mb-6 not-prose list-none">
              {[
                "Verify that the AI tags documents against the actual UPSC syllabus, not generic academic categories.",
                "Test semantic search with a topic phrased differently from your note headings to confirm true NLP capability.",
                "Check whether MCQ generation works from your own uploaded content, not only from the platform's pre-loaded library.",
                "Confirm that Mains answer feedback references specific syllabus dimensions, not just word count or grammar.",
                "Assess whether the platform supports multi-format uploads including PDFs, typed notes, and image-based scans."
              ].map((step, i) => (
                <li key={i} className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                  <span className="w-6 h-6 rounded-full bg-indigo-600 text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span className="text-slate-700 font-medium">{step}</span>
                </li>
              ))}
            </ol>

            <h4 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              Red Flags to Reject Immediately
            </h4>
            <p className="mb-4 text-slate-600 leading-relaxed">
              Platforms that cannot demonstrate syllabus-specific classification during a free trial are unlikely to deliver meaningful organisation at scale. Any tool that markets itself purely as a storage solution without an active learning layer adds no advantage over a standard Google Drive folder. Field use consistently shows that aspirants who switch to AI-integrated platforms mid-preparation lose momentum during migration, so the evaluation decision made early carries disproportionate weight. Reviewing{" "}
              <Link 
                href="/pricing" 
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                pricing
              </Link>{" "}
              structures early also helps avoid committing to a platform that scales costs faster than your preparation scales in depth.
            </p>
            <ul className="space-y-3 mb-6 not-prose">
              {[
                "No free trial or demo access before payment commitment.",
                "MCQ generation limited to platform content only, ignoring your personal notes.",
                "Answer evaluation that produces only generic feedback without syllabus mapping.",
                "No cross-topic linking between GS papers and current affairs."
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 bg-white p-4 rounded-xl border border-rose-100 shadow-sm">
                  <span className="w-5 h-5 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">✕</span>
                  <span className="text-slate-700 font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 4 */}
          <section>
            <h3 className="text-2xl font-black text-slate-900 mb-4">
              Prepassist as a Complete UPSC Document Management AI Solution
            </h3>

            <h4 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              Turning Your Notes Into an Active Study Engine
            </h4>
            <p className="mb-4 text-slate-600 leading-relaxed">
              Prepassist is designed specifically for UPSC Civil Services preparation, which means its document management layer is built around the actual exam architecture rather than adapted from a general productivity tool. When you upload notes, the platform converts them into MCQs, links them to relevant GS topics, and makes them available as reference material during Mains answer evaluation. This integration means your documents are never passive; they actively participate in every stage of your preparation cycle. For more information, explore the{" "}
              <Link 
                href="/blog" 
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                PrepAssist Insights
              </Link>.
            </p>

            {/* Table 2: Preparation Stage Matrix */}
            <div className="not-prose overflow-x-auto bg-white rounded-2xl border border-slate-200 mb-8 shadow-sm">
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead>
                  <tr className="bg-slate-50 text-slate-900 border-b border-slate-200">
                    <th className="p-4 font-bold text-sm">Preparation Stage</th>
                    <th className="p-4 font-bold text-sm">Document Management AI Role</th>
                    <th className="p-4 font-bold text-sm text-indigo-700 bg-indigo-50/50">Prepassist Feature</th>
                  </tr>
                </thead>
                <tbody className="text-sm divide-y divide-slate-100">
                  <tr>
                    <td className="p-4 font-semibold text-slate-800">Prelims revision</td>
                    <td className="p-4 text-slate-600">Retrieve topic-specific notes instantly</td>
                    <td className="p-4 text-emerald-600 font-bold bg-indigo-50/30">Semantic search with syllabus tagging</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-slate-800">MCQ practice</td>
                    <td className="p-4 text-slate-600">Generate questions from personal notes</td>
                    <td className="p-4 text-emerald-600 font-bold bg-indigo-50/30">AI MCQ generation from uploaded docs</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-slate-800">Mains answer writing</td>
                    <td className="p-4 text-slate-600">Evaluate answers against studied content</td>
                    <td className="p-4 text-emerald-600 font-bold bg-indigo-50/30">AI Mains answer evaluation engine</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-slate-800">Concept mastery</td>
                    <td className="p-4 text-slate-600">Link related topics across GS papers</td>
                    <td className="p-4 text-emerald-600 font-bold bg-indigo-50/30">Cross-topic concept linking</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <ul className="space-y-3 mb-6 not-prose">
              {[
                "Upload notes in multiple formats and receive instant syllabus-mapped classification.",
                "Generate MCQs directly from your own study material for personalised Prelims practice.",
                "Receive Mains answer feedback that references your uploaded content, not only generic standards.",
                "Access cross-topic links that connect current affairs to static GS syllabus points automatically."
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="text-slate-700 font-medium">{item}</span>
                </li>
              ))}
            </ul>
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
                  What does UPSC document management AI actually do differently from cloud storage?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  It classifies, tags, and retrieves documents using UPSC syllabus logic rather than simple folder hierarchies, and actively uses your content for MCQ generation and answer evaluation.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Can I upload my own handwritten or scanned notes to an AI document management platform?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Advanced platforms, including Prepassist, support multi-format uploads, though OCR accuracy on handwritten scans varies and typed or PDF notes typically yield better AI classification results.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Is UPSC document management AI useful for both Prelims and Mains preparation?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Yes; the same organised document base supports Prelims through MCQ generation and Mains through answer evaluation, making it a single system for the entire exam cycle.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  How is Prepassist different from a general AI chatbot for UPSC preparation?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Prepassist is built around the UPSC syllabus architecture, so its document tagging, MCQ generation, and answer evaluation are all calibrated to Civil Services exam requirements rather than generic academic content.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Does using an AI document management platform replace standard UPSC reference books?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  No; AI document management organises and activates the material you already study, but standard references, NCERTs, and human mentorship remain essential components of a complete preparation strategy.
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
              Organise every UPSC document with intelligent AI.
            </h2>
            <p className="text-slate-300 text-lg mb-8 max-w-2xl mx-auto relative z-10 font-medium">
              Turn your collection of notes into an active revision engine with syllabus tagging, semantic search, and AI evaluation.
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

