'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import LanguageSwitcher from '@/components/LanguageSwitcher';

const heroCopy = {
  it: {
    messages: [
      'Ciao, sono Antonio.',
      'Sono un ingegnere informatico specializzato in Agentic AI e Generative AI.',
      'In Capgemini Engineering progetto sistemi multi-agente e soluzioni che collegano LLM, documenti e strumenti.',
      'Ma il codice è solo una parte. Ho guidato una community universitaria e rappresentato gli studenti nel Consiglio di Amministrazione di UniSa.',
      'Qui trovi ciò che costruisco e il percorso che mi ha portato fin qui.',
    ],
    typing: 'Antonio sta scrivendo',
    choose: 'Scegli dove entrare',
    projects: 'Cosa costruisco',
    journey: 'Chi sono davvero',
    continue: 'Scorri per scoprire',
    beforePortrait: 'Costruisco sistemi AI',
    afterPortrait: <>che diventano <em>prodotti.</em></>,
    subtitle: 'Agentic AI, Generative AI e software per collegare modelli, conoscenza e strumenti.',
    role: 'AI Engineer · Agentic AI & LLM Engineering',
  },
  en: {
    messages: [
      'Hi, I’m Antonio.',
      'I’m a Computer Engineer specialising in Agentic AI and Generative AI.',
      'At Capgemini Engineering, I design multi-agent systems and solutions connecting LLMs, documents and tools.',
      'But code is only part of the story. I led a university community and represented students on the UniSa Board of Directors.',
      'Here you can explore what I build and the journey that brought me here.',
    ],
    typing: 'Antonio is typing',
    choose: 'Choose where to begin',
    projects: 'What I build',
    journey: 'Who I really am',
    continue: 'Scroll to explore',
    beforePortrait: 'I build AI systems',
    afterPortrait: <>that become <em>products.</em></>,
    subtitle: 'Agentic AI, Generative AI and software connecting models, knowledge and tools.',
    role: 'AI Engineer · Agentic AI & LLM Engineering',
  },
} as const;

export default function HeroChat({ locale }: { locale: 'it' | 'en' }) {
  const copy = heroCopy[locale];
  const introMessages = copy.messages;
  const [visibleMessages, setVisibleMessages] = useState<string[]>([]);
  const [typing, setTyping] = useState(true);
  const threadRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timers: number[] = [];
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      const timer = window.setTimeout(() => {
        setVisibleMessages([...introMessages]);
        setTyping(false);
      }, 0);
      timers.push(timer);
      return () => timers.forEach((scheduledTimer) => window.clearTimeout(scheduledTimer));
    }

    let nextMessageAt = 250;

    introMessages.forEach((message, index) => {
      // Longer messages take more time to compose, without making the intro drag.
      const typingDuration = Math.min(2200, Math.max(650, message.length * 16));
      const wordCount = message.trim().split(/\s+/).length;
      const readingPause = Math.min(1300, Math.max(400, wordCount * 55));
      nextMessageAt += typingDuration;

      const timer = window.setTimeout(() => {
        setTyping(false);
        setVisibleMessages((current) => [...current, message]);
      }, nextMessageAt);
      timers.push(timer);

      if (index < introMessages.length - 1) {
        nextMessageAt += readingPause;
        const typingTimer = window.setTimeout(() => setTyping(true), nextMessageAt);
        timers.push(typingTimer);
      }
    });

    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [introMessages]);

  useGSAP(() => {
    gsap.from('.chat-card', {
      y: 36,
      scale: 0.97,
      opacity: 0,
      duration: 0.9,
      ease: 'power3.out',
    });
  }, []);

  useGSAP(() => {
    const latest = threadRef.current?.querySelector('[data-message]:last-of-type');
    if (!latest) return;
    gsap.fromTo(latest, { y: 12, opacity: 0 }, {
      y: 0,
      opacity: 1,
      duration: 0.42,
      ease: 'power3.out',
    });
  }, [visibleMessages.length]);

  return (
    <section className="chat-hero" aria-labelledby="hero-title">
        <div className="chat-stage">
          <div className="chat-ambient" aria-hidden="true" />

          <div className="chat-card chat-card--intro">
          <header className="chat-card-header">
            <div className="chat-avatar">
              <Image src="/antonio-photo.jpg" alt="" fill sizes="44px" priority />
            </div>
            <div className="chat-identity">
              <strong>Antonio Carbone</strong>
              <span><i aria-hidden="true" /> {copy.role}</span>
            </div>
            <div className="chat-card-meta">
              <p>Salerno · IT</p>
              <LanguageSwitcher locale={locale} className="language-switcher--dark" />
            </div>
          </header>

          <div className="chat-thread chat-thread--intro" ref={threadRef} aria-live="polite">
            {visibleMessages.map((message, index) => (
              <div className="chat-message chat-message--antonio" data-message key={message}>
                <p className={index === 1 ? 'chat-message-highlight' : undefined}>{message}</p>
              </div>
            ))}

            {typing && (
              <div className="chat-message chat-message--antonio" role="status" aria-label={copy.typing}>
                <div className="typing-bubble" aria-hidden="true"><span /><span /><span /></div>
              </div>
            )}
          </div>

          <div className={`chat-card-footer chat-card-footer--intro ${visibleMessages.length === introMessages.length ? 'is-ready' : ''}`}>
            <p>{copy.choose}</p>
            <div className="chat-replies chat-replies--intro">
              <a href="#progetti">{copy.projects} <span aria-hidden="true">↘</span></a>
              <a href="#percorso">{copy.journey} <span aria-hidden="true">↘</span></a>
            </div>
          </div>
        </div>

        <a className="chat-enter" href="#esperienza" aria-label={copy.continue}>
          <span>{copy.continue}</span>
          <i aria-hidden="true">↓</i>
        </a>

        <div className="chat-reveal-layer">
          <div className="chat-reveal-copy">
            <p>Antonio Carbone · {copy.role}</p>
            <h1 id="hero-title">
              {copy.beforePortrait}
              <span className="inline-portrait" aria-hidden="true">
                <Image src="/antonio-photo.jpg" alt="" fill sizes="130px" priority />
              </span>
              <br />{copy.afterPortrait}
            </h1>
            <div className="chat-reveal-bottom">
              <p>{copy.subtitle}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
