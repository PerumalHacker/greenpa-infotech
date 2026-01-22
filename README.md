# 🌿 Greenpa Infotech - IT Sales & Services Platform

A modern full-stack web application for IT sales and services built with React, Node.js, Express, and MongoDB.

![Tech Stack](https://img.shields.io/badge/React-19.2.0-blue)
![Node.js](https://img.shields.io/badge/Node.js-Express-green)
![MongoDB](https://img.shields.io/badge/Database-MongoDB-brightgreen)
![License](https://img.shields.io/badge/License-ISC-yellow)

## 🚀 Features

### Frontend
- 🎨 Modern, responsive UI with Framer Motion animations
- 🛍️ E-commerce product catalog with filtering and search
- 📅 Service booking system
- 👤 User authentication and profile management
- 🔐 Role-based access control (User & Admin)
- 📊 Admin dashboard for management

### Backend
- 🔒 Secure JWT authentication
- 📡 RESTful API architecture
- 🗄️ MongoDB database with Mongoose ODM
- 👥 User management system
- 🛠️ Service CRUD operations
- 📦 Product inventory management
- 📝 Booking system with status tracking
- 📈 Admin analytics and statistics

## 🛠️ Tech Stack

### Frontend
- **React** 19.2.0 - Modern UI library
- **Vite** - Lightning-fast build tool
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **Framer Motion** - Smooth animations
- **React Icons** - Icon library

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB Atlas** - Cloud database
- **Mongoose** - MongoDB object modeling
- **JWT** - Secure authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas account (free tier available)

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/greenpa-infotech.git
cd greenpa-infotech
```

### 2. Setup MongoDB Atlas

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Get your connection string
4. Update `backend/.env` with your MongoDB URI

See detailed instructions in [`SETUP_GUIDE.md`](./SETUP_GUIDE.md)

### 3. Install Dependencies

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd ..
npm install
```

### 4. Configure Environment Variables

**Backend** (`backend/.env`):
```env
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secret_key
PORT=5000
CLIENT_URL=http://localhost:5173
```

**Frontend** (`.env`):
```env
VITE_API_URL=http://localhost:5000/api
```

### 5. Seed Database (First Time Only)

```bash
cd backend
npm run seed
```

This creates:
- Admin user: `admin@greenpa.com` / `admin123`
- Regular user: `user@example.com` / `user123`
- Sample services and products

### 6. Start Development Servers

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

### 7. Access the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000/api

## 📁 Project Structure

```
greenpa-infotech/
├── backend/                    # Backend API
│   ├── controllers/           # Request handlers
│   ├── models/               # Database models
│   ├── routes/               # API routes
│   ├── middleware/           # Custom middleware
│   ├── server.js            # Entry point
│   ├── seed.js              # Database seeding
│   └── package.json         # Backend dependencies
├── src/                       # Frontend source
│   ├── components/          # React components
│   ├── pages/              # Page components
│   ├── context/            # React contexts
│   ├── services/           # API services
│   ├── utils/              # Utilities
│   ├── App.jsx            # Main component
│   └── main.jsx           # Entry point
├── public/                   # Static assets
├── .env                     # Frontend env vars
└── package.json            # Frontend dependencies
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user (Protected)
- `PUT /api/auth/profile` - Update profile (Protected)

### Services
- `GET /api/services` - Get all services
- `GET /api/services/:id` - Get service by ID
- `POST /api/services` - Create service (Admin)
- `PUT /api/services/:id` - Update service (Admin)
- `DELETE /api/services/:id` - Delete service (Admin)

### Products
- `GET /api/products` - Get products (with filters)
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

### Bookings
- `GET /api/bookings/my-bookings` - Get user bookings (Protected)
- `GET /api/bookings` - Get all bookings (Admin)
- `POST /api/bookings` - Create booking (Protected)
- `PUT /api/bookings/:id/status` - Update status (Admin)

### Admin
- `GET /api/admin/stats` - Dashboard statistics (Admin)
- `GET /api/admin/users` - Get all users (Admin)
- `PUT /api/admin/users/:id/role` - Update user role (Admin)

For complete API documentation, see [`backend/README.md`](./backend/README.md)

## 👥 Default Users

After running the seed script:

**Admin:**
- Email: `admin@greenpa.com`
- Password: `admin123`

**User:**
- Email: `user@example.com`
- Password: `user123`

## 📚 Documentation

- [`SETUP_GUIDE.md`](./SETUP_GUIDE.md) - Detailed setup instructions
- [`QUICK_START.md`](./QUICK_START.md) - Quick reference guide
- [`backend/README.md`](./backend/README.md) - Backend API documentation

## 🧪 Testing

You can test the API using:
- Postman
- Thunder Client (VS Code extension)
- cURL commands

Example:
```bash
# Test API health
curl http://localhost:5000/api/health

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@greenpa.com","password":"admin123"}'
```

## 🎯 Features Roadmap

- [x] User authentication & authorization
- [x] Service management
- [x] Product catalog
- [x] Booking system
- [x] Admin dashboard
- [ ] Payment integration
- [ ] Email notifications
- [ ] Order management
- [ ] Customer reviews
- [ ] Real-time chat support

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the ISC License.

## 🆘 Support

For issues and questions:
1. Check the documentation in [`SETUP_GUIDE.md`](./SETUP_GUIDE.md)
2. Review the API documentation
3. Check browser console and backend logs
4. Open an issue on GitHub

## 👨‍💻 Developer

**Greenpa Infotech**
- Website: Coming Soon
- Location: Chennai, Tamil Nadu

---

**Made with ❤️ using React, Node.js, and MongoDB**
