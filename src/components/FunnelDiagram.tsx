"use client";

import { stageLabels, stageFixes } from "@/lib/questions";

interface FunnelDiagramProps {
  stages: {
    stage: "awareness" | "interest" | "proposal" | "close" | "retention";
    label: string;
    score: number;
    color: "red" | "yellow" | "green";
  }[];
  biggestLeak: string;
}

export function FunnelDiagram({ stages, biggestLeak }: FunnelDiagramProps) {
  return (
    <div className="space-y-3">
      {stages.map((stage, index) => {
        const width = 50 + index * 10;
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
        const isLeak = stage.stage === biggestLeak;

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
              <span className="font-bold text-slate-900">{stage.score}/5</span>
            </div>
            <div
              className={`relative rounded-xl border-2 overflow-hidden ${lightBgColor}`}
              style={{ margin: "0 auto", maxWidth: `${width + 30}%` }}
            >
              <div
                className={`h-10 ${bgColor} rounded-lg transition-all duration-1000 ease-out`}
                style={{ width: `${barWidth}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}