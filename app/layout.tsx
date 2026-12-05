import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Gehad Qabel • Data & AI Automation Specialist | BI & Enterprise Systems',
  description: 'Portfolio of Gehad Qabel — Data & AI Automation Specialist building automated n8n & LLM workflows, Power BI & Python analytics dashboards, and reliable ERP/POS business systems.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" dir="ltr" className="scroll-smooth">
      <body className="bg-slate-50 text-slate-900 antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
