import { stripe } from "../config/stripe";

export async function getDiscount(code: string | undefined): Promise<string | null> {
	try {
		const promoCodes = await stripe.promotionCodes.list({
			code: code,
			limit: 1,
			active: true,
		});

		if (promoCodes.data.length === 0) {
			return null;
		}

		return promoCodes.data[0].id;
	} catch (error) {
		console.error('Error fetching promotion code:', error);
		return null;
	}
}