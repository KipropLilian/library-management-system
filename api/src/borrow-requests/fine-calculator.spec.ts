import { calculateFine } from './fine-calculator';

describe('calculateFine', () => {
  const dueDate = new Date('2026-01-10T00:00:00Z');
  const RATE = 0.5;

  it('returns 0 for an on-time return', () => {
    expect(calculateFine(dueDate, new Date('2026-01-10T00:00:00Z'), RATE)).toBe(0);
  });

  it('returns 0 for an early return', () => {
    expect(calculateFine(dueDate, new Date('2026-01-08T12:00:00Z'), RATE)).toBe(0);
  });

  it('charges the daily rate for each day late', () => {
    expect(calculateFine(dueDate, new Date('2026-01-13T00:00:00Z'), RATE)).toBe(1.5);
  });

  it('charges a full day for a return that is only an hour late', () => {
    expect(calculateFine(dueDate, new Date('2026-01-10T01:00:00Z'), RATE)).toBe(0.5);
  });

  it('rejects a negative rate', () => {
    expect(() => calculateFine(dueDate, dueDate, -1)).toThrow(RangeError);
  });

  it('rejects an invalid date', () => {
    expect(() => calculateFine(new Date('not a date'), dueDate, RATE)).toThrow(RangeError);
  });
});
