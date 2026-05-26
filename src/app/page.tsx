import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-blue-50">
      {/* Hero Section */}
      <div className="max-w-4xl mx-auto px-6 pt-20 pb-16">
        {/* Logo */}
        <div className="flex items-center justify-center mb-12">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center shadow-lg">
              <svg
                className="w-7 h-7 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                />
              </svg>
            </div>
            <span className="text-2xl font-bold text-slate-900">LeakFinder</span>
          </div>
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-6xl font-extrabold text-center text-slate-900 leading-tight mb-6">
          Find Your Funnel&apos;s Biggest Leak{" "}
          <span className="text-blue-500">in 5 Minutes</span>
        </h1>

        {/* Subheadline */}
        <p className="text-xl md:text-2xl text-center text-slate-600 mb-10 max-w-2xl mx-auto">
          Answer 10 questions. Get a visual showing exactly where you&apos;re
          losing money. No signup required.
        </p>

        {/* Social Proof */}
        <p className="text-center text-slate-500 mb-8 text-sm">
          🔍 160+ entrepreneurs already know they have a leaking bucket problem.
          Do you?
        </p>

        {/* CTA */}
        <div className="flex justify-center mb-16">
          <Link
            href="/quiz"
            className="inline-flex items-center gap-2 bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white text-lg font-semibold px-10 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5"
          >
            Start Your Free Checkup
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </Link>
        </div>

        {/* How It Works */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
              <span className="text-2xl">📝</span>
            </div>
            <h3 className="font-bold text-slate-900 text-lg mb-2">
              Answer 10 Questions
            </h3>
            <p className="text-slate-600 text-sm">
              Rate your funnel across 5 stages: Awareness, Interest, Proposal,
              Close, and Retention.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
              <span className="text-2xl">📊</span>
            </div>
            <h3 className="font-bold text-slate-900 text-lg mb-2">
              See Your Funnel
            </h3>
            <p className="text-slate-600 text-sm">
              Get a visual funnel diagram showing exactly which stages are
              leaking and which are flowing.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mb-4">
              <span className="text-2xl">🔧</span>
            </div>
            <h3 className="font-bold text-slate-900 text-lg mb-2">
              Get Your Fix
            </h3>
            <p className="text-slate-600 text-sm">
              Receive one actionable fix for your biggest leak — something you
              can do this week.
            </p>
          </div>
        </div>

        {/* Funnel Stages Preview */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 mb-16">
          <h2 className="text-2xl font-bold text-slate-900 text-center mb-8">
            We Check 5 Critical Funnel Stages
          </h2>
          <div className="space-y-4">
            {[
              {
                icon: "👁️",
                stage: "Awareness",
                desc: "How easily do new prospects find you?",
                color: "bg-blue-100 text-blue-700",
              },
              {
                icon: "🤔",
                stage: "Interest",
                desc: "Do visitors engage or bounce?",
                color: "bg-purple-100 text-purple-700",
              },
              {
                icon: "📋",
                stage: "Proposal",
                desc: "Do you convert interest into opportunities?",
                color: "bg-amber-100 text-amber-700",
              },
              {
                icon: "✅",
                stage: "Close",
                desc: "How many proposals become paying clients?",
                color: "bg-green-100 text-green-700",
              },
              {
                icon: "🔁",
                stage: "Retention",
                desc: "Do clients come back and refer others?",
                color: "bg-rose-100 text-rose-700",
              },
            ].map((item) => (
              <div
                key={item.stage}
                className="flex items-center gap-4 p-4 rounded-xl bg-slate-50"
              >
                <span className="text-2xl">{item.icon}</span>
                <div className="flex-1">
                  <h4 className="font-semibold text-slate-900">{item.stage}</h4>
                  <p className="text-sm text-slate-600">{item.desc}</p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${item.color}`}
                >
                  2 questions
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-slate-900 text-center mb-8">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4 max-w-2xl mx-auto">
            {[
              {
                q: "Is this really free?",
                a: "Yes, 100% free. No signup, no credit card, no catch. We believe every solo business deserves to know where their funnel is leaking.",
              },
              {
                q: "Do you store my answers?",
                a: "No. All quiz logic runs in your browser. Your results are computed on your device and never sent to any server. You can optionally share your email for a follow-up, but that's entirely optional.",
              },
              {
                q: "How accurate is this?",
                a: "This is a diagnostic snapshot, not a scientific analysis. But it'll point you in the right direction — most solopreneurs already sense their biggest leak, and this confirms it with a clear visual.",
              },
              {
                q: "What do I do with the results?",
                a: "We give you a one-sentence fix for your biggest leak — something you can act on this week. Plus a link to a deeper resource if you want to go further.",
              },
            ].map((faq) => (
              <details
                key={faq.q}
                className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 group"
              >
                <summary className="font-semibold text-slate-900 cursor-pointer list-none flex items-center justify-between">
                  {faq.q}
                  <svg
                    className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </summary>
                <p className="mt-3 text-slate-600 text-sm">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center py-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            Ready to Find Your Leak?
          </h2>
          <p className="text-slate-600 mb-8">
            It takes less than 5 minutes. No signup required.
          </p>
          <Link
            href="/quiz"
            className="inline-flex items-center gap-2 bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white text-lg font-semibold px-10 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5"
          >
            Start Your Free Checkup
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </Link>
        </div>

        {/* Footer */}
        <footer className="border-t border-slate-200 pt-8 mt-8 text-center text-sm text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} LeakFinder. Free funnel diagnostic
            for solo businesses.
          </p>
          <p className="mt-1">
            Your answers stay in your browser. We never store your data.
          </p>
        </footer>
      </div>
    </main>
  );
}