const User = require('../models/User')
const jwt  = require('jsonwebtoken')

const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE,
  })

const registerUser = async (req, res) => {
  try {
    const { name, email, password, phone } = req.body
    if (await User.findOne({ email })) {
      return res.status(400).json({ error: 'User already exists' })
    }
    const user = await User.create({ name, email, password, phone })
    res.status(201).json({
      _id: user._id, name: user.name,
      email: user.email, role: user.role,
      token: generateToken(user._id),
    })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body
    const user = await User.findOne({ email })
    if (user && await user.matchPassword(password)) {
      res.json({
        _id: user._id, name: user.name,
        email: user.email, role: user.role,
        token: generateToken(user._id),
      })
    } else {
      res.status(401).json({ error: 'Invalid credentials' })
    }
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
    res.json({
      _id: user._id, name: user.name,
      email: user.email, role: user.role,
      phone: user.phone, address: user.address,
    })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

module.exports = { registerUser, loginUser, getProfile }