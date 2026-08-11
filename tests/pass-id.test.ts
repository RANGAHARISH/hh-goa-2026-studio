import { describe, it, expect } from 'vitest';
import { generatePassId, isValidPassId } from '../src/lib/pass-id';

describe('Pass ID Generator', () => {
  it('generates a pass ID that does NOT contain visually confusing characters 0, O, 1, I', () => {
    for (let i = 0; i < 50; i++) {
      const passId = generatePassId();
      expect(passId).not.toMatch(/[0O1I]/);
    }
  });

  it('validates pass ID format correctly', () => {
    const validId = generatePassId();
    expect(isValidPassId(validId)).toBe(true);
    expect(isValidPassId('HH26-INVALID0')).toBe(false);
    expect(isValidPassId('HH26-INVALIDO')).toBe(false);
  });
});
