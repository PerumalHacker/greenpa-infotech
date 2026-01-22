# Greenpa Infotech - Backend API

Backend REST API for Greenpa Infotech IT Sales & Services platform built with Node.js, Express, and MongoDB.

## 🚀 Features

- **Authentication & Authorization** with JWT
- **User Management** (Registration, Login, Profile)
- **Service Management** (CRUD operations)
- **Product Management** (E-commerce functionality)
- **Booking System** (Service appointment scheduling)
- **Admin Dashboard** (Statistics and management)
- **Role-based Access Control** (User & Admin roles)

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas account
- npm or yarn

## 🛠️ Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
# Copy the example env file
cp .env.example .env

# Edit .env and update the following:
# - MONGODB_URI: Your MongoDB Atlas connection string
# - JWT_SECRET: A strong random secret key
```

## ⚙️ Configuration

Update the `.env` file with your MongoDB Atlas credentials:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/greenpa-infotech?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:5173
```

### Getting MongoDB Atlas Connection String:

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Click "Connect" → "Connect your application"
4. Copy the connection string
5. Replace `<username>` and `<password>` with your database credentials

## 🚀 Running the Server

Development mode (with auto-restart):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

The server will start on `http://localhost:5000`

## 📡 API Endpoints

### Authentication (`/api/auth`)
- `POST /register` - Register new user
- `POST /login` - User login
- `GET /me` - Get current user (Protected)
- `PUT /profile` - Update user profile (Protected)

### Services (`/api/services`)
- `GET /` - Get all services
- `GET /:id` - Get service by ID
- `POST /` - Create service (Admin only)
- `PUT /:id` - Update service (Admin only)
- `DELETE /:id` - Delete service (Admin only)

### Products (`/api/products`)
- `GET /` - Get all products (supports filtering, search, pagination)
- `GET /categories/list` - Get all categories
- `GET /:identifier` - Get product by ID or slug
- `POST /` - Create product (Admin only)
- `PUT /:id` - Update product (Admin only)
- `DELETE /:id` - Delete product (Admin only)

### Bookings (`/api/bookings`)
- `GET /my-bookings` - Get user's bookings (Protected)
- `GET /` - Get all bookings (Admin only)
- `GET /:id` - Get booking by ID (Protected)
- `POST /` - Create new booking (Protected)
- `PUT /:id/status` - Update booking status (Admin only)
- `POST /:id/notes` - Add note to booking (Admin only)
- `PUT /:id/cancel` - Cancel booking (Protected)

### Admin (`/api/admin`)
- `GET /stats` - Get dashboard statistics (Admin only)
- `GET /users` - Get all users (Admin only)
- `PUT /users/:id/role` - Update user role (Admin only)
- `PUT /users/:id/status` - Toggle user status (Admin only)
- `DELETE /users/:id` - Delete user (Admin only)

## 🔐 Authentication

Protected routes require a JWT token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## 📁 Project Structure

```
backend/
├── controllers/        # Request handlers
│   ├── auth.controller.js
│   ├── service.controller.js
│   ├── product.controller.js
│   ├── booking.controller.js
│   └── admin.controller.js
├── models/            # MongoDB schemas
│   ├── User.js
│   ├── Service.js
│   ├── Product.js
│   └── Booking.js
├── routes/            # API routes
│   ├── auth.routes.js
│   ├── service.routes.js
│   ├── product.routes.js
│   ├── booking.routes.js
│   └── admin.routes.js
├── middleware/        # Custom middleware
│   └── auth.js
├── .env              # Environment variables
├── .env.example      # Environment template
├── server.js         # Entry point
└── package.json      # Dependencies
```

## 🧪 Testing the API

You can test the API using:
- Postman
- Thunder Client (VS Code extension)
- cURL
- Or directly from your React frontend

Example login request:
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "user@example.com", "password": "password123"}'
```

## 📝 Notes

- Default admin account should be created manually in MongoDB
- All passwords are hashed using bcrypt
- JWT tokens expire after 7 days (configurable)
- CORS is enabled for frontend communication

## 🔧 Troubleshooting

### MongoDB Connection Issues
- Verify your MongoDB Atlas connection string
- Check if your IP is whitelisted in MongoDB Atlas
- Ensure network access is configured properly

### Port Already in Use
- Change the PORT in `.env` file
- Or kill the process using port 5000

## 📄 License

ISC
