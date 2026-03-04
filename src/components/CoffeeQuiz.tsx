'use client';

import { useState, useCallback } from 'react';
import { QuizState, ScreenType, CoffeeId } from '@/types';
import { questions } from '@/data/questions';
import { coffees } from '@/data/coffees';
import { calculateResult } from '@/lib/calculateResult';
import WelcomeScreen from './WelcomeScreen';
import QuestionScreen from './QuestionScreen';
import ResultScreen from './ResultScreen';

export default function CoffeeQuiz() {
  const [state, setState] = useState<QuizState>({
    screen: 'welcome',
    currentQuestion: 0,
    answers: {},
    result: null,
  });

  const handleStart = useCallback(() => {
    setState((prev) => ({ ...prev, screen: 'quiz', currentQuestion: 0 }));
  }, []);

  const handleSelect = useCallback((optionId: string) => {
    setState((prev) => ({
      ...prev,
      answers: { ...prev.answers, [prev.currentQuestion]: optionId },
    }));
  }, []);

  const handleNext = useCallback(() => {
    setState((prev) => {
      if (prev.currentQuestion < questions.length - 1) {
        return { ...prev, currentQuestion: prev.currentQuestion + 1 };
      }
      // Last question → calculate result
      const resultId = calculateResult(prev.answers);
      return { ...prev, screen: 'result', result: resultId };
    });
  }, []);

  const handleBack = useCallback(() => {
    setState((prev) => ({
      ...prev,
      currentQuestion: Math.max(0, prev.currentQuestion - 1),
    }));
  }, []);

  const handleRestart = useCallback(() => {
    setState({
      screen: 'welcome',
      currentQuestion: 0,
      answers: {},
      result: null,
    });
  }, []);

  if (state.screen === 'welcome') {
    return <WelcomeScreen onStart={handleStart} />;
  }

  if (state.screen === 'quiz') {
    const question = questions[state.currentQuestion];
    return (
      <QuestionScreen
        question={question}
        questionIndex={state.currentQuestion}
        totalQuestions={questions.length}
        selectedAnswer={state.answers[state.currentQuestion]}
        onSelect={handleSelect}
        onNext={handleNext}
        onBack={handleBack}
        isLast={state.currentQuestion === questions.length - 1}
      />
    );
  }

  if (state.screen === 'result' && state.result) {
    return (
      <ResultScreen
        coffee={coffees[state.result]}
        onRestart={handleRestart}
      />
    );
  }

  return null;
}
