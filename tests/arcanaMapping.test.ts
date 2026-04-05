import { describe, expect, it } from 'vitest';
import { MAJOR_ARCANA, getArcanaById } from '@/data/majorArcana';

describe('major arcana mapping', () => {
  it('contains 22 cards mapped from 0..21', () => {
    expect(MAJOR_ARCANA).toHaveLength(22);
    MAJOR_ARCANA.forEach((card, index) => {
      expect(card.id).toBe(index);
      expect(getArcanaById(index).name).toBe(card.name);
    });
  });

  it('throws for invalid ids', () => {
    expect(() => getArcanaById(99)).toThrow();
  });
});
