const express    = require('express')
const cors       = require('cors')
const dotenv     = require('dotenv')
const connectDB  = require('./config/db')
const errorHandler = require('./middleware/errorHandler')

dotenv.config()
connectDB()

const app  = express()
const PORT = process.env.PORT || 5000

app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }))

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use('/api/auth',     require('./routes/authRoutes'))
app.use('/api/products', require('./routes/productRoutes'))
app.use('/api/orders',   require('./routes/orderRoutes'))
app.use('/api/payment',  require('./routes/paymentRoutes'))

app.get('/test', (req, res) =>
  res.json({ message: 'Server Running ✅' })
)

app.use(errorHandler)
app.listen(PORT, () =>
  console.log(`Server running on port ${PORT} ✅`)
)