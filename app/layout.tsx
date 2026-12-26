import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, DM_Sans } from 'next/font/google';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'AdapArt — Arte & Acessibilidade',
  description:
    'Aplicativo de apoio à produção de atividades adaptadas de Arte para alunos com Transtorno do Espectro Autista (TEA). A arte é para todos — e a acessibilidade transforma.',
  openGraph: {
    title: 'AdapArt — Arte & Acessibilidade',
    description:
      'Aplicativo de apoio à produção de atividades adaptadas de Arte para alunos com Transtorno do Espectro Autista (TEA).',
    type: 'website',
    locale: 'pt_BR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AdapArt — Arte & Acessibilidade',
    description:
      'Aplicativo de apoio à produção de atividades adaptadas de Arte para alunos com Transtorno do Espectro Autista (TEA).',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${plusJakarta.variable} ${dmSans.variable}`} suppressHydrationWarning>
      <body className="min-h-screen font-sans text-[16px] leading-relaxed antialiased bg-[#F7FAFC] text-[#0F1E2E] dark:bg-[#0B1520] dark:text-[#F1F6FA] transition-colors duration-150" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
