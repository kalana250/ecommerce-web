// ==========================================
// HOW STRIPE WORKS:
//
// 1. User fills cart & shipping details
// 2. Frontend calls backend to create
//    a "Payment Intent"
// 3. Backend creates Payment Intent with Stripe
//    and returns "clientSecret"
// 4. Frontend uses clientSecret with
//    Stripe Elements to show payment form
// 5. User enters card details
// 6. Stripe processes payment securely
// 7. Frontend gets confirmation
// 8. Frontend tells backend to update order
// ==========================================

const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY)
const Order  = require('../models/Order')

// ==========================================
// CREATE PAYMENT INTENT
// POST /api/payment/create-intent
// ==========================================
const createPaymentIntent = async (req, res) => {
  try {
    const { amount, orderId } = req.body

    // Amount must be in CENTS for Stripe
    // Example: $10.00 = 1000 cents
    const paymentIntent = await stripe.paymentIntents.create({
      amount:   Math.round(amount * 100),
      currency: 'usd',
      metadata: { orderId },
      automatic_payment_methods: { enabled: true },
    })

    res.json({
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id,
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

// ==========================================
// CONFIRM PAYMENT (after Stripe succeeds)
// POST /api/payment/confirm
// ==========================================
const confirmPayment = async (req, res) => {
  try {
    const { orderId, paymentIntentId } = req.body

    // Verify payment with Stripe
    const paymentIntent = await stripe.paymentIntents.retrieve(
      paymentIntentId
    )

    if (paymentIntent.status !== 'succeeded') {
      return res.status(400).json({ error: 'Payment not completed' })
    }

    // Update order in database
    const order = await Order.findById(orderId)
    if (!order) {
      return res.status(404).json({ error: 'Order not found' })
    }

    order.isPaid           = true
    order.paidAt           = Date.now()
    order.orderStatus      = 'Processing'
    order.paymentIntentId  = paymentIntentId

    // Reduce product stock
    const Product = require('../models/Product')
    for (const item of order.items) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: -item.quantity, sold: item.quantity }
      })
    }

    const updated = await order.save()
    res.json(updated)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

// ==========================================
// STRIPE WEBHOOK
// POST /api/payment/webhook
// Stripe calls this after payment events
// ==========================================
const stripeWebhook = async (req, res) => {
  const sig = req.headers['stripe-signature']

  let event
  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    )
  } catch (err) {
    return res.status(400).send(`Webhook Error: ${err.message}`)
  }

  // Handle payment success event
  if (event.type === 'payment_intent.succeeded') {
    const paymentIntent = event.data.object
    const orderId       = paymentIntent.metadata.orderId

    if (orderId) {
      const order = await Order.findById(orderId)
      if (order && !order.isPaid) {
        order.isPaid          = true
        order.paidAt          = Date.now()
        order.orderStatus     = 'Processing'
        order.paymentIntentId = paymentIntent.id
        await order.save()
      }
    }
  }

  res.json({ received: true })
}

module.exports = {
  createPaymentIntent,
  confirmPayment,
  stripeWebhook,
}