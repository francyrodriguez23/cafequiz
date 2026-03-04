'use client';

import { Option } from '@/types';
import { HandDrawnCheck, iconRegistry } from './HandDrawnIcons';

interface Props {
  option: Option;
  cardColor: string;
  selected: boolean;
  index: number;
  onSelect: (id: string) => void;
}

export default function OptionCard({ option, cardColor, selected, index, onSelect }: Props) {
  const IconComponent = iconRegistry[option.icon];

  return (
    <button
      className="sticker-card"
      onClick={() => onSelect(option.id)}
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '6px',
        padding: '20px 12px',
        border: selected
          ? '2.5px solid var(--color-brand-coffee)'
          : '2px solid var(--color-border)',
        borderRadius: 'var(--radius-lg)',
        background: selected ? cardColor : 'var(--color-bg-white)',
        boxShadow: selected
          ? 'var(--shadow-card-selected)'
          : 'var(--shadow-card)',
        minWidth: '42%',
        maxWidth: '48%',
        textAlign: 'center',
        cursor: 'pointer',
        flex: '1 1 42%',
        animation: `slideUp 0.4s ease both`,
        animationDelay: `${index * 0.08}s`,
      }}
    >
      {/* Hand-drawn check badge */}
      {selected && (
        <div
          style={{
            position: 'absolute',
            top: '-8px',
            right: '-6px',
            background: 'var(--color-brand-cream)',
            borderRadius: '50%',
            width: '26px',
            height: '26px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '2px solid var(--color-border)',
            boxShadow: '2px 2px 0 #2D2D2D',
          }}
        >
          <HandDrawnCheck size={14} color="var(--color-brand-coffee)" />
        </div>
      )}

      {/* Hand-drawn icon */}
      <div style={{ opacity: selected ? 1 : 0.75, transition: 'opacity 0.15s ease' }}>
        {IconComponent && (
          <IconComponent
            size={34}
            color={selected ? 'var(--color-brand-coffee)' : 'var(--color-text-secondary)'}
          />
        )}
      </div>

      {/* Label */}
      <span
        style={{
          fontSize: 'var(--text-base)',
          fontWeight: 700,
          color: 'var(--color-text-primary)',
        }}
      >
        {option.label}
      </span>

      {/* Description */}
      <span
        style={{
          fontSize: 'var(--text-sm)',
          fontWeight: 500,
          color: 'var(--color-text-muted)',
        }}
      >
        {option.description}
      </span>
    </button>
  );
}
