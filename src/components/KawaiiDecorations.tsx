'use client';

import { HandDrawnHeart, HandDrawnStar, HandDrawnCoffeeBean, HandDrawnSparkle, HandDrawnLeaf, HandDrawnDot } from './HandDrawnIcons';

interface Props {
    variant?: 'welcome' | 'quiz' | 'result';
}

const decorationSets = {
    welcome: [
        { Component: HandDrawnHeart, props: { size: 20, color: '#E8899A' }, top: '8%', left: '6%', delay: 0, opacity: 0.45 },
        { Component: HandDrawnStar, props: { size: 18, color: '#D4A44A' }, top: '14%', right: '8%', delay: 0.5, opacity: 0.4 },
        { Component: HandDrawnCoffeeBean, props: { size: 16, color: '#6F4E37' }, bottom: '28%', left: '5%', delay: 1.2, opacity: 0.35 },
        { Component: HandDrawnSparkle, props: { size: 15, color: '#C48DD0' }, top: '38%', right: '5%', delay: 0.8, opacity: 0.35 },
        { Component: HandDrawnLeaf, props: { size: 17, color: '#7CB88A' }, bottom: '18%', right: '6%', delay: 1.5, opacity: 0.35 },
        { Component: HandDrawnDot, props: { size: 7, color: '#E8899A' }, top: '5%', left: '38%', delay: 0.3, opacity: 0.45 },
        { Component: HandDrawnDot, props: { size: 6, color: '#D4A44A' }, bottom: '10%', left: '22%', delay: 1.8, opacity: 0.4 },
        { Component: HandDrawnHeart, props: { size: 12, color: '#FFD1DC' }, bottom: '35%', right: '10%', delay: 2.0, opacity: 0.3 },
        { Component: HandDrawnStar, props: { size: 10, color: '#C8E6C9' }, top: '50%', left: '8%', delay: 1.0, opacity: 0.3 },
        { Component: HandDrawnDot, props: { size: 5, color: '#BBDEFB' }, top: '25%', left: '18%', delay: 0.7, opacity: 0.35 },
    ],
    quiz: [
        { Component: HandDrawnDot, props: { size: 5, color: '#FFD1DC' }, top: '8%', left: '5%', delay: 0, opacity: 0.22 },
        { Component: HandDrawnStar, props: { size: 12, color: '#D4A44A' }, top: '15%', right: '6%', delay: 0.5, opacity: 0.2 },
        { Component: HandDrawnDot, props: { size: 4, color: '#C8E6C9' }, bottom: '25%', left: '4%', delay: 1, opacity: 0.2 },
    ],
    result: [
        { Component: HandDrawnHeart, props: { size: 16, color: '#E8899A' }, top: '5%', left: '10%', delay: 0.2, opacity: 0.35 },
        { Component: HandDrawnStar, props: { size: 14, color: '#D4A44A' }, top: '8%', right: '12%', delay: 0.5, opacity: 0.3 },
        { Component: HandDrawnCoffeeBean, props: { size: 12, color: '#6F4E37' }, bottom: '25%', right: '6%', delay: 1, opacity: 0.25 },
        { Component: HandDrawnLeaf, props: { size: 14, color: '#7CB88A' }, bottom: '18%', left: '7%', delay: 1.3, opacity: 0.25 },
        { Component: HandDrawnDot, props: { size: 5, color: '#C48DD0' }, top: '20%', left: '5%', delay: 0.8, opacity: 0.28 },
    ],
};

export default function KawaiiDecorations({ variant = 'welcome' }: Props) {
    const items = decorationSets[variant];

    return (
        <>
            {items.map((item, i) => {
                const { Component, props, delay, opacity, ...position } = item;
                return (
                    <div
                        key={i}
                        style={{
                            position: 'absolute',
                            ...position,
                            opacity,
                            animation: `float 5s ease-in-out infinite`,
                            animationDelay: `${delay}s`,
                            pointerEvents: 'none',
                            zIndex: 0,
                            userSelect: 'none',
                        } as React.CSSProperties}
                    >
                        <Component {...(props as Record<string, unknown>)} />
                    </div>
                );
            })}
        </>
    );
}
