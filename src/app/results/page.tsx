"use client";

import { useQuiz } from "@/lib/QuizProvider";
import { stageLabels } from "@/lib/questions";
import Link from "next/link";
import { useState } from "react";

export default function ResultsPage() {
  const { results, resetQuiz } = useQuiz();
  const [email, setEmail] = useState("");
  const [emailSubmitted, setEmailSubmitted] = useState(false);
  const [emailError, setEmailError] = useState("");

  if (!results) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-slate-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">
            No results yet
          </h2>
          <p className="text-slate-600 mb-6">
            You need to complete the quiz first.
          </p>
          <Link
            href="/quiz"
            className="inline-flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl"
          >
            Take the Quiz
          </Link>
        </div>
      </main>
    );
  }

  const overallColor =
    results.overall <= 2.5
      ? "text-red-500"
      : results.overall <= 3.5
      ? "text-amber-500"
      : "text-green-500";

  const overallLabel =
    results.overall <= 2.5
      ? "Your Funnel Has Significant Leaks"
      : results.overall <= 3.5
      ? "Your Funnel Has Some Weak Spots"
      : "Your Funnel Is in Good Shape";

  const overallEmoji =
    results.overall <= 2.5 ? "🔴" : results.overall <= 3.5 ? "🟡" : "🟢";

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      setEmailError("Please enter a valid email address");
      return;
    }
    // Store locally only — no server call for MVP
    try {
      const leads = JSON.parse(localStorage.getItem("leakfinder_leads") || "[]");
      leads.push({ email, date: new Date().toISOString(), results });
      localStorage.setItem("leakfinder_leads", JSON.stringify(leads));
      setEmailSubmitted(true);
      setEmailError("");
    } catch {
      setEmailError("Something went wrong. Please try again.");
    }
  };

  const handleShare = () => {
    const text = `🔍 I just found my funnel's biggest leak with LeakFinder!\n\nBiggest leak: ${results.biggestLeakLabel}\nOverall score: ${results.overall}/5\n\nTake the free 5-minute quiz: https://leakfinder.app`;
    if (navigator.share) {
      navigator.share({ title: "LeakFinder Results", text });
    } else {
      navigator.clipboard.writeText(text);
      alert("Results copied to clipboard!");
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-blue-50">
      <div className="max-w-3xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
              <svg
                className="w-4 h-4 text-white"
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
            <span className="font-bold text-slate-900">LeakFinder</span>
          </div>
          <button
            onClick={resetQuiz}
            className="text-sm text-slate-500 hover:text-slate-700 transition-colors"
          >
            Retake Quiz
          </button>
        </div>

        {/* Overall Score */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 mb-8 text-center">
          <div className="text-5xl mb-3">{overallEmoji}</div>
          <h1 className={`text-3xl font-extrabold mb-2 ${overallColor}`}>
            {overallLabel}
          </h1>
          <p className="text-slate-600 mb-4">
            Overall Funnel Health Score:{" "}
            <span className={`font-bold text-2xl ${overallColor}`}>
              {results.overall}
            </span>
            <span className="text-slate-400">/5</span>
          </p>
        </div>

        {/* Visual Funnel Diagram */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 mb-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-6 text-center">
            Your Funnel Diagram
          </h2>
          <div className="space-y-3">
            {results.stages.map((stage, index) => {
              const width = 50 + (index * 10); // Visual funnel narrowing effect
              const barWidth = (stage.score / 5) * 100;
              const bgColor =
                stage.color === "red"
                  ? "bg-red-500"
                  : stage.color === "yellow"
                  ? "bg-amber-400"
                  : "bg-green-500";
              const lightBgColor =
                stage.color === "red"
                  ? "bg-red-50 border-red-200"
                  : stage.color === "yellow"
                  ? "bg-amber-50 border-amber-200"
                  : "bg-green-50 border-green-200";
              const isLeak = stage.stage === results.biggestLeak;

              return (
                <div key={stage.stage} className="group">
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-slate-900">
                        {stage.label}
                      </span>
                      {isLeak && (
                        <span className="px-2 py-0.5 bg-red-100 text-red-700 text-xs font-bold rounded-full animate-pulse">
                          🔻 Biggest Leak
                        </span>
                      )}
                    </div>
                    <span className="font-bold text-slate-900">
                      {stage.score}/5
                    </span>
                  </div>
                  <div
                    className={`relative rounded-xl border-2 overflow-hidden ${lightBgColor}`}
                    style={{ margin: "0 auto", maxWidth: `${width + 30}%` }}
                  >
                    <div
                      className={`h-10 ${bgColor} rounded-lg transition-all duration-1000 ease-out`}
                      style={{
                        width: `${barWidth}%`,
                        animation: "grow 1s ease-out",
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
          <style jsx>{`
            @keyframes grow {
              from {
                width: 0%;
              }
              to {
                width: var(--target-width);
              }
            }
          `}</style>
        </div>

        {/* Biggest Leak Fix */}
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-lg p-8 mb-8 text-white">
          <div className="flex items-start gap-4">
            <div className="text-4xl">🔧</div>
            <div>
              <h2 className="text-xl font-bold mb-2">
                Your Biggest Leak: {results.biggestLeakLabel}
              </h2>
              <p className="text-blue-100 text-lg leading-relaxed mb-4">
                {results.biggestLeakFix}
              </p>
              <a
                href={results.biggestLeakResource}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-blue-600 font-semibold px-6 py-2.5 rounded-xl hover:bg-blue-50 transition-colors"
              >
                Learn More About Fixing {results.biggestLeakLabel}
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Stage Breakdown */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 mb-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">
            Stage-by-Stage Breakdown
          </h2>
          <div className="space-y-4">
            {results.stages.map((stage) => {
              const emoji =
                stage.color === "red"
                  ? "🔴"
                  : stage.color === "yellow"
                  ? "🟡"
                  : "🟢";
              const statusText =
                stage.color === "red"
                  ? "Leaking"
                  : stage.color === "yellow"
                  ? "Dripping"
                  : "Flowing";
              const borderColor =
                stage.color === "red"
                  ? "border-red-200 bg-red-50"
                  : stage.color === "yellow"
                  ? "border-amber-200 bg-amber-50"
                  : "border-green-200 bg-green-50";
              return (
                <div
                  key={stage.stage}
                  className={`rounded-xl border-2 p-5 ${borderColor}`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{emoji}</span>
                      <span className="font-bold text-slate-900 text-lg">
                        {stage.label}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900 text-xl">
                        {stage.score}
                      </span>
                      <span className="text-slate-400">/5</span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                          stage.color === "red"
                            ? "bg-red-100 text-red-700"
                            : stage.color === "yellow"
                            ? "bg-amber-100 text-amber-700"
                            : "bg-green-100 text-green-700"
                        }`}
                      >
                        {statusText}
                      </span>
                    </div>
                  </div>
                  <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        stage.color === "red"
                          ? "bg-red-500"
                          : stage.color === "yellow"
                          ? "bg-amber-400"
                          : "bg-green-500"
                      }`}
                      style={{
                        width: `${(stage.score / 5) * 100}%`,
                        transition: "width 1s ease-out",
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Email Capture */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 mb-8">
          <div className="text-center">
            <div className="text-4xl mb-3">📬</div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">
              Get Your 30-Day Funnel Fix Plan
            </h2>
            <p className="text-slate-600 mb-6">
              We&apos;ll send you a personalized week-by-week plan to fix your
              funnel leaks. No spam, just actionable steps.
            </p>
            {emailSubmitted ? (
              <div className="bg-green-50 border border-green-200 rounded-xl p-6">
                <div className="text-3xl mb-2">✅</div>
                <p className="text-green-700 font-semibold text-lg">
                  You&apos;re in! Check your inbox soon.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleEmailSubmit}
                className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setEmailError("");
                  }}
                  placeholder="you@example.com"
                  className="flex-1 px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none text-slate-900"
                />
                <button
                  type="submit"
                  className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
                >
                  Send My Plan
                </button>
              </form>
            )}
            {emailError && (
              <p className="text-red-500 text-sm mt-2">{emailError}</p>
            )}
            <p className="text-xs text-slate-400 mt-3">
              Optional. Your email stays private. We never share it.
            </p>
          </div>
        </div>

        {/* Share Results */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 mb-8">
          <div className="text-center">
            <h2 className="text-xl font-bold text-slate-900 mb-3">
              Share Your Results
            </h2>
            <p className="text-slate-600 mb-4">
              Help other solopreneurs find their leaks too.
            </p>
            <button
              onClick={handleShare}
              className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
            >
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
                  d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
                />
              </svg>
              Share Results
            </button>
          </div>
        </div>

        {/* Retake */}
        <div className="text-center py-6">
          <button
            onClick={() => {
              resetQuiz();
              window.location.href = "/quiz";
            }}
            className="text-blue-500 hover:text-blue-600 font-medium transition-colors"
          >
            Retake the Quiz →
          </button>
        </div>

        {/* Footer */}
        <footer className="border-t border-slate-200 pt-6 mt-4 text-center text-sm text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} LeakFinder. Free funnel diagnostic
            for solo businesses.
          </p>
        </footer>
      </div>
    </main>
  );
}