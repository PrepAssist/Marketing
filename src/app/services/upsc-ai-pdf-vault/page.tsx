import { Metadata } from "next";
import { CheckCircle2, Sparkles } from "lucide-react";
import Link from "next/link";
import Header from "@/components/Header";
import { servicesMetadata } from "@/lib/constants/servicesMetadata";

const SLUG = 'upsc-ai-pdf-vault';
const metadataInfo = servicesMetadata[SLUG];

export const metadata: Metadata = {
  title: metadataInfo?.metaTitle || 'UPSC AI PDF Vault | Searchable Across Everything You Add',
  description: metadataInfo?.metaDescription || '',
};

export default function UPSCAIPDFVaultPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-500/20">
      <Header />

      <main className="pt-24 pb-16 px-6 max-w-4xl mx-auto relative z-10">

        {/* Hero Section */}
        <div className="mb-16 animate-mobile-enter" style={{ animationDelay: "100ms" }}>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 mb-6 leading-tight">
            UPSC AI PDF vault: The Smarter Way to Store, Search, and Study Your Entire Material Library
          </h1>
          <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed mb-8">
            Most UPSC aspirants own hundreds of PDFs but cannot locate the right file when revision demands it. A UPSC AI PDF vault solves this by combining intelligent storage, semantic search, and active learning tools inside one platform, turning a passive document library into a dynamic study engine. Explore our{" "}
            <Link 
              href="/services" 
              className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
            >
              services
            </Link>{" "}
            to see how this works in practice.
          </p>
        </div>

        {/* Main Content Article */}
        <article className="prose prose-slate prose-lg max-w-none prose-headings:font-black prose-headings:tracking-tight prose-a:text-indigo-600 hover:prose-a:text-indigo-800 animate-mobile-enter" style={{ animationDelay: "200ms" }}>

          {/* Section 1 */}
          <section>
            <h3 className="text-2xl font-black text-slate-900 mb-4">
              What a UPSC AI PDF Vault Actually Does Differently
            </h3>

            <h4 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              Beyond Simple File Storage
            </h4>
            <p className="mb-4 text-slate-600 leading-relaxed">
              A conventional folder system stores files by name; an AI PDF vault indexes them by meaning. When you search &ldquo;federalism and cooperative governance,&rdquo; the vault surfaces relevant passages from multiple documents simultaneously, not just files with those exact words in the title. This semantic retrieval capability is the core technical differentiator that separates AI-native vaults from Google Drive or Dropbox folders used by most aspirants today.
            </p>

            <h4 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              Active Knowledge Extraction vs. Passive Archiving
            </h4>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Platforms like Prepassist go further by letting aspirants convert uploaded PDFs into MCQs and structured revision notes directly within the platform, using the built-in{" "}
              <Link 
                href="/services/pdf-to-quiz-generator" 
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                PDF to Quiz Generator
              </Link>{" "}
              to activate recall from personal material. This transforms the vault from an archive into a practice environment, which matters because UPSC Prelims demands rapid recall, not just familiarity with stored text.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 2 */}
          <section>
            <h3 className="text-2xl font-black text-slate-900 mb-4">
              Core Features to Evaluate in Any UPSC AI PDF Vault
            </h3>

            <h4 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              The Feature Checklist That Separates Serious Tools from Basic Apps
            </h4>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Not every app that labels itself an AI PDF vault delivers the same depth. Before committing to a platform, evaluate it against a concrete feature matrix rather than marketing copy. The table below maps the key capabilities aspirants should inspect:
            </p>

            {/* Table 1: Feature Matrix */}
            <div className="not-prose overflow-x-auto bg-white rounded-2xl border border-slate-200 mb-8 shadow-sm">
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead>
                  <tr className="bg-slate-50 text-slate-900 border-b border-slate-200">
                    <th className="p-4 font-bold text-sm">Feature</th>
                    <th className="p-4 font-bold text-sm">Basic PDF App</th>
                    <th className="p-4 font-bold text-sm text-indigo-700 bg-indigo-50/50">AI PDF Vault (e.g., Prepassist)</th>
                  </tr>
                </thead>
                <tbody className="text-sm divide-y divide-slate-100">
                  <tr>
                    <td className="p-4 font-semibold text-slate-800">Semantic search across documents</td>
                    <td className="p-4 text-slate-400">No</td>
                    <td className="p-4 text-emerald-600 font-bold bg-indigo-50/30">Yes</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-slate-800">Auto MCQ generation from PDFs</td>
                    <td className="p-4 text-slate-400">No</td>
                    <td className="p-4 text-emerald-600 font-bold bg-indigo-50/30">Yes</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-slate-800">Mains answer evaluation</td>
                    <td className="p-4 text-slate-400">No</td>
                    <td className="p-4 text-emerald-600 font-bold bg-indigo-50/30">Yes</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-slate-800">Syllabus-mapped tagging</td>
                    <td className="p-4 text-slate-500">Manual only</td>
                    <td className="p-4 text-emerald-600 font-bold bg-indigo-50/30">AI-assisted</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-slate-800">Cross-document concept linking</td>
                    <td className="p-4 text-slate-400">No</td>
                    <td className="p-4 text-emerald-600 font-bold bg-indigo-50/30">Yes</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-slate-800">Current affairs integration</td>
                    <td className="p-4 text-slate-400">No</td>
                    <td className="p-4 text-emerald-600 font-bold bg-indigo-50/30">Yes</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h4 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              Why Syllabus Mapping Is Non-Negotiable
            </h4>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The UPSC Civil Services syllabus spans GS Paper 1 through GS Paper 4, Essay, and optional subjects, creating a multi-layered content architecture that generic storage tools cannot handle intelligently. A vault that maps uploaded PDFs to specific syllabus topics lets aspirants identify coverage gaps before the exam rather than discovering them during revision. Prepassist applies this mapping layer automatically, so every uploaded document is anchored to a GS topic rather than floating as an unnamed file. For more information, explore the{" "}
              <Link 
                href="/blog" 
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                PrepAssist Insights
              </Link>.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 3 */}
          <section>
            <h3 className="text-2xl font-black text-slate-900 mb-4">
              How to Build Your UPSC AI PDF Vault Workflow in 2026
            </h3>

            <h4 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              A Step-by-Step Setup Process That Works
            </h4>
            <p className="mb-4 text-slate-600 leading-relaxed">
              Setting up an effective vault is not a one-time upload task; it requires a deliberate intake process that ensures every document is searchable and actionable from day one. Follow this sequence to avoid the disorganised library problem that plagues most aspirants:
            </p>
            <ol className="space-y-3 mb-6 not-prose list-none">
              {[
                "Audit your existing PDFs and categorise them by GS paper and subject before uploading.",
                "Upload documents in batches aligned to the UPSC syllabus structure, not by source or date.",
                "Use the platform's AI tagging feature to assign syllabus topics to each document immediately after upload.",
                "Generate at least 10 MCQs from each major document to activate active recall from the start.",
                "Schedule weekly vault reviews to add new current affairs PDFs and retire outdated material."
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
              Integrating Current Affairs PDFs Without Creating Clutter
            </h4>
            <p className="mb-6 text-slate-600 leading-relaxed">
              Current affairs is the fastest-growing segment of any aspirant&apos;s PDF library, with monthly compilations from sources like PIB, PRS Legislative Research, and newspaper editorials adding dozens of files every cycle. Without a structured intake rule, these files pile up and become unsearchable within weeks. Prepassist&apos;s AI vault handles this by linking current affairs documents to static GS topics, so a PDF on the Digital India programme automatically surfaces when you search for governance or e-governance concepts. For deeper guidance on study strategies, visit{" "}
              <Link 
                href="/blog" 
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                PrepAssist Insights
              </Link>.
            </p>
          </section>

          <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 4 */}
          <section>
            <h3 className="text-2xl font-black text-slate-900 mb-4">
              Comparing UPSC AI PDF Vault Options: What the Market Offers in 2026
            </h3>

            <h4 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              Platform Landscape and Where Prepassist Fits
            </h4>
            <p className="mb-4 text-slate-600 leading-relaxed">
              The 2026 UPSC EdTech landscape includes general AI tools like ChatGPT and Gemini, exam-specific apps like PadhAI and ExamDay AI, and purpose-built platforms like Prepassist. General AI tools lack syllabus context and cannot store or retrieve your personal PDF library. Exam-specific apps often focus on content delivery rather than letting aspirants work with their own uploaded material. Prepassist occupies the specific niche of an AI vault that works with the aspirant&apos;s own documents, turning personal notes and downloaded PDFs into an interactive study system.
            </p>

            <h4 className="text-xl font-bold text-slate-900 mb-3 mt-6">
              Decision Criteria for Choosing the Right Vault
            </h4>
            <p className="mb-6 text-slate-600 leading-relaxed">
              The right vault depends on three practical factors: how much of your study material is self-curated versus platform-provided, whether you need Mains answer evaluation alongside PDF storage, and how frequently you add new current affairs material. Aspirants who rely heavily on self-made notes and downloaded government reports benefit most from a vault with strong upload and semantic search capabilities. Prepassist addresses all three criteria, and transparent{" "}
              <Link 
                href="/pricing" 
                className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2 font-semibold"
              >
                pricing
              </Link>{" "}
              ensures aspirants can plan their investment without surprises.
            </p>

            {/* Table 2: Comparison by Criteria */}
            <div className="not-prose overflow-x-auto bg-white rounded-2xl border border-slate-200 mb-8 shadow-sm">
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead>
                  <tr className="bg-slate-50 text-slate-900 border-b border-slate-200">
                    <th className="p-4 font-bold text-sm">Criteria</th>
                    <th className="p-4 font-bold text-sm">General AI Tools</th>
                    <th className="p-4 font-bold text-sm">Exam Apps</th>
                    <th className="p-4 font-bold text-sm text-indigo-700 bg-indigo-50/50">Prepassist</th>
                  </tr>
                </thead>
                <tbody className="text-sm divide-y divide-slate-100">
                  <tr>
                    <td className="p-4 font-semibold text-slate-800">Upload your own PDFs</td>
                    <td className="p-4 text-slate-500">Limited</td>
                    <td className="p-4 text-slate-400">Rarely</td>
                    <td className="p-4 text-emerald-600 font-bold bg-indigo-50/30">Yes</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-slate-800">UPSC syllabus context</td>
                    <td className="p-4 text-slate-400">No</td>
                    <td className="p-4 text-emerald-600 font-bold">Yes</td>
                    <td className="p-4 text-emerald-600 font-bold bg-indigo-50/30">Yes</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-slate-800">MCQ generation from uploads</td>
                    <td className="p-4 text-slate-500">Manual prompting</td>
                    <td className="p-4 text-slate-400">No</td>
                    <td className="p-4 text-emerald-600 font-bold bg-indigo-50/30">Yes</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-slate-800">Mains answer evaluation</td>
                    <td className="p-4 text-slate-500">Partial</td>
                    <td className="p-4 text-slate-600">Some</td>
                    <td className="p-4 text-emerald-600 font-bold bg-indigo-50/30">Yes</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <ul className="space-y-3 mb-6 not-prose">
              {[
                "Choose a vault that supports semantic search, not just filename search.",
                "Prioritise platforms that link PDFs to specific UPSC GS paper topics automatically.",
                "Verify that MCQ generation works on your uploaded content, not only on pre-loaded material.",
                "Confirm that Mains answer evaluation is available within the same platform to avoid tool-switching."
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
                  What is a UPSC AI PDF vault?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  It is an AI-powered platform that stores, indexes, and makes your UPSC study PDFs searchable by meaning, while also enabling active learning features like MCQ generation and concept linking.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  How is a UPSC AI PDF vault different from Google Drive?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Unlike Google Drive, an AI PDF vault understands the content inside your documents and retrieves relevant passages based on concepts, not just filenames or exact keyword matches.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Can I upload my own notes and PDFs to Prepassist?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Prepassist is designed to work with aspirants&apos; own uploaded material, converting personal notes and downloaded PDFs into MCQs and structured revision content.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  Is a UPSC AI PDF vault useful for Mains preparation?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Yes, because it allows aspirants to retrieve cross-topic content quickly and, on platforms like Prepassist, also evaluate Mains answers against the stored material.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-base">
                  How often should I update my UPSC AI PDF vault?
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  A weekly update cycle aligned to monthly current affairs compilations and new government reports is the most practical maintenance schedule for serious aspirants.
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
              Turn your entire PDF collection into an active study engine.
            </h2>
            <p className="text-slate-300 text-lg mb-8 max-w-2xl mx-auto relative z-10 font-medium">
              Store, search by meaning, and convert your study PDFs into practice questions and evaluated Mains answers with Prepassist.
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

