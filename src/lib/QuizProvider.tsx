"use client";

import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { questions, calculateResults, QuizResult } from './questions';

interface QuizState {
  currentQuestion: number;
  answers: Record<number, number>;
  isComplete: boolean;
  results: QuizResult | null;
}

interface QuizContextType extends QuizState {
  answerQuestion: (questionId: number, score: number) => void;
  goNext: () => void;
  goBack: () => void;
  resetQuiz: () => void;
  totalQuestions: number;
  progress: number;
}

const QuizContext = createContext<QuizContextType | null>(null);

export function QuizProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<QuizState>({
    currentQuestion: 0,
    answers: {},
    isComplete: false,
    results: null,
  });

  const answerQuestion = useCallback((questionId: number, score: number) => {
    setState(prev => ({
      ...prev,
      answers: { ...prev.answers, [questionId]: score },
    }));
  }, []);

  const goNext = useCallback(() => {
    setState(prev => {
      const nextIndex = prev.currentQuestion + 1;
      if (nextIndex >= questions.length) {
        const results = calculateResults(prev.answers);
        return { ...prev, isComplete: true, results };
      }
      return { ...prev, currentQuestion: nextIndex };
    });
  }, []);

  const goBack = useCallback(() => {
    setState(prev => {
      if (prev.currentQuestion === 0) return prev;
      return { ...prev, currentQuestion: prev.currentQuestion - 1, isComplete: false, results: null };
    });
  }, []);

  const resetQuiz = useCallback(() => {
    setState({
      currentQuestion: 0,
      answers: {},
      isComplete: false,
      results: null,
    });
  }, []);

  const progress = Object.keys(state.answers).length / questions.length;

  return (
    <QuizContext.Provider
      value={{
        ...state,
        answerQuestion,
        goNext,
        goBack,
        resetQuiz,
        totalQuestions: questions.length,
        progress,
      }}
    >
      {children}
    </QuizContext.Provider>
  );
}

export function useQuiz() {
  const context = useContext(QuizContext);
  if (!context) throw new Error('useQuiz must be used within a QuizProvider');
  return context;
}