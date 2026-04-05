import React from 'react';
import { DrawResult } from '@/domain/types';
import { SourceBadge } from './SourceBadge';

export function HistoryList({ history }: { history: DrawResult[] }) {
  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-950/60 p-6">
      <h3 className="mb-4 text-lg font-semibold">Histórico recente</h3>
      {history.length === 0 ? (
        <p className="text-sm text-slate-400">Nenhum sorteio registrado ainda.</p>
      ) : (
        <ul className="space-y-3">
          {history.map((item) => (
            <li key={`${item.timestamp}-${item.number}`} className="rounded-lg border border-slate-800 bg-slate-900/70 p-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-medium text-slate-100">{item.number} — {item.arcana.name}</p>
                <SourceBadge source={item.metadata.randomSource} />
              </div>
              <p className="mt-1 text-xs text-slate-400">{new Date(item.timestamp).toLocaleString('pt-BR')} • status provedor: {item.metadata.providerStatus}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
