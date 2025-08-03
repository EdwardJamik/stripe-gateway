# Stripe Payment Gateway API

A simple and secure Express.js API for creating Stripe checkout sessions with support for products, discounts, and payment processing.

### Environment Setup

Create `.env` file in the root directory:

```env
TEST_STRIPE_PUBLIC_KEY=pk_test_your_stripe_secret_key_here
TEST_STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key_here
STRIPE_PUBLIC_KEY=pk_live_your_stripe_secret_key_here
STRIPE_SECRET_KEY=sk_live_your_stripe_secret_key_here
SUCCESS_URL=https://example.com/success
ALLOWED_ORIGIN=*
PORT=5000
```
## 📚 API Documentation

### Endpoints

#### `POST /api/getPaymentLink`

Creates a Stripe checkout session and returns the payment URL.

**Request Body:**
```json
{
  "success_url": "https://yoursite.com/success",
  "discount": "PROMO20", // optional
  "product_data": [
    {
      "name": "Product Name", // required
      "description": "Product description", // optional
      "images": ["https://example.com/image.jpg"], // optional
      "unit_amount": 29.99, // required
      "quantity": 1 // required
    }
  ]
}
```

**Response:**
```json
{
  "url": "https://checkout.stripe.com/pay/cs_test_..."
}
```

**Error Response:**
```json
{
  "error": "Error message description"
}
```

## 📝 Usage Examples

### Basic Payment Link

```javascript
const response = await fetch('http://localhost:5000/api/getPaymentLink', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    success_url: 'https://yoursite.com/success',
    product_data: [{
      name: 'Premium Plan',
      unit_amount: 99.99,
      quantity: 1
    }]
  })
});

const data = await response.json();
// Redirect user to data.url
```
### Multiple Products with Discount

```javascript
const response = await fetch('http://localhost:5000/api/getPaymentLink', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    success_url: 'https://yoursite.com/success',
    discount: 'SUMMER20',
    product_data: [
      {
        name: 'Course Bundle',
        description: 'Complete programming course',
        unit_amount: 199.99,
        quantity: 1
      },
      {
        name: 'Extra Resources',
        unit_amount: 49.99,
        quantity: 1
      }
    ]
  })
});
```

### Frontend integration in the `test.html` file

## 🐛 Error Handling

The API returns appropriate HTTP status codes:

- `200` - Success
- `400` - Bad Request (validation errors)
- `404` - Route not found
- `500` - Internal server error
