'use client';

import Image from 'next/image';
import KawaiiDecorations from './KawaiiDecorations';
import { HandDrawnCoffeeBean, HandDrawnSteam } from './HandDrawnIcons';

interface Props {
  onStart: () => void;
}

export default function WelcomeScreen({ onStart }: Props) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        padding: '24px',
        position: 'relative',
        overflow: 'hidden',
        animation: 'fadeIn 0.8s ease',
        background: 'var(--color-brand-cream)',
      }}
    >
      <KawaiiDecorations variant="welcome" />

      {/* Illustration with colored circle backdrop */}
      <div
        style={{
          animation: 'float 4s ease-in-out infinite',
          marginBottom: '0px',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {/* Circle backdrop */}
        <div
          style={{
            position: 'absolute',
            top: '35%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '170px',
            height: '160px',
            borderRadius: '50%',
            background: 'var(--color-brand-pink)',
            border: '2.5px solid var(--color-border)',
            boxShadow: '4px 4px 0 #2D2D2D',
            zIndex: 0,
          }}
        />
        <div style={{ animation: 'gentleRock 5s ease-in-out infinite', position: 'relative', zIndex: 1 }}>
          <Image
            src="/illustrations/welcome.png"
            alt="Cappuccino"
            width={200}
            height={200}
            style={{ objectFit: 'contain' }}
            priority
          />
        </div>
        {/* Steam icon */}
        <div style={{
          position: 'absolute',
          top: '-8px',
          right: '10px',
          opacity: 0.5,
          animation: 'float 3s ease-in-out infinite',
        }}>
          <HandDrawnSteam size={24} color="#6F4E37" />
        </div>
      </div>

      {/* Small badge */}
      <div
        style={{
          background: 'var(--color-bg-white)',
          borderRadius: 'var(--radius-full)',
          padding: '5px 16px',
          marginBottom: '14px',
          border: '2px solid var(--color-border)',
          boxShadow: '3px 3px 0 #2D2D2D',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          position: 'relative',
          zIndex: 1,
          animation: 'slideUp 0.5s ease both 0.1s',
        }}
      >
        <HandDrawnCoffeeBean size={14} color="#6F4E37" />
        <span style={{
          fontSize: 'var(--text-xs)',
          fontWeight: 600,
          color: 'var(--color-brand-coffee)',
          textTransform: 'uppercase',
          letterSpacing: '1.5px',
        }}>
          Coffee Quiz
        </span>
      </div>

      {/* Title */}
      <h1
        style={{
          fontSize: '32px',
          fontWeight: 700,
          color: 'var(--color-text-primary)',
          textAlign: 'center',
          lineHeight: 1.2,
          marginBottom: '10px',
          position: 'relative',
          zIndex: 1,
          animation: 'slideUp 0.5s ease both 0.15s',
        }}
      >
        ¿Cuál es tu<br />
        <span style={{
          color: 'var(--color-brand-coffee)',
          background: 'var(--color-bg-white)',
          padding: '2px 14px',
          borderRadius: 'var(--radius-sm)',
          border: '2px solid var(--color-border)',
          boxShadow: '2px 2px 0 #2D2D2D',
          display: 'inline-block',
          marginTop: '6px',
        }}>
          café ideal
        </span>
        ?
      </h1>

      {/* Subtitle */}
      <p
        style={{
          fontSize: 'var(--text-base)',
          fontWeight: 500,
          color: 'var(--color-text-secondary)',
          textAlign: 'center',
          marginBottom: '36px',
          position: 'relative',
          zIndex: 1,
          animation: 'slideUp 0.5s ease both 0.2s',
        }}
      >
        Descubre tu match cafetero en 5 preguntas
      </p>

      {/* CTA Button */}
      <button
        className="sticker-btn"
        onClick={onStart}
        style={{
          background: 'var(--color-brand-coffee)',
          color: 'var(--color-text-white)',
          fontWeight: 600,
          fontSize: 'var(--text-lg)',
          border: '2.5px solid var(--color-border)',
          borderRadius: 'var(--radius-full)',
          padding: '14px 52px',
          boxShadow: 'var(--shadow-button)',
          cursor: 'pointer',
          position: 'relative',
          zIndex: 1,
          animation: 'slideUp 0.6s ease both 0.3s',
        }}
      >
        Empezar
      </button>

      {/* Timer pill */}
      <div
        style={{
          marginTop: '16px',
          background: 'var(--color-accent-mint)',
          borderRadius: 'var(--radius-full)',
          padding: '4px 14px',
          border: '1.5px solid var(--color-border)',
          boxShadow: '2px 2px 0 #2D2D2D',
          position: 'relative',
          zIndex: 1,
          animation: 'slideUp 0.6s ease both 0.4s',
        }}
      >
        <p
          style={{
            fontSize: 'var(--text-xs)',
            fontWeight: 600,
            color: 'var(--color-text-primary)',
          }}
        >
          Solo 1 minuto
        </p>
      </div>
    </div>
  );
}
