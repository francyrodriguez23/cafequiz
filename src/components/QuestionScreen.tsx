'use client';

import { Question } from '@/types';
import ProgressDots from './ProgressDots';
import OptionCard from './OptionCard';
import KawaiiDecorations from './KawaiiDecorations';

interface Props {
  question: Question;
  questionIndex: number;
  totalQuestions: number;
  selectedAnswer: string | undefined;
  onSelect: (optionId: string) => void;
  onNext: () => void;
  onBack: () => void;
  isLast: boolean;
}

export default function QuestionScreen({
  question,
  questionIndex,
  selectedAnswer,
  onSelect,
  onNext,
  onBack,
  isLast,
}: Props) {
  return (
    <div
      key={question.id}
      style={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        background: 'var(--color-bg)',
        animation: 'fadeIn 0.4s ease',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <KawaiiDecorations variant="quiz" />

      {/* Progress */}
      <ProgressDots current={questionIndex} />

      {/* Content */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: '20px 24px 32px',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {/* Title */}
        <h2
          style={{
            fontSize: 'var(--text-2xl)',
            fontWeight: 700,
            color: 'var(--color-text-primary)',
            textAlign: 'center',
            marginBottom: '6px',
            marginTop: '16px',
          }}
        >
          {question.title}
        </h2>

        {/* Subtitle */}
        <p
          style={{
            fontSize: 'var(--text-base)',
            fontWeight: 500,
            color: 'var(--color-text-muted)',
            textAlign: 'center',
            marginBottom: '28px',
          }}
        >
          {question.subtitle}
        </p>

        {/* Options grid */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '14px',
            justifyContent: 'center',
            width: '100%',
            maxWidth: '360px',
            marginBottom: '32px',
          }}
        >
          {question.options.map((option, i) => (
            <OptionCard
              key={option.id}
              option={option}
              cardColor={question.cardColors[i]}
              selected={selectedAnswer === option.id}
              index={i}
              onSelect={onSelect}
            />
          ))}
        </div>

        {/* Navigation */}
        <div
          style={{
            display: 'flex',
            gap: '14px',
            alignItems: 'center',
            marginTop: 'auto',
            paddingTop: '16px',
          }}
        >
          {questionIndex > 0 && (
            <button
              className="sticker-btn-outline"
              onClick={onBack}
              style={{
                background: 'var(--color-bg-white)',
                color: 'var(--color-text-primary)',
                fontWeight: 600,
                fontSize: 'var(--text-base)',
                border: '2px solid var(--color-border)',
                borderRadius: 'var(--radius-full)',
                padding: '10px 24px',
                boxShadow: '3px 3px 0 #2D2D2D',
                cursor: 'pointer',
              }}
            >
              Atras
            </button>
          )}

          <button
            className={selectedAnswer ? 'sticker-btn' : ''}
            onClick={onNext}
            disabled={!selectedAnswer}
            style={{
              background: selectedAnswer
                ? 'var(--color-brand-coffee)'
                : '#E0D5C8',
              color: selectedAnswer
                ? 'var(--color-text-white)'
                : 'var(--color-text-disabled)',
              fontWeight: 700,
              fontSize: 'var(--text-lg)',
              border: selectedAnswer
                ? '2.5px solid var(--color-border)'
                : '2px solid #C4B09A',
              borderRadius: 'var(--radius-full)',
              padding: '14px 40px',
              boxShadow: selectedAnswer ? 'var(--shadow-button)' : '2px 2px 0 #C4B09A',
              cursor: selectedAnswer ? 'pointer' : 'default',
              transition: 'all 0.2s ease',
            }}
          >
            {isLast ? 'Ver mi cafe' : 'Siguiente'}
          </button>
        </div>
      </div>
    </div>
  );
}
