import { RandomByteProvider } from '@/domain/types';
import { env } from '@/lib/env';

interface AnuResponse {
  success: boolean;
  data: number[];
}

export class AnuQrngProvider implements RandomByteProvider {
  readonly name = 'anu_qrng';

  async getUint8(): Promise<{ value: number; latencyMs: number }> {
    const start = performance.now();
    const url = new URL(env.QRNG_API_URL);
    url.searchParams.set('length', String(env.QRNG_DATA_LENGTH));
    url.searchParams.set('type', env.QRNG_DATA_TYPE);

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), env.QRNG_TIMEOUT_MS);

    try {
      const response = await fetch(url.toString(), {
        method: 'GET',
        headers: { Accept: 'application/json' },
        cache: 'no-store',
        signal: controller.signal
      });

      if (!response.ok) {
        throw new Error(`QRNG status ${response.status}`);
      }

      const payload = (await response.json()) as AnuResponse;
      const value = payload.data?.[0];

      if (!payload.success || !Number.isInteger(value) || value < 0 || value > 255) {
        throw new Error('QRNG payload inválido');
      }

      return { value, latencyMs: performance.now() - start };
    } finally {
      clearTimeout(timeout);
    }
  }

  async healthCheck(): Promise<{ ok: boolean; details: string }> {
    try {
      await this.getUint8();
      return { ok: true, details: 'quantum provider reachable' };
    } catch (error) {
      const message = error instanceof Error ? error.message : 'unknown error';
      return { ok: false, details: message };
    }
  }
}
