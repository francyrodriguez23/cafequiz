'use client';

import { Coffee } from '@/types';
import { illustrationImages, illustrationComponents } from '@/illustrations';
import KawaiiDecorations from './KawaiiDecorations';
import { HandDrawnHeart, HandDrawnStar, HandDrawnCoffeeBean, HandDrawnSparkle, HandDrawnLeaf } from './HandDrawnIcons';
import Image from 'next/image';

interface Props {
  coffee: Coffee;
  onRestart: () => void;
}

const confettiIcons = [
  { Component: HandDrawnHeart, props: { size: 12, color: '#FFD1DC' } },
  { Component: HandDrawnStar, props: { size: 11, color: '#FFF5E1' } },
  { Component: HandDrawnCoffeeBean, props: { size: 10, color: '#6F4E37' } },
  { Component: HandDrawnSparkle, props: { size: 10, color: '#E1BEE7' } },
  { Component: HandDrawnLeaf, props: { size: 11, color: '#C8E6C9' } },
  { Component: HandDrawnHeart, props: { size: 10, color: '#FFD1DC' } },
  { Component: HandDrawnStar, props: { size: 12, color: '#FFE0B2' } },
  { Component: HandDrawnCoffeeBean, props: { size: 11, color: '#A67B5B' } },
  { Component: HandDrawnSparkle, props: { size: 9, color: '#BBDEFB' } },
  { Component: HandDrawnLeaf, props: { size: 10, color: '#C8E6C9' } },
];

export default function ResultScreen({ coffee, onRestart }: Props) {
  const imagePath = illustrationImages[coffee.id];
  const SvgComponent = illustrationComponents[coffee.id];

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        minHeight: '100vh',
        background: 'var(--color-brand-cream)',
        padding: '24px',
        position: 'relative',
        overflow: 'hidden',
        animation: 'fadeIn 0.6s ease',
      }}
    >
      <KawaiiDecorations variant="result" />

      {/* Hand-drawn confetti */}
      {confettiIcons.map(({ Component, props }, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: `${8 + i * 9}%`,
            top: `${2 + (i % 3) * 2}%`,
            transform: `rotate(${i * 36}deg)`,
            animation: `confettiDrop 0.8s ease both`,
            animationDelay: `${i * 0.06}s`,
            pointerEvents: 'none',
            opacity: 0.4,
          }}
        >
          <Component {...(props as Record<string, unknown>)} />
        </div>
      ))}

      {/* Illustration with circle backdrop */}
      <div
        style={{
          animation: 'popIn 0.6s ease both 0.2s',
          marginTop: '36px',
          marginBottom: '28px',
          position: 'relative',
          zIndex: 1,
        }}
      >

        <div style={{ animation: 'gentleRock 4s ease-in-out infinite', position: 'relative', zIndex: 1 }}>
          {imagePath ? (
            <Image
              src={imagePath}
              alt={coffee.name}
              width={160}
              height={160}
              style={{ objectFit: 'contain' }}
              priority
            />
          ) : SvgComponent ? (
            <SvgComponent size={140} />
          ) : null}
        </div>
      </div>

      {/* Label badge — sticker pill */}
      <div
        style={{
          background: 'var(--color-bg-white)',
          borderRadius: 'var(--radius-full)',
          padding: '6px 20px',
          marginBottom: '12px',
          animation: 'fadeIn 0.6s ease both 0.4s',
          position: 'relative',
          zIndex: 1,
          border: '2px solid var(--color-border)',
          boxShadow: '3px 3px 0 #2D2D2D',
        }}
      >
        <p
          style={{
            fontSize: 'var(--text-xs)',
            fontWeight: 700,
            color: 'var(--color-brand-coffee)',
            textTransform: 'uppercase',
            letterSpacing: '2px',
          }}
        >
          Tu cafe ideal es
        </p>
      </div>

      {/* Coffee Name */}
      <h2
        style={{
          fontSize: 'var(--text-3xl)',
          fontWeight: 700,
          color: 'var(--color-text-primary)',
          textAlign: 'center',
          marginBottom: '4px',
          animation: 'fadeIn 0.6s ease both 0.5s',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {coffee.name}
      </h2>

      {/* Tagline */}
      <p
        style={{
          fontSize: 'var(--text-lg)',
          fontWeight: 500,
          fontStyle: 'italic',
          color: 'var(--color-text-secondary)',
          textAlign: 'center',
          marginBottom: '24px',
          animation: 'fadeIn 0.6s ease both 0.6s',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {coffee.tagline}
      </p>

      {/* Description card — sticker style */}
      <div
        style={{
          background: 'var(--color-bg-white)',
          borderRadius: 'var(--radius-md)',
          padding: '20px 24px',
          border: '2px solid var(--color-border)',
          boxShadow: 'var(--shadow-card)',
          width: '100%',
          maxWidth: '360px',
          marginBottom: '14px',
          animation: 'slideUp 0.5s ease both 0.7s',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <p
          style={{
            fontSize: 'var(--text-base)',
            fontWeight: 500,
            color: 'var(--color-text-secondary)',
            lineHeight: 1.6,
            textAlign: 'center',
          }}
        >
          {coffee.description}
        </p>
      </div>

      {/* Fun fact + Pro tip — sticker cards */}
      <div
        style={{
          display: 'flex',
          gap: '12px',
          width: '100%',
          maxWidth: '360px',
          marginBottom: '32px',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <div
          style={{
            flex: 1,
            background: 'var(--color-brand-pink)',
            borderRadius: 'var(--radius-md)',
            padding: '16px',
            border: '2px solid var(--color-border)',
            boxShadow: 'var(--shadow-card)',
            animation: 'slideUp 0.5s ease both 0.8s',
          }}
        >
          <p
            style={{
              fontSize: 'var(--text-xs)',
              color: 'var(--color-brand-coffee)',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              fontWeight: 700,
              marginBottom: '8px',
            }}
          >
            Dato curioso
          </p>
          <p
            style={{
              fontSize: 'var(--text-sm)',
              color: 'var(--color-text-primary)',
              lineHeight: 1.5,
              fontWeight: 500,
            }}
          >
            {coffee.funFact}
          </p>
        </div>

        <div
          style={{
            flex: 1,
            background: 'var(--color-accent-mint)',
            borderRadius: 'var(--radius-md)',
            padding: '16px',
            border: '2px solid var(--color-border)',
            boxShadow: 'var(--shadow-card)',
            animation: 'slideUp 0.5s ease both 0.9s',
          }}
        >
          <p
            style={{
              fontSize: 'var(--text-xs)',
              color: 'var(--color-brand-coffee)',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              fontWeight: 700,
              marginBottom: '8px',
            }}
          >
            Pro tip
          </p>
          <p
            style={{
              fontSize: 'var(--text-sm)',
              color: 'var(--color-text-primary)',
              lineHeight: 1.5,
              fontWeight: 500,
            }}
          >
            {coffee.tip}
          </p>
        </div>
      </div>

      {/* Retry button — sticker style */}
      <button
        className="sticker-btn"
        onClick={onRestart}
        style={{
          background: 'var(--color-brand-coffee)',
          color: 'var(--color-text-white)',
          fontWeight: 700,
          fontSize: 'var(--text-lg)',
          border: '2.5px solid var(--color-border)',
          borderRadius: 'var(--radius-full)',
          padding: '14px 44px',
          boxShadow: 'var(--shadow-button)',
          cursor: 'pointer',
          animation: 'slideUp 0.5s ease both 1s',
          position: 'relative',
          zIndex: 1,
        }}
      >
        Intentar de nuevo
      </button>
    </div>
  );
}
