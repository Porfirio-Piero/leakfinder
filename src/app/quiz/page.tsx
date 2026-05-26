"use client";

import { useQuiz } from "@/lib/QuizProvider";
import { questions } from "@/lib/questions";
import Link from "next/link";
import { useEffect, useRef } from "react";

export default function QuizPage() {
  const {
    currentQuestion,
    answers,
    answerQuestion,
    goNext,
    goBack,
    progress,
    totalQuestions,
  } = useQuiz();

  const question = questions[currentQuestion];
  const selectedAnswer = answers[question.id];
  const topRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    topRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [currentQuestion]);

  // Stage colors for visual progression
  const stageColors: Record<string, string> = {
    awareness: "bg-blue-500",
    interest: "bg-purple-500",
    proposal: "bg-amber-500",
    close: "bg-green-500",
    retention: "bg-rose-500",
  };

  const stageBgColors: Record<string, string> = {
    awareness: "bg-blue-50 border-blue-200",
    interest: "bg-purple-50 border-purple-200",
    proposal: "bg-amber-50 border-amber-200",
    close: "bg-green-50 border-green-200",
    retention: "bg-rose-50 border-rose-200",
  };

  const stageTextColors: Record<string, string> = {
    awareness: "text-blue-700",
    interest: "text-purple-700",
    proposal: "text-amber-700",
    close: "text-green-700",
    retention: "text-rose-700",
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-blue-50">
      <div ref={topRef} />
      <div className="max-w-2xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Link
            href="/"
            className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors"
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
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Back
          </Link>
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
          <div className="text-sm text-slate-500 font-medium">
            {currentQuestion + 1}/{totalQuestions}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between mb-2">
            <span className="text-sm font-medium text-slate-600">
              {Math.round(progress * 100)}% complete
            </span>
            <span className="text-sm text-slate-400">
              ~{Math.max(1, Math.ceil((1 - progress) * 5))} min left
            </span>
          </div>
          <div className="h-3 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-blue-400 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progress * 100}%` }}
            />
          </div>
        </div>

        {/* Stage Indicator */}
        <div className={`rounded-xl p-3 mb-6 border ${stageBgColors[question.stage]}`}>
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${stageColors[question.stage]}`} />
            <span className={`text-sm font-semibold ${stageTextColors[question.stage]}`}>
              {question.stageLabel} Stage — Question {currentQuestion % 2 + 1} of 2
            </span>
          </div>
        </div>

        {/* Question */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 mb-6">
          <h2 className="text-xl md:text-2xl font-bold text-slate-900 mb-6">
            {question.question}
          </h2>

          {/* Options */}
          <div className="space-y-3">
            {question.options.map((option) => {
              const isSelected = selectedAnswer === option.score;
              return (
                <button
                  key={option.score}
                  onClick={() => answerQuestion(question.id, option.score)}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 ${
                    isSelected
                      ? "border-blue-500 bg-blue-50 text-blue-900 shadow-sm"
                      : "border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                        isSelected
                          ? "border-blue-500 bg-blue-500"
                          : "border-slate-300"
                      }`}
                    >
                      {isSelected && (
                        <svg
                          className="w-3.5 h-3.5 text-white"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={3}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      )}
                    </div>
                    <span className="font-medium">{option.label}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center">
          {currentQuestion > 0 ? (
            <button
              onClick={goBack}
              className="flex items-center gap-2 text-slate-600 hover:text-slate-900 font-medium transition-colors"
            >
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
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              Previous
            </button>
          ) : (
            <div />
          )}

          {selectedAnswer !== undefined ? (
            <button
              onClick={goNext}
              className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white font-semibold px-8 py-3 rounded-xl shadow-md hover:shadow-lg transition-all duration-200"
            >
              {currentQuestion < totalQuestions - 1 ? "Next" : "See Results"}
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
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          ) : (
            <p className="text-sm text-slate-400 italic">
              Select an answer to continue
            </p>
          )}
        </div>

        {/* Stage Progress Dots */}
        <div className="flex justify-center gap-3 mt-8">
          {["awareness", "interest", "proposal", "close", "retention"].map(
            (stage, i) => {
              const stageQuestions = questions.filter(
                (q) => q.stage === stage
              );
              const answered = stageQuestions.filter(
                (q) => answers[q.id] !== undefined
              );
              const isComplete = answered.length === stageQuestions.length;
              const isCurrent = question.stage === stage;

              return (
                <div
                  key={stage}
                  className={`w-3 h-3 rounded-full transition-all ${
                    isComplete
                      ? stageColors[stage]
                      : isCurrent
                      ? "ring-2 ring-blue-300 bg-white"
                      : "bg-slate-200"
                  }`}
                  title={stage.charAt(0).toUpperCase() + stage.slice(1)}
                />
              );
            }
          )}
        </div>
      </div>
    </main>
  );
}