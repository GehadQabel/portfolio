import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Gehad Qabel • Analytics Engineer | AI & BI Solutions • n8n & Enterprise Systems',
  description: 'Portfolio of Gehad Qabel — Analytics Engineer specializing in AI & BI Solutions (Python, SQL, Power BI, n8n Automation) and Enterprise ERP/Desktop Systems.',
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
