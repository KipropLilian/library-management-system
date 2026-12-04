export const MS_PER_DAY = 24 * 60 * 60 * 1000;

/**
 * Returns the fine owed for returning a book on `returnDate` when it was due on `dueDate`.
 *
 * - On time or early: 0.
 * - Late: `ratePerDay` for each day late. Any part of a day counts as a full day,
 *   so returning one hour late is charged one day.
 *
 * Throws a RangeError for invalid dates or a negative rate.
 */
export function calculateFine(dueDate: Date, returnDate: Date, ratePerDay: number): number {
  if (Number.isNaN(dueDate.getTime()) || Number.isNaN(returnDate.getTime())) {
    throw new RangeError('dueDate and returnDate must be valid dates');
  }
  if (!Number.isFinite(ratePerDay) || ratePerDay < 0) {
    throw new RangeError('ratePerDay must be a non-negative number');
  }

  const lateMs = returnDate.getTime() - dueDate.getTime();
  if (lateMs <= 0) return 0;

  const lateDays = Math.ceil(lateMs / MS_PER_DAY);
  // Round to cents so the stored value matches Decimal(10, 2).
  return Math.round(lateDays * ratePerDay * 100) / 100;
}
