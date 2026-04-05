'use client';

import React, { useEffect, useState } from 'react';
import { ArcanaCard } from '@/components/ArcanaCard';
import { HistoryList } from '@/components/HistoryList';
import { DrawResult } from '@/domain/types';

interface ApiDrawResponse {
  success: boolean;
  draw?: DrawResult;
  error?: string;
}

interface ApiHistoryResponse {
  success: boolean;
  history: DrawResult[];
}

export default function HomePage() {
  const [draw, setDraw] = useState<DrawResult | null>(null);
  const [history, setHistory] = useState<DrawResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function loadHistory() {
    const response = await fetch('/api/history', { cache: 'no-store' });
    const json = (await response.json()) as ApiHistoryResponse;
    if (json.success) {
      setHistory(json.history);
    }
  }

  async function handleDraw() {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/draw', { method: 'GET', cache: 'no-store' });
      const json = (await response.json()) as ApiDrawResponse;
      if (!json.success || !json.draw) {
        throw new Error(json.error ?? 'Falha ao sortear arcano.');
      }
      setDraw(json.draw);
      await loadHistory();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro desconhecido');
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    void loadHistory();
  }, []);

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-8 px-4 py-10 md:px-8">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-[0.2em] text-gold">Quantum Oracle</p>
        <h1 className="text-3xl font-bold md:text-4xl">Sorteio de Arcanos com QRNG sem viés</h1>
        <p className="max-w-2xl text-slate-300">Número uniforme entre 0 e 21 com rejection sampling e fallback criptográfico seguro.</p>
      </header>

      <ArcanaCard draw={draw} />

      <div>
        <button
          type="button"
          onClick={handleDraw}
          disabled={isLoading}
          className="rounded-xl bg-gradient-to-r from-violet to-gold px-6 py-3 text-sm font-semibold text-slate-950 shadow-mystic transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isLoading ? 'Canalizando...' : 'Sortear Arcano'}
        </button>
        {error ? <p className="mt-3 text-sm text-rose-300">{error}</p> : null}
      </div>

      <HistoryList history={history} />
    </main>
  );
}
