'use client';

import { questions } from '@/data/questions';

interface Props {
  current: number;
}

export default function ProgressDots({ current }: Props) {
  return (
    <div style={{
      display: 'flex',
      gap: '10px',
      justifyContent: 'center',
      padding: '20px 0 4px',
      position: 'relative',
      zIndex: 1,
    }}>
      {questions.map((_, i) => {
        const isActive = i === current;
        const isCompleted = i < current;

        return (
          <div
            key={i}
            style={{
              width: isActive ? '28px' : '10px',
              height: '10px',
              borderRadius: 'var(--radius-full)',
              background: isActive
                ? 'var(--color-brand-coffee)'
                : isCompleted
                  ? 'var(--color-brand-pink)'
                  : 'var(--color-brand-cream)',
              border: '2px solid var(--color-border)',
              transition: 'all 0.3s ease',
            }}
          />
        );
      })}
    </div>
  );
}
