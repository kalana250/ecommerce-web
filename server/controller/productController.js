const Product = require('../models/Product')
const { uploadToCloudinary } = require('../middleware/uploadMiddleware')
const cloudinary = require('../config/cloudinary')

const getProducts = async (req, res) => {
  try {
    const {
      keyword, category, minPrice,
      maxPrice, sort, page = 1, limit = 12,
    } = req.query

    const filter = { isActive: true }
    if (keyword) {
      filter.$or = [
        { name: { $regex: keyword, $options: 'i' } },
        { description: { $regex: keyword, $options: 'i' } },
      ]
    }
    if (category)  filter.category = category
    if (minPrice || maxPrice) {
      filter.price = {}
      if (minPrice) filter.price.$gte = Number(minPrice)
      if (maxPrice) filter.price.$lte = Number(maxPrice)
    }

    let sortOpt = { createdAt: -1 }
    if (sort === 'price-asc')  sortOpt = { price: 1 }
    if (sort === 'price-desc') sortOpt = { price: -1 }
    if (sort === 'popular')    sortOpt = { sold: -1 }
    if (sort === 'rating')     sortOpt = { rating: -1 }

    const pageNum  = Number(page)
    const limitNum = Number(limit)
    const total    = await Product.countDocuments(filter)
    const products = await Product.find(filter)
      .sort(sortOpt)
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum)

    res.json({
      products,
      page: pageNum,
      totalPages: Math.ceil(total / limitNum),
      total,
    })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
    if (!product) return res.status(404).json({ error: 'Not found' })
    res.json(product)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

const getFeaturedProducts = async (req, res) => {
  try {
    const products = await Product.find({
      featured: true, isActive: true,
    }).limit(8)
    res.json(products)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

const createProduct = async (req, res) => {
  try {
    const {
      name, description, price, originalPrice,
      category, brand, stock, featured,
    } = req.body

    let images = []
    if (req.files?.length > 0) {
      for (const file of req.files) {
        const result = await uploadToCloudinary(
          file.buffer, 'products'
        )
        images.push({
          url: result.secure_url,
          public_id: result.public_id,
        })
      }
    }

    const product = await Product.create({
      name, description,
      price: Number(price),
      originalPrice: Number(originalPrice) || 0,
      category, brand,
      stock: Number(stock),
      featured: featured === 'true',
      images,
    })
    res.status(201).json(product)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
    if (!product) return res.status(404).json({ error: 'Not found' })

    let images = product.images
    if (req.files?.length > 0) {
      for (const img of product.images) {
        if (img.public_id) await cloudinary.uploader.destroy(img.public_id)
      }
      images = []
      for (const file of req.files) {
        const result = await uploadToCloudinary(file.buffer, 'products')
        images.push({ url: result.secure_url, public_id: result.public_id })
      }
    }

    Object.assign(product, {
      name:          req.body.name          || product.name,
      description:   req.body.description   || product.description,
      price:         req.body.price         ? Number(req.body.price) : product.price,
      originalPrice: req.body.originalPrice ? Number(req.body.originalPrice) : product.originalPrice,
      category:      req.body.category      || product.category,
      brand:         req.body.brand         || product.brand,
      stock:         req.body.stock !== undefined ? Number(req.body.stock) : product.stock,
      featured:      req.body.featured !== undefined ? req.body.featured === 'true' : product.featured,
      isActive:      req.body.isActive !== undefined ? req.body.isActive === 'true' : product.isActive,
      images,
    })

    const updated = await product.save()
    res.json(updated)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
    if (!product) return res.status(404).json({ error: 'Not found' })
    for (const img of product.images) {
      if (img.public_id) await cloudinary.uploader.destroy(img.public_id)
    }
    await product.deleteOne()
    res.json({ message: 'Product deleted' })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

module.exports = {
  getProducts, getProductById,
  getFeaturedProducts, createProduct,
  updateProduct, deleteProduct,
}