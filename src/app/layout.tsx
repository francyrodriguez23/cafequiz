import type { Metadata } from 'next';
import { Fredoka, Quicksand } from 'next/font/google';
import './globals.css';

const fredoka = Fredoka({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-fredoka',
});

const quicksand = Quicksand({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-quicksand',
});

export const metadata: Metadata = {
  title: 'CafeQuiz -- ¿Cual es tu cafe ideal?',
  description:
    'Descubre tu cafe ideal en 1 minuto con un quiz que lee tu vibe, tu mood y tu personalidad.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${fredoka.variable} ${quicksand.variable} ${fredoka.className}`}>
        <div
          style={{
            maxWidth: '400px',
            margin: '0 auto',
            minHeight: '100vh',
            position: 'relative',
          }}
        >
          {children}
        </div>
      </body>
    </html>
  );
}
