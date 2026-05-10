const express = require('express')
const router  = express.Router()
const {
  createOrder, getMyOrders, getOrderById,
  getAllOrders, updateOrderStatus, deleteOrder,
} = require('../controller/orderController')
const { protect } = require('../middleware/authMiddleware')
const { admin }   = require('../middleware/adminMiddleware')

router.post('/',           protect, createOrder)
router.get('/my-orders',   protect, getMyOrders)
router.get('/:id',         protect, getOrderById)
router.get('/',            protect, admin, getAllOrders)
router.put('/:id/status',  protect, admin, updateOrderStatus)
router.delete('/:id',      protect, admin, deleteOrder)

module.exports = router