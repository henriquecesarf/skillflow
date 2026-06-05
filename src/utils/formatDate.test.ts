import { describe, expect, it } from 'vitest';
import { formatDate } from './formatDate';

describe('formatDate', () => {
  it('formats ISO date in pt-BR locale', () => {
    const formatted = formatDate('2026-05-15T12:00:00.000Z');
    expect(formatted).toMatch(/15/);
    expect(formatted).toMatch(/2026/);
  });
});
