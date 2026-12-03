'use client';

import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Mail, Quote, ShieldCheck, Sparkles } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import messages from '@/messages.json';

export default function Home() {
  const [activeMessage, setActiveMessage] = useState(0);

  useEffect(() => {
    if (messages.length < 2) return;

    const timer = window.setInterval(() => {
      setActiveMessage((current) => (current + 1) % messages.length);
    }, 4000);

    return () => window.clearInterval(timer);
  }, []);

  const message = messages[activeMessage];
  const previousMessage = () =>
    setActiveMessage((current) => (current - 1 + messages.length) % messages.length);
  const nextMessage = () =>
    setActiveMessage((current) => (current + 1) % messages.length);

  return (
    <>
      <main className="relative flex flex-grow flex-col items-center justify-center overflow-hidden bg-[#f8f7ff] px-4 py-16 md:px-24 md:py-20">
        <div className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-[#b8b8ff]/50 blur-3xl" />
        <div className="pointer-events-none absolute -right-28 top-40 h-96 w-96 rounded-full bg-[#ffd8be]/60 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-[#9381ff]/20 blur-3xl" />

        <section className="relative mb-10 text-center md:mb-14">
          <span className="mb-5 inline-flex -rotate-2 items-center gap-1.5 rounded-full bg-[#9381ff] px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest text-white shadow-lg shadow-[#9381ff]/40">
            <Sparkles className="h-3.5 w-3.5" />
            No name. No face. No problem.
          </span>
          <h1 className="mx-auto max-w-3xl text-4xl font-black tracking-tight text-[#2b2250] md:text-6xl">
            Say it{' '}
            <span className="relative inline-block">
              <span className="relative z-10">straight</span>
              <span className="absolute inset-x-0 bottom-1 z-0 h-3 -rotate-1 rounded-full bg-[#b8b8ff] md:h-4" />
            </span>
            , stay{' '}
            <span className="relative inline-block">
              <span className="relative z-10">unseen</span>
              <span className="absolute inset-x-0 bottom-1 z-0 h-3 rotate-1 rounded-full bg-[#ffd8be] md:h-4" />
            </span>
          </h1>
          <p className="mx-auto mt-4 flex max-w-md items-center justify-center gap-2 text-base font-medium text-[#2b2250]/70 md:mt-5 md:text-lg">
            <ShieldCheck className="h-5 w-5 shrink-0 text-[#9381ff]" />
            Cypher &mdash; honest words, zero fingerprints.
          </p>
        </section>

        <section aria-label="Sample messages" className="relative w-full max-w-lg md:max-w-xl">
          <div className="pointer-events-none absolute -bottom-6 -right-6 h-32 w-32 rounded-full bg-[#ffd8be]" />
          <div className="pointer-events-none absolute -left-6 -top-6 h-24 w-24 rounded-full bg-[#b8b8ff]/70" />

          {message && (
            <Card
              aria-live="polite"
              className={`relative overflow-hidden rounded-3xl border-2 border-[#9381ff]/30 shadow-[0_20px_60px_-20px_rgba(147,129,255,0.45)] ${
                activeMessage % 2 === 0 ? 'bg-[#ffeedd]' : 'bg-[#f8f7ff]'
              }`}
            >
              <Quote className="pointer-events-none absolute -right-2 -top-2 h-20 w-20 rotate-12 text-[#b8b8ff]/50" />
              <CardHeader className="relative">
                <CardTitle className="text-xl font-black text-[#2b2250]">
                  {message.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="relative flex flex-col items-start space-y-3 md:flex-row md:space-x-4 md:space-y-0">
                <div className="flex h-11 w-11 shrink-0 -rotate-6 items-center justify-center rounded-xl bg-[#9381ff] text-white shadow-md shadow-[#9381ff]/40">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium text-[#2b2250]/80">{message.content}</p>
                  <span className="mt-3 inline-block rounded-full bg-[#ffd8be] px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-[#2b2250]/70">
                    {message.received}
                  </span>
                </div>
              </CardContent>
            </Card>
          )}

          {messages.length > 1 && (
            <div className="mt-4 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={previousMessage}
                aria-label="Previous message"
                className="rounded-full bg-white p-2 text-[#2b2250] shadow transition hover:bg-[#b8b8ff]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <span className="text-sm font-semibold text-[#2b2250]/70" aria-live="polite">
                {activeMessage + 1} / {messages.length}
              </span>
              <button
                type="button"
                onClick={nextMessage}
                aria-label="Next message"
                className="rounded-full bg-white p-2 text-[#2b2250] shadow transition hover:bg-[#b8b8ff]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </section>
      </main>

      <footer className="border-t-2 border-[#9381ff]/20 bg-[#ffeedd] p-4 text-center text-sm font-semibold text-[#2b2250]/70 md:p-6">
        &copy; 2026 Cypher. Secrets kept, vibes unlocked.
      </footer>
    </>
  );
}
