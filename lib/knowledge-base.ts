type KnowledgeItem = {
  id: string;
  content: string;
  category: string;
  keywords: string[];
};

// Only public or CV-backed information belongs here. Private project details stay out.
export const knowledgeBase: KnowledgeItem[] = [
  {
    id: 'about',
    content: 'Antonio Carbone è un Ingegnere Informatico e AI Engineer con base a Salerno. È specializzato in AI Engineering, Agentic AI e Generative AI. Da settembre 2026 lavora in Capgemini Engineering a Napoli.',
    category: 'personal',
    keywords: ['antonio', 'chi', 'profilo', 'about', 'ingegnere', 'engineer'],
  },
  {
    id: 'current-role',
    content: 'Da settembre 2026 Antonio lavora come AI Engineer in Capgemini Engineering a Napoli, Italia, con specializzazione in Agentic AI & LLM Engineering. Progetta architetture agentiche e sistemi multi-agente, soluzioni Advanced RAG e Document Intelligence. Orchestra LLM, agenti e strumenti per automatizzare analisi, verifica e validazione dei requisiti ingegneristici.',
    category: 'experience',
    keywords: ['capgemini', 'lavoro', 'esperienza', 'ruolo', 'current', 'agentic', 'requisiti'],
  },
  {
    id: 'affinitylab',
    content: 'Dal 2024 a settembre 2026 Antonio ha lavorato come AI Engineer in AffinityLab, seguendo progetti AI dai requisiti alla produzione e contribuendo a SoulAI.',
    category: 'experience',
    keywords: ['affinity', 'affinitylab', 'precedente', 'esperienza'],
  },
  {
    id: 'internship',
    content: 'Nel 2020, durante il tirocinio presso Garofalo & Partners, Antonio ha sviluppato un sistema AI per classificare le email in ingresso, indirizzarle alle persone corrette e archiviarle nel CRM.',
    category: 'experience',
    keywords: ['garofalo', 'tirocinio', 'email', 'crm', 'classificazione'],
  },
  {
    id: 'education',
    content: 'Antonio ha conseguito la laurea triennale in Ingegneria Informatica nel 2020 e la laurea magistrale in Ingegneria Informatica, curriculum Artificial Intelligence, nel 2025 presso l’Università degli Studi di Salerno.',
    category: 'education',
    keywords: ['laurea', 'università', 'unisa', 'formazione', 'magistrale', 'triennale'],
  },
  {
    id: 'soul-ai',
    content: 'SoulAI è un prodotto conversazionale a cui Antonio ha lavorato nel contesto del suo ruolo in AffinityLab, contribuendo alla progettazione tecnica, allo sviluppo e all’integrazione del sistema.',
    category: 'project',
    keywords: ['soul', 'affinity', 'prodotto', 'conversazionale'],
  },
  {
    id: 'beplanny',
    content: 'BePlanny è un’iniziativa imprenditoriale privata nata con un collega per semplificare il lavoro delle attività che gestiscono servizi su appuntamento. Antonio ha contribuito alla visione, alla progettazione del prodotto e allo sviluppo dell’ecosistema web e mobile. I dettagli interni restano riservati.',
    category: 'project',
    keywords: ['beplanny', 'prodotto', 'appuntamenti', 'business', 'privato'],
  },
  {
    id: 'smart-finance',
    content: 'Smart Finance AI è un progetto pubblico di Antonio per riunire spese, patrimonio e investimenti in una dashboard e interrogare i propri dati finanziari tramite un assistente AI. Il repository è disponibile sul suo profilo GitHub.',
    category: 'project',
    keywords: ['finance', 'finanza', 'github', 'dashboard', 'investimenti', 'assistente'],
  },
  {
    id: 'leadership',
    content: 'Antonio è stato vicepresidente di StudentIngegneria e rappresentante degli studenti. Dal 2021 al 2024 ha fatto parte del Consiglio di Amministrazione dell’Università degli Studi di Salerno.',
    category: 'experience',
    keywords: ['studentingegneria', 'consiglio', 'amministrazione', 'rappresentanza', 'leadership'],
  },
  {
    id: 'skills',
    content: 'Antonio lavora su Agentic AI, Generative AI, LLM Engineering, sistemi multi-agente, Advanced RAG e Document Intelligence. Le tecnologie utilizzate comprendono Python, LangChain, LangGraph, Deep Agents, AWS, Amazon Bedrock e GitLab, insieme alle competenze in machine learning, NLP e sviluppo software.',
    category: 'skills',
    keywords: ['competenze', 'skill', 'machine learning', 'nlp', 'backend', 'frontend', 'tecnologie', 'python', 'langchain', 'langgraph', 'bedrock', 'gitlab'],
  },
  {
    id: 'contact',
    content: 'Antonio può essere contattato via email all’indirizzo a.carbone613@gmail.com. I suoi profili pubblici sono github.com/carboxx e linkedin.com/in/antoniocarbone97.',
    category: 'contact',
    keywords: ['contatto', 'email', 'github', 'linkedin', 'scrivere'],
  },
];

export function searchKnowledge(query: string): string[] {
  const words = query
    .toLowerCase()
    .split(/\s+/)
    .map((word) => word.replace(/[^a-zà-ù0-9-]/gi, ''))
    .filter((word) => word.length > 2);

  return knowledgeBase
    .map((item) => {
      const haystack = `${item.content} ${item.keywords.join(' ')}`.toLowerCase();
      const score = words.reduce((total, word) => total + (haystack.includes(word) ? 1 : 0), 0);
      return { item, score };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(({ item }) => item.content);
}
