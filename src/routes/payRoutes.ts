import { Router, Request, Response } from "express";
import {convertToStripeAmount} from "../utils/convert";
import {getDiscount} from "../utils/getDiscount";
import { stripe } from "../config/stripe";

const router = Router();

interface ProductItem {
	name: string;
	description?: string;
	images?: string[];
	currency: string;
	unit_amount: number;
	quantity: number;
}
interface PaymentData {
	success_url: string;
	discount?: string;
	product_data: ProductItem[];
}

router.post("/getPaymentLink", async (req: Request, res: Response) => {
	try {
		const { success_url, discount, product_data }: PaymentData = req.body;

		if (!product_data || !Array.isArray(product_data) || product_data.length === 0) {
			return res.status(400).json({ error: "product_data is required and must be a non-empty array" });
		}

		if (discount && typeof discount !== "string") {
			return res.status(400).json({ error: "Discount must be a promotion code string" });
		}

		const line_items = product_data.map((item) => ({
			price_data: {
				currency: 'usd',
				product_data: {
					name: item.name,
					description: item.description,
					images: item.images || [],
				},
				unit_amount: convertToStripeAmount(item.unit_amount),
			},
			quantity: item.quantity,
		}));

		const sessionParams: any = {
			payment_method_types: ['bancontact', 'card', 'eps', 'ideal', 'p24', 'sepa_debit'],
			line_items,
			mode: 'payment',
			success_url: success_url || `${process.env.SUCCESS_URL}`,
			expires_at: Math.floor(Date.now() / 1000) + 3600
		};

		if (discount) {
			sessionParams.discounts = [{ promotion_code: await getDiscount(discount) }];
		}

		const session = await stripe.checkout.sessions.create(sessionParams);

		res.status(200).json({ url: session.url });

	} catch (error) {
		console.error("Stripe session creation failed:", error);
		res.status(500).json({ error: "Failed to create Stripe session" });
	}
});

export default router;