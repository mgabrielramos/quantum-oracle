export type RandomSource = 'quantum' | 'fallback_crypto';

export interface Arcana {
  id: number;
  name: string;
  subtitle?: string;
  description: string;
  symbolism: string;
  keywords: string[];
  image: string;
}

export interface DrawMetadata {
  randomSource: RandomSource;
  provider: string;
  providerStatus: 'ok' | 'error' | 'fallback';
  unbiased: true;
  rawValue: number;
  rejectionCount: number;
  latencyMs: number;
}

export interface DrawResult {
  number: number;
  arcana: Arcana;
  timestamp: string;
  metadata: DrawMetadata;
}

export interface RandomByteProvider {
  name: string;
  getUint8(): Promise<{ value: number; latencyMs: number }>;
  healthCheck(): Promise<{ ok: boolean; details: string }>;
}
