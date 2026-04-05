import { describe, expect, it } from 'vitest';
import { GET } from '@/app/api/draw/route';

describe('/api/draw', () => {
  it('returns success payload with draw data', async () => {
    const response = await GET();
    expect(response.status).toBe(200);
    const json = await response.json();
    expect(json.success).toBe(true);
    expect(json.draw.number).toBeGreaterThanOrEqual(0);
    expect(json.draw.number).toBeLessThanOrEqual(21);
    expect(json.draw.metadata.unbiased).toBe(true);
  });
});
