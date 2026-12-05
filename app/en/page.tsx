import type { Metadata } from 'next';
import PortfolioHome from '@/components/PortfolioHome';

export const metadata: Metadata = {
  title: 'Antonio Carbone | Computer Engineer and AI Engineer',
  description: 'Antonio Carbone, AI Engineer specialising in Agentic AI and Generative AI. At Capgemini Engineering, he develops multi-agent systems, Advanced RAG and Document Intelligence.',
  alternates: { canonical: '/en', languages: { 'it-IT': '/', en: '/en', 'x-default': '/' } },
  openGraph: {
    type: 'website',
    siteName: 'Antonio Carbone',
    url: '/en',
    locale: 'en_US',
    alternateLocale: ['it_IT'],
    title: 'Antonio Carbone | Computer Engineer and AI Engineer',
    description: 'Antonio Carbone, AI Engineer specialising in Agentic AI and Generative AI. At Capgemini Engineering, he develops multi-agent systems, Advanced RAG and Document Intelligence.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Antonio Carbone | Computer Engineer and AI Engineer',
    description: 'Antonio Carbone, AI Engineer specialising in Agentic AI and Generative AI. At Capgemini Engineering, he develops multi-agent systems, Advanced RAG and Document Intelligence.',
  },
};

export default function EnglishHome() {
  return <PortfolioHome locale="en" />;
}
