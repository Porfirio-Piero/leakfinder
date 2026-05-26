import { QuizProvider } from "@/lib/QuizProvider";

export default function ResultsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <QuizProvider>{children}</QuizProvider>;
}