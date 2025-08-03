/**
 * Converts amount to smallest currency units (cents, kopecks, etc.)
 * @param amount - Amount in main currency units
 * @returns Amount in smallest currency units
 */

export function convertToStripeAmount(amount: number): number {
	return Math.round(amount * 100);
}