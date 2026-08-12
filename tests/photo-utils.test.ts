import { describe, it, expect } from 'vitest';
import { clampCrop, getDefaultCrop } from '../src/lib/photo-utils';

describe('Photo Crop Math', () => {
  it('returns default crop values', () => {
    const crop = getDefaultCrop();
    expect(crop).toEqual({ x: 0, y: 0, zoom: 0.95 });
  });

  it('clamps crop values within valid bounds', () => {
    const outOfBounds = { x: 100, y: -80, zoom: 5 };
    const clamped = clampCrop(outOfBounds);
    expect(clamped.x).toBe(50);
    expect(clamped.y).toBe(-50);
    expect(clamped.zoom).toBe(3);
  });
});
