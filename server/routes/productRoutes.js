const express  = require('express')
const router   = express.Router()
const {
  getProducts, getProductById, getFeaturedProducts,
  createProduct, updateProduct, deleteProduct,
} = require('../controller/productController')
const { protect } = require('../middleware/authMiddleware')
const { admin }   = require('../middleware/adminMiddleware')
const { upload }  = require('../middleware/uploadMiddleware')

router.get('/',          getProducts)
router.get('/featured',  getFeaturedProducts)
router.get('/:id',       getProductById)
router.post('/',         protect, admin, upload.array('images', 5), createProduct)
router.put('/:id',       protect, admin, upload.array('images', 5), updateProduct)
router.delete('/:id',    protect, admin, deleteProduct)

module.exports = router