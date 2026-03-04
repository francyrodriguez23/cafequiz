'use client';

// Hand-drawn SVG icons — imperfect lines for a sketchy, artisanal feel

interface IconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
}

export function HandDrawnHeart({ size = 16, color = '#E8A0AD', strokeWidth = 1.5 }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
                d="M12 21C12 21 3 14.5 3 8.5C3 5.5 5.5 3 8 3C9.5 3 11 3.8 12 5.2C13 3.8 14.5 3 16 3C18.5 3 21 5.5 21 8.5C21 14.5 12 21 12 21Z"
                stroke={color}
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
                style={{ strokeDasharray: 100, animation: 'draw 1s ease forwards' }}
            />
        </svg>
    );
}

export function HandDrawnStar({ size = 16, color = '#E8C49A', strokeWidth = 1.5 }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
                d="M12 2L14.5 9H21.5L16 13.5L18 21L12 17L6 21L8 13.5L2.5 9H9.5L12 2Z"
                stroke={color}
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
            />
        </svg>
    );
}

export function HandDrawnCoffeeBean({ size = 14, color = '#C4917B' }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="10" cy="10" rx="5" ry="7" stroke={color} strokeWidth="1.5" strokeLinecap="round"
                transform="rotate(-30 10 10)" />
            <path d="M8 6C9 8 9 12 8 14" stroke={color} strokeWidth="1" strokeLinecap="round" />
        </svg>
    );
}

export function HandDrawnSparkle({ size = 12, color = '#C9B8D9' }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8 1L9 6L14 8L9 10L8 15L7 10L2 8L7 6L8 1Z" stroke={color} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
    );
}

export function HandDrawnLeaf({ size = 14, color = '#A8D5BA' }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5 15C5 15 4 8 10 4C16 8 15 15 15 15" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
            <path d="M10 4V15" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
            <path d="M7 10C8 9 9 8.5 10 9" stroke={color} strokeWidth="1" strokeLinecap="round" />
        </svg>
    );
}

export function HandDrawnCircle({ size = 10, color = '#E8D8D0' }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="6" cy="6" r="4" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
        </svg>
    );
}

export function HandDrawnDot({ size = 5, color = '#E8D8D0' }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 6 6" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="3" cy="3" r="2" fill={color} />
        </svg>
    );
}

export function HandDrawnCheck({ size = 18, color = '#A8D5BA' }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
                d="M5 13L10 18L19 6"
                stroke={color}
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
            />
        </svg>
    );
}

export function HandDrawnSteam({ size = 20, color = '#D4C4BA' }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8 16C8 12 6 10 8 6" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
            <path d="M12 16C12 12 10 10 12 6" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
            <path d="M16 16C16 12 14 10 16 8" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
        </svg>
    );
}

// --- New icons for quiz options ---

export function HandDrawnBolt({ size = 24, color = '#C4917B' }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M13 2L4 14H12L11 22L20 10H12L13 2Z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

export function HandDrawnMoon({ size = 24, color = '#C4917B' }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79Z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="15" cy="7" r="0.8" fill={color} opacity="0.4" />
            <circle cx="18" cy="11" r="0.5" fill={color} opacity="0.3" />
        </svg>
    );
}

export function HandDrawnPaintbrush({ size = 24, color = '#C4917B' }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M20 4C20 4 14 8 11 11C10 12 10 14 11 15C12 16 14 16 15 15C18 12 22 6 22 6" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M11 15C9 17 5 18 3 20C3 20 6 19 8 17" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

export function HandDrawnFlame({ size = 24, color = '#C4917B' }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 22C8 22 5 18.5 5 15C5 11 8 8 9 5C9.5 7 11 8 12 7C13 6 12 3 12 2C14 4 19 8 19 15C19 18.5 16 22 12 22Z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M10 18C10 16 11 15 12 15C13 15 14 16 14 18" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
        </svg>
    );
}

export function HandDrawnHoney({ size = 24, color = '#C4917B' }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8 10C8 8 9 6 12 6C15 6 16 8 16 10V18C16 19.5 14.5 21 12 21C9.5 21 8 19.5 8 18V10Z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M8 13H16" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
            <path d="M10 3V6" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
            <path d="M14 3V6" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
            <path d="M12 3C12 3 14 4 14 5" stroke={color} strokeWidth="1" strokeLinecap="round" />
        </svg>
    );
}

export function HandDrawnBalance({ size = 24, color = '#C4917B' }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 3V19" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
            <path d="M5 7L12 5L19 7" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M3 13C3 13 4 10 5 7" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
            <path d="M7 13C7 13 6 10 5 7" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
            <path d="M3 13C3 14 5 15 7 13" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
            <path d="M17 13C17 13 18 10 19 7" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
            <path d="M21 13C21 13 20 10 19 7" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
            <path d="M17 13C17 14 19 15 21 13" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
            <path d="M9 19H15" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
    );
}

export function HandDrawnFlower({ size = 24, color = '#C4917B' }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="10" r="3" stroke={color} strokeWidth="1.5" />
            <path d="M12 7C12 5 13 3 12 2" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
            <path d="M9 8C7.5 7 6 6 5 6.5" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
            <path d="M9 12C7.5 13 6 14 5.5 15" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
            <path d="M15 8C16.5 7 18 6 19 6.5" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
            <path d="M15 12C16.5 13 18 14 18.5 15" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
            <path d="M12 13V21" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
            <path d="M12 17C10 16 8 16.5 7 17" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
        </svg>
    );
}

export function HandDrawnThermometer({ size = 24, color = '#C4917B' }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M14 14.76V3.5C14 2.67 13.33 2 12.5 2H11.5C10.67 2 10 2.67 10 3.5V14.76C8.19 15.67 7 17.54 7 19.5C7 22.26 9.24 22 12 22C14.76 22 17 22.26 17 19.5C17 17.54 15.81 15.67 14 14.76Z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M12 18C12.83 18 13.5 17.33 13.5 16.5C13.5 15.67 12.83 15 12 15C11.17 15 10.5 15.67 10.5 16.5C10.5 17.33 11.17 18 12 18Z" fill={color} opacity="0.3" />
        </svg>
    );
}

export function HandDrawnSnowflake({ size = 24, color = '#C4917B' }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2V22" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
            <path d="M4.93 7L19.07 17" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
            <path d="M4.93 17L19.07 7" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
            <path d="M12 2L9 5" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
            <path d="M12 2L15 5" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
            <path d="M12 22L9 19" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
            <path d="M12 22L15 19" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
        </svg>
    );
}

export function HandDrawnQuestion({ size = 24, color = '#C4917B' }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 9C9 7 10.5 5.5 12 5.5C13.5 5.5 15 7 15 9C15 11 13 11 12 12.5V14" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="12" cy="18" r="1" fill={color} />
        </svg>
    );
}

export function HandDrawnSunrise({ size = 24, color = '#C4917B' }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3 17H21" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
            <path d="M7 17C7 14.24 9.24 12 12 12C14.76 12 17 14.24 17 17" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
            <path d="M12 8V4" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
            <path d="M5.5 11.5L7 13" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
            <path d="M18.5 11.5L17 13" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
            <path d="M3 21H21" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
    );
}

export function HandDrawnSun({ size = 24, color = '#C4917B' }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="5" stroke={color} strokeWidth="1.5" />
            <path d="M12 2V5" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
            <path d="M12 19V22" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
            <path d="M2 12H5" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
            <path d="M19 12H22" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
            <path d="M4.93 4.93L7.05 7.05" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
            <path d="M16.95 16.95L19.07 19.07" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
            <path d="M4.93 19.07L7.05 16.95" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
            <path d="M16.95 7.05L19.07 4.93" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
        </svg>
    );
}

export function HandDrawnChat({ size = 24, color = '#C4917B' }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M21 12C21 16.42 16.97 20 12 20C10.55 20 9.18 19.7 7.97 19.17L3 20L4.3 16.37C3.47 15.07 3 13.58 3 12C3 7.58 7.03 4 12 4C16.97 4 21 7.58 21 12Z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="8" cy="12" r="0.8" fill={color} />
            <circle cx="12" cy="12" r="0.8" fill={color} />
            <circle cx="16" cy="12" r="0.8" fill={color} />
        </svg>
    );
}

export function HandDrawnTarget({ size = 24, color = '#C4917B' }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.5" />
            <circle cx="12" cy="12" r="5" stroke={color} strokeWidth="1.3" />
            <circle cx="12" cy="12" r="1.5" fill={color} />
        </svg>
    );
}

export function HandDrawnGuitar({ size = 24, color = '#C4917B' }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M19 3L21 5" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
            <path d="M17 5L14 8" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
            <path d="M14 8C14 8 15 10 13 12C11 14 8 16 7 17C6 18 4 18 3.5 17.5C3 17 3 15 4 14C5 13 7 10 9 8C11 6 14 8 14 8Z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="8.5" cy="13.5" r="1.5" stroke={color} strokeWidth="1" />
        </svg>
    );
}

export function HandDrawnNote({ size = 24, color = '#C4917B' }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 18V5L21 3V16" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="6" cy="18" r="3" stroke={color} strokeWidth="1.5" />
            <circle cx="18" cy="16" r="3" stroke={color} strokeWidth="1.5" />
        </svg>
    );
}

export function HandDrawnSpeaker({ size = 24, color = '#C4917B' }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M11 5L6 9H2V15H6L11 19V5Z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M15.54 8.46C16.48 9.4 17 10.67 17 12C17 13.33 16.48 14.6 15.54 15.54" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
            <path d="M18.07 5.93C19.66 7.52 20.5 9.71 20.5 12C20.5 14.29 19.66 16.48 18.07 18.07" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
        </svg>
    );
}

export function HandDrawnHeadphones({ size = 24, color = '#C4917B' }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3 18V12C3 7.03 7.03 3 12 3C16.97 3 21 7.03 21 12V18" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
            <path d="M3 15V19C3 20.1 3.9 21 5 21H6C7.1 21 8 20.1 8 19V15C8 13.9 7.1 13 6 13H5C3.9 13 3 13.9 3 15Z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M21 15V19C21 20.1 20.1 21 19 21H18C16.9 21 16 20.1 16 19V15C16 13.9 16.9 13 18 13H19C20.1 13 21 13.9 21 15Z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

// Icon registry for mapping string keys to components
export const iconRegistry: Record<string, React.ComponentType<IconProps>> = {
    bolt: HandDrawnBolt,
    leaf: HandDrawnLeaf,
    moon: HandDrawnMoon,
    paintbrush: HandDrawnPaintbrush,
    flame: HandDrawnFlame,
    honey: HandDrawnHoney,
    balance: HandDrawnBalance,
    flower: HandDrawnFlower,
    thermometer: HandDrawnThermometer,
    snowflake: HandDrawnSnowflake,
    question: HandDrawnQuestion,
    sunrise: HandDrawnSunrise,
    sun: HandDrawnSun,
    chat: HandDrawnChat,
    target: HandDrawnTarget,
    guitar: HandDrawnGuitar,
    note: HandDrawnNote,
    speaker: HandDrawnSpeaker,
    headphones: HandDrawnHeadphones,
    heart: HandDrawnHeart,
    star: HandDrawnStar,
    coffeebean: HandDrawnCoffeeBean,
    sparkle: HandDrawnSparkle,
    check: HandDrawnCheck,
    steam: HandDrawnSteam,
};
