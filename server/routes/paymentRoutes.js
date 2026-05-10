const express = require('express')
const router  = express.Router()
const {
  createPaymentIntent,
  confirmPayment,
  stripeWebhook,
} = require('../controller/paymentController')
const { protect } = require('../middleware/authMiddleware')

// ⚠️ Webhook MUST use raw body parser - register this specific route
router.post(
  '/webhook',
  express.raw({ type: 'application/json' }),
  stripeWebhook
)

router.post('/create-intent', protect, createPaymentIntent)
router.post('/confirm',       protect, confirmPayment)

module.exports = router