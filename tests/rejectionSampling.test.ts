import { describe, expect, it } from 'vitest';
import { ACCEPTANCE_LIMIT_UINT8, DrawArcanaService } from '@/application/services/drawArcanaService';
import { RandomByteProvider } from '@/domain/types';

class StubProvider implements RandomByteProvider {
  name = 'stub';
  private cursor = 0;
  constructor(private readonly seq: number[]) {}
  async getUint8() {
    const value = this.seq[this.cursor++] ?? 0;
    return { value, latencyMs: 1 };
  }
  async healthCheck() { return { ok: true, details: 'ok' }; }
}

describe('rejection sampling', () => {
  it('rejects values >= 242 before modulo 22', async () => {
    const quantum = new StubProvider([250, 244, 241]);
    const fallback = new StubProvider([1]);
    const service = new DrawArcanaService({ quantumProvider: quantum, fallbackProvider: fallback });
    const draw = await service.draw();

    expect(ACCEPTANCE_LIMIT_UINT8).toBe(242);
    expect(draw.metadata.rejectionCount).toBe(2);
    expect(draw.metadata.rawValue).toBe(241);
    expect(draw.number).toBe(21);
    expect(draw.metadata.randomSource).toBe('quantum');
  });
});
