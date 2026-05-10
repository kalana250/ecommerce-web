const mongoose = require('mongoose')

const reviewSchema = new mongoose.Schema({
  user:    { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  name:    { type: String, required: true },
  rating:  { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String, required: true },
}, { timestamps: true })

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: 0,
  },
  originalPrice: { type: Number, default: 0 },
  category: {
    type: String,
    required: true,
    enum: [
      'Electronics','Clothing','Books',
      'Home','Sports','Beauty','Toys','Other',
    ],
  },
  brand:  { type: String, default: '' },
  images: [{
    url:       { type: String, required: true },
    public_id: { type: String },
  }],
  stock:      { type: Number, required: true, min: 0, default: 0 },
  sold:       { type: Number, default: 0 },
  reviews:    [reviewSchema],
  rating:     { type: Number, default: 0 },
  numReviews: { type: Number, default: 0 },
  featured:   { type: Boolean, default: false },
  isActive:   { type: Boolean, default: true },
}, { timestamps: true })

module.exports = mongoose.model('Product', productSchema)