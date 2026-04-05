import React from 'react';
import Image from 'next/image';
import { DrawResult } from '@/domain/types';
import { SourceBadge } from './SourceBadge';

export function ArcanaCard({ draw }: { draw: DrawResult | null }) {
  if (!draw) {
    return (
      <section className="rounded-2xl border border-violet/50 bg-slate-950/50 p-8 shadow-mystic">
        <p className="text-slate-300">Clique em <strong>Sortear Arcano</strong> para revelar sua carta.</p>
      </section>
    );
  }

  return (
    <section className="rounded-2xl border border-gold/30 bg-slate-950/70 p-6 shadow-mystic transition-all">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm uppercase tracking-[0.2em] text-gold">Arcano sorteado</p>
        <SourceBadge source={draw.metadata.randomSource} />
      </div>
      <div className="grid gap-6 md:grid-cols-[120px_1fr]">
        <div className="relative h-40 overflow-hidden rounded-xl border border-violet/40 bg-gradient-to-br from-violet/50 to-slate-900">
          <Image src={draw.arcana.image} alt={draw.arcana.name} fill className="object-cover opacity-80" />
        </div>
        <div>
          <p className="text-5xl font-bold text-gold">{draw.number}</p>
          <h2 className="mt-1 text-2xl font-semibold">{draw.arcana.name}</h2>
          {draw.arcana.subtitle ? <p className="text-sm text-violet-200">{draw.arcana.subtitle}</p> : null}
          <p className="mt-3 text-slate-200">{draw.arcana.description}</p>
          <p className="mt-2 text-sm text-slate-400">{draw.arcana.symbolism}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {draw.arcana.keywords.map((keyword) => (
              <span key={keyword} className="rounded-md bg-violet/20 px-2 py-1 text-xs text-violet-100">#{keyword}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
