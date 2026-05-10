# ShopEase - E-Commerce Platform with Stripe

A full-stack e-commerce application built with React, Node.js/Express, MongoDB, and Stripe payment integration.

## Features

- 🛍️ **Product Catalog** - Browse and search products with detailed descriptions
- 🛒 **Shopping Cart** - Add/remove items and manage quantities
- 💳 **Stripe Payment Integration** - Secure payment processing
- 👤 **User Authentication** - Register, login, and manage profiles
- 📦 **Order Management** - Track orders and view order history
- 👨‍💼 **Admin Dashboard** - Add, edit, and manage products and orders
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile devices
- 🖼️ **Cloudinary Integration** - Image upload and management

## Tech Stack

### Frontend

- **React.js** - UI framework
- **CSS3** - Styling with responsive design
- **Context API** - State management
- **Axios** - HTTP client

### Backend

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication tokens
- **Stripe API** - Payment processing
- **Cloudinary** - Image hosting and management

## Project Structure

```
ecommerce-stripe/
├── client/                 # Frontend React application
│   ├── public/
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── context/        # Context providers (Auth, Cart)
│   │   ├── pages/          # Page components
│   │   ├── routes/         # Route protection
│   │   ├── services/       # API services
│   │   └── styles/         # Global styles
│   └── package.json
├── server/                 # Backend Node/Express application
│   ├── config/             # Configuration files
│   ├── controller/         # Route controllers
│   ├── middleware/         # Custom middlewares
│   ├── models/             # MongoDB schemas
│   ├── routes/             # API routes
│   ├── server.js           # Main server file
│   └── package.json
└── .gitignore
```

## Installation

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB
- Stripe account
- Cloudinary account

### Backend Setup

1. Navigate to the server directory:

```bash
cd server
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the server directory:

```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/shopease
JWT_SECRET=your_jwt_secret_key
PORT=5000
STRIPE_SECRET_KEY=your_stripe_secret_key
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_key
CLOUDINARY_API_SECRET=your_cloudinary_secret
CLIENT_URL=http://localhost:3000
```

4. Create admin user (run once):

```bash
node createAdmin.js
```

5. Start the server:

```bash
npm start
```

### Frontend Setup

1. Navigate to the client directory:

```bash
cd client
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the client directory:

```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_STRIPE_PUBLIC_KEY=your_stripe_publishable_key
```

4. Start the development server:

```bash
npm start
```

The application will open at `http://localhost:3000`

## Usage

### User Features

- **Register/Login** - Create an account or sign in
- **Browse Products** - View all products on the home page
- **Search Products** - Find products by name or category
- **Product Details** - Click on a product to see full details
- **Add to Cart** - Add items to your shopping cart
- **Checkout** - Proceed to payment with Stripe
- **My Orders** - View your order history

### Admin Features

- **Login as Admin** - Use admin@shopease.com / admin123456
- **Dashboard** - View orders and products overview
- **Manage Products** - Add, edit, and delete products
- **Manage Orders** - View and update order status
- **Upload Images** - Add product images via Cloudinary

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile

### Products

- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product details
- `POST /api/products` - Create product (admin)
- `PUT /api/products/:id` - Update product (admin)
- `DELETE /api/products/:id` - Delete product (admin)

### Orders

- `GET /api/orders` - Get user orders
- `POST /api/orders` - Create order
- `GET /api/orders/:id` - Get order details
- `GET /api/admin/orders` - Get all orders (admin)
- `PUT /api/admin/orders/:id` - Update order status (admin)

### Payment

- `POST /api/payment/create-checkout` - Create Stripe checkout session

## Environment Variables

### Server (.env)

```
MONGO_URI=              # MongoDB connection string
JWT_SECRET=             # Secret key for JWT tokens
PORT=                   # Server port (default: 5000)
STRIPE_SECRET_KEY=      # Stripe API secret key
STRIPE_WEBHOOK_SECRET=  # Stripe webhook secret
CLOUDINARY_CLOUD_NAME=  # Cloudinary cloud name
CLOUDINARY_API_KEY=     # Cloudinary API key
CLOUDINARY_API_SECRET=  # Cloudinary API secret
CLIENT_URL=             # Frontend URL
```

### Client (.env)

```
REACT_APP_API_URL=           # Backend API URL
REACT_APP_STRIPE_PUBLIC_KEY= # Stripe publishable key
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, email support@shopease.com or open an issue on GitHub.

---

**Note:** Make sure to never commit `.env` files to version control. Use `.env.example` for documentation of required variables.
