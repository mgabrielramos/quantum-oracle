import { describe, expect, it } from 'vitest';
import { DrawArcanaService } from '@/application/services/drawArcanaService';
import { RandomByteProvider } from '@/domain/types';

class FailingProvider implements RandomByteProvider {
  name = 'anu_qrng';
  async getUint8() { throw new Error('network down'); }
  async healthCheck() { return { ok: false, details: 'down' }; }
}

class WorkingProvider implements RandomByteProvider {
  name = 'crypto_secure_local';
  async getUint8() { return { value: 22, latencyMs: 1 }; }
  async healthCheck() { return { ok: true, details: 'ok' }; }
}

describe('fallback behavior', () => {
  it('uses crypto fallback when quantum provider fails', async () => {
    const service = new DrawArcanaService({
      quantumProvider: new FailingProvider(),
      fallbackProvider: new WorkingProvider()
    });

    const draw = await service.draw();
    expect(draw.metadata.randomSource).toBe('fallback_crypto');
    expect(draw.metadata.providerStatus).toBe('fallback');
    expect(draw.number).toBe(0);
  });
});
