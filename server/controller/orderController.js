const Order   = require('../models/Order')
const Product = require('../models/Product')

const createOrder = async (req, res) => {
  try {
    const { items, shippingAddress } = req.body
    if (!items?.length) {
      return res.status(400).json({ error: 'No items' })
    }

    const itemsPrice    = items.reduce((acc, i) => acc + i.price * i.quantity, 0)
    const shippingPrice = itemsPrice > 50 ? 0 : 10
    const taxPrice      = Number((0.08 * itemsPrice).toFixed(2))
    const totalPrice    = itemsPrice + shippingPrice + taxPrice

    const order = await Order.create({
      user: req.user._id,
      items,
      shippingAddress,
      itemsPrice,
      shippingPrice,
      taxPrice,
      totalPrice,
      paymentMethod: 'Stripe',
    })
    res.status(201).json(order)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .sort({ createdAt: -1 })
    res.json(orders)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('user', 'name email')
    if (!order) return res.status(404).json({ error: 'Not found' })
    res.json(order)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('user', 'name email')
      .sort({ createdAt: -1 })
    res.json(orders)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

const updateOrderStatus = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
    if (!order) return res.status(404).json({ error: 'Not found' })

    order.orderStatus = req.body.status
    if (req.body.status === 'Delivered') {
      order.isDelivered = true
      order.deliveredAt = Date.now()
    }
    if (req.body.status === 'Cancelled') {
      // Restore stock if cancelled
      if (order.isPaid) {
        for (const item of order.items) {
          await Product.findByIdAndUpdate(item.product, {
            $inc: { stock: item.quantity, sold: -item.quantity }
          })
        }
      }
    }

    const updated = await order.save()
    res.json(updated)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

const deleteOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
    if (!order) return res.status(404).json({ error: 'Not found' })
    await order.deleteOne()
    res.json({ message: 'Order deleted' })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

module.exports = {
  createOrder, getMyOrders,
  getOrderById, getAllOrders,
  updateOrderStatus, deleteOrder,
}