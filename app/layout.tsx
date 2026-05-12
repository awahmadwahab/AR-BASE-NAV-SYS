import type {Metadata} from 'next';
import './globals.css'; // Global styles

export const metadata: Metadata = {
  title: 'Campus AR Nav - augmented reality navigation',
  description: 'Seamless Indoor & Outdoor Campus Navigation Using Augmented Reality.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body suppressHydrationWarning className="antialiased text-slate-800">{children}</body>
    </html>
  );
}
