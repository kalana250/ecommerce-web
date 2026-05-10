// Run this ONCE to create admin user
// Save as: server/createAdmin.js

require('dotenv').config()
const mongoose = require('mongoose')
const User     = require('./models/User')

const createAdmin = async () => {
  await mongoose.connect(process.env.MONGO_URI)

  const exists = await User.findOne({ email: 'admin@shopease.com' })
  if (exists) {
    console.log('Admin already exists!')
    process.exit(0)
  }

  await User.create({
    name:     'Admin User',
    email:    'admin@shopease.com',
    password: 'admin123456',
    role:     'admin',
  })

  console.log('Admin created! ✅')
  console.log('Email:    admin@shopease.com')
  console.log('Password: admin123456')
  process.exit(0)
}

createAdmin().catch(console.error)