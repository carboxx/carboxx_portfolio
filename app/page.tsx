import type { Metadata } from 'next';
import PortfolioHome from '@/components/PortfolioHome';

export const metadata: Metadata = {
  title: 'Antonio Carbone | Ingegnere informatico e AI Engineer',
  description: 'Antonio Carbone, AI Engineer specializzato in Agentic AI e Generative AI. In Capgemini Engineering sviluppa sistemi multi-agente, Advanced RAG e Document Intelligence.',
  alternates: { canonical: '/', languages: { 'it-IT': '/', en: '/en', 'x-default': '/' } },
  openGraph: {
    type: 'website',
    siteName: 'Antonio Carbone',
    url: '/',
    locale: 'it_IT',
    alternateLocale: ['en_US'],
    title: 'Antonio Carbone | Ingegnere informatico e AI Engineer',
    description: 'Antonio Carbone, AI Engineer specializzato in Agentic AI e Generative AI. In Capgemini Engineering sviluppa sistemi multi-agente, Advanced RAG e Document Intelligence.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Antonio Carbone | Ingegnere informatico e AI Engineer',
    description: 'Antonio Carbone, AI Engineer specializzato in Agentic AI e Generative AI. In Capgemini Engineering sviluppa sistemi multi-agente, Advanced RAG e Document Intelligence.',
  },
};

export default function Home() {
  return <PortfolioHome locale="it" />;
}
