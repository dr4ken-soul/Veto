import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Veto. Stress-test every clause before you sign.',
  description: 'Veto challenges contract language from two lenses, surfaces grounded risk with provenance, and drafts redlines you can review before export.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body>{children}</body>
    </html>
  );
}
