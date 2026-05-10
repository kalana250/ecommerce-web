const mongoose = require('mongoose')

const orderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  orderId: { type: String, unique: true },
  items: [{
    product:  { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    name:     { type: String, required: true },
    image:    { type: String },
    price:    { type: Number, required: true },
    quantity: { type: Number, required: true },
  }],
  shippingAddress: {
    firstName: { type: String, required: true },
    lastName:  { type: String, required: true },
    email:     { type: String, required: true },
    phone:     { type: String, required: true },
    street:    { type: String, required: true },
    city:      { type: String, required: true },
    state:     { type: String, required: true },
    zipCode:   { type: String },
    country:   { type: String, default: 'United States' },
  },
  paymentMethod:  { type: String, default: 'Stripe' },
  paymentIntentId: { type: String },
  itemsPrice:    { type: Number, required: true },
  shippingPrice: { type: Number, default: 0 },
  taxPrice:      { type: Number, default: 0 },
  totalPrice:    { type: Number, required: true },
  orderStatus: {
    type: String,
    enum: [
      'Pending','Processing',
      'Shipped','Delivered','Cancelled',
    ],
    default: 'Pending',
  },
  isPaid:       { type: Boolean, default: false },
  paidAt:       Date,
  isDelivered:  { type: Boolean, default: false },
  deliveredAt:  Date,
}, { timestamps: true })

orderSchema.pre('save', async function() {
  if (!this.orderId) {
    this.orderId = 'ORD-' + Date.now() + '-' +
      Math.random().toString(36).substr(2, 9).toUpperCase()
  }
})


module.exports = mongoose.model('Order', orderSchema)