import { describe, it, expect, vi } from 'vitest';
import { formatCurrency } from '../src/utils/formatCurrency';

describe('formatCurrency', () => {
  it('formats as USD with two decimals by default', () => {
    expect(formatCurrency(22.3)).toBe('$22.30');
    expect(formatCurrency(0)).toBe('$0.00');
  });

  it('groups thousands', () => {
    expect(formatCurrency(1234.5)).toBe('$1,234.50');
  });

  it('returns $0.00 for NaN input', () => {
    expect(formatCurrency(NaN)).toBe('$0.00');
  });

  it('accepts explicit currency and locale', () => {
    const formatted = formatCurrency(1234.5, 'EUR', 'de-DE');
    expect(formatted).toContain('1.234,50');
    expect(formatted).toContain('€');
  });

  it('falls back to a plain dollar string when Intl rejects the currency', () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});
    try {
      expect(formatCurrency(10, 'NOT_A_CODE')).toBe('$10.00');
    } finally {
      consoleError.mockRestore();
    }
  });
});
