if (!process.env.TEST_STRIPE_SECRET_KEY) {
	throw new Error('TEST_STRIPE_SECRET_KEY is required');
}

export const stripe = require('stripe')(`${process.env.TEST_STRIPE_SECRET_KEY}`);