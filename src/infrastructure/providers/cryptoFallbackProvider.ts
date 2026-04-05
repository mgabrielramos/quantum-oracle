import { randomBytes } from 'node:crypto';
import { RandomByteProvider } from '@/domain/types';

export class CryptoFallbackProvider implements RandomByteProvider {
  readonly name = 'crypto_secure_local';

  async getUint8(): Promise<{ value: number; latencyMs: number }> {
    const start = performance.now();
    const buffer = randomBytes(1);
    return { value: buffer[0], latencyMs: performance.now() - start };
  }

  async healthCheck(): Promise<{ ok: boolean; details: string }> {
    return { ok: true, details: 'crypto fallback ready' };
  }
}
