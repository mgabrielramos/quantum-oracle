import React from 'react';
import { RandomSource } from '@/domain/types';

const sourceMap: Record<RandomSource, { label: string; className: string }> = {
  quantum: {
    label: 'Fonte quântica',
    className: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30'
  },
  fallback_crypto: {
    label: 'Fallback criptográfico',
    className: 'bg-amber-500/15 text-amber-200 border-amber-400/30'
  }
};

export function SourceBadge({ source }: { source: RandomSource }) {
  const current = sourceMap[source];
  return <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${current.className}`}>{current.label}</span>;
}
