# 🎨 Project Architecture Visualization

## 📦 Complete File Structure

```
greenpa-infotech/
│
├── 📁 backend/                           # Node.js + Express Backend
│   ├── 📁 controllers/                   # Business Logic Layer
│   │   ├── auth.controller.js           # User authentication & JWT
│   │   ├── service.controller.js        # Service CRUD operations
│   │   ├── product.controller.js        # Product management
│   │   ├── booking.controller.js        # Booking system
│   │   └── admin.controller.js          # Admin dashboard & stats
│   │
│   ├── 📁 models/                        # MongoDB Schemas
│   │   ├── User.js                      # User schema (bcrypt hashing)
│   │   ├── Service.js                   # Service schema
│   │   ├── Product.js                   # Product schema (with slug)
│   │   └── Booking.js                   # Booking schema
│   │
│   ├── 📁 routes/                        # API Endpoints
│   │   ├── auth.routes.js               # /api/auth/*
│   │   ├── service.routes.js            # /api/services/*
│   │   ├── product.routes.js            # /api/products/*
│   │   ├── booking.routes.js            # /api/bookings/*
│   │   └── admin.routes.js              # /api/admin/*
│   │
│   ├── 📁 middleware/                    # Custom Middleware
│   │   └── auth.js                      # JWT & RBAC middleware
│   │
│   ├── 📁 node_modules/                  # Dependencies (103 packages)
│   ├── 📄 .env                          # Environment variables ⚠️ SECRET
│   ├── 📄 .env.example                  # Environment template
│   ├── 📄 .gitignore                    # Git ignore rules
│   ├── 📄 server.js                     # Express server entry point
│   ├── 📄 seed.js                       # Database seeding script
│   ├── 📄 package.json                  # Backend dependencies
│   ├── 📄 package-lock.json             # Dependency lock file
│   └── 📄 README.md                     # Backend documentation
│
├── 📁 src/                               # React Frontend Source
│   ├── 📁 components/                    # Reusable Components
│   │   ├── 📁 home/                     # Home page components
│   │   ├── 📁 layout/                   # Layout components
│   │   │   ├── Navbar.jsx              # Navigation bar
│   │   │   └── Footer.jsx              # Footer
│   │   └── 📁 products/                 # Product components
│   │
│   ├── 📁 pages/                         # Page Components
│   │   ├── Home.jsx                     # Homepage
│   │   ├── Services.jsx                 # Services page
│   │   ├── Shop.jsx                     # Products listing
│   │   ├── Booking.jsx                  # Booking form
│   │   └── AdminDashboard.jsx           # Admin panel
│   │
│   ├── 📁 context/                       # React Context (State)
│   │   └── AuthContext.jsx              # 🆕 Authentication state
│   │
│   ├── 📁 services/                      # API Integration
│   │   └── api.service.js               # 🆕 API endpoints wrapper
│   │
│   ├── 📁 utils/                         # Utility Functions
│   │   └── api.js                       # 🆕 Axios instance + interceptors
│   │
│   ├── 📁 styles/                        # CSS Stylesheets
│   ├── 📁 data/                          # Static data
│   ├── 📁 assets/                        # Images, icons
│   ├── 📄 App.jsx                       # Main App component
│   ├── 📄 main.jsx                      # Entry point (updated)
│   └── 📄 index.css                     # Global styles
│
├── 📁 public/                            # Static Assets
├── 📁 node_modules/                      # Frontend Dependencies
│
├── 📄 .env                              # 🆕 Frontend env vars ⚠️
├── 📄 .env.example                      # 🆕 Frontend env template
├── 📄 .gitignore                        # Updated with .env
├── 📄 index.html                        # HTML entry point
├── 📄 vite.config.js                    # Vite configuration
├── 📄 eslint.config.js                  # ESLint rules
├── 📄 package.json                      # Frontend dependencies
├── 📄 package-lock.json                 # Dependency lock
│
├── 📄 README.md                         # 🆕 Main project README
├── 📄 SETUP_GUIDE.md                    # 🆕 Complete setup guide
├── 📄 QUICK_START.md                    # 🆕 Quick reference
├── 📄 IMPLEMENTATION_SUMMARY.md         # 🆕 What we built
├── 📄 CHECKLIST.md                      # 🆕 Setup checklist
└── 📄 ARCHITECTURE.md                   # 🆕 This file

🆕 = Newly created files
⚠️ = Contains sensitive data (not committed to git)
```

---

## 🔄 Data Flow Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                         USER                                 │
│                    (Web Browser)                             │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ↓
┌─────────────────────────────────────────────────────────────┐
│                   REACT FRONTEND                             │
│                  (localhost:5173)                            │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Components (UI Layer)                                │  │
│  │  • Navbar, Footer, Cards, Forms                       │  │
│  └────────────────┬─────────────────────────────────────┘  │
│                   ↓                                          │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Pages (View Layer)                                   │  │
│  │  • Home, Services, Shop, Booking, Admin              │  │
│  └────────────────┬─────────────────────────────────────┘  │
│                   ↓                                          │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Context (State Management)                           │  │
│  │  • AuthContext: user, login, logout, token           │  │
│  └────────────────┬─────────────────────────────────────┘  │
│                   ↓                                          │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  API Service (Data Layer)                             │  │
│  │  • authAPI, servicesAPI, productsAPI                  │  │
│  │  • bookingsAPI, adminAPI                              │  │
│  └────────────────┬─────────────────────────────────────┘  │
│                   ↓                                          │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Axios Instance (HTTP Client)                         │  │
│  │  • Request interceptor: Add JWT token                 │  │
│  │  • Response interceptor: Handle errors                │  │
│  └────────────────┬─────────────────────────────────────┘  │
└───────────────────┼──────────────────────────────────────────┘
                    │
              HTTP Requests
         (REST API with JSON)
         Headers: Authorization
                    │
                    ↓
┌─────────────────────────────────────────────────────────────┐
│                  EXPRESS BACKEND                             │
│                 (localhost:5000)                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Middleware Layer                                     │  │
│  │  • CORS: Allow frontend origin                        │  │
│  │  • JSON parser                                        │  │
│  │  • Auth middleware: Verify JWT                        │  │
│  └────────────────┬─────────────────────────────────────┘  │
│                   ↓                                          │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Routes (API Endpoints)                               │  │
│  │  • /api/auth                                          │  │
│  │  • /api/services                                      │  │
│  │  • /api/products                                      │  │
│  │  • /api/bookings                                      │  │
│  │  • /api/admin                                         │  │
│  └────────────────┬─────────────────────────────────────┘  │
│                   ↓                                          │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Controllers (Business Logic)                         │  │
│  │  • Validate input                                     │  │
│  │  • Process requests                                   │  │
│  │  • Call database models                               │  │
│  │  • Return responses                                   │  │
│  └────────────────┬─────────────────────────────────────┘  │
│                   ↓                                          │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Models (Data Access Layer)                           │  │
│  │  • User, Service, Product, Booking                    │  │
│  │  • Mongoose schemas & methods                         │  │
│  │  • Data validation                                    │  │
│  └────────────────┬─────────────────────────────────────┘  │
└───────────────────┼──────────────────────────────────────────┘
                    │
            Mongoose ODM
         (MongoDB Driver)
                    │
                    ↓
┌─────────────────────────────────────────────────────────────┐
│                   MONGODB ATLAS                              │
│                  (Cloud Database)                            │
│  ┌──────────────┬──────────────┬──────────────┬─────────┐  │
│  │   users      │  services    │  products    │bookings │  │
│  │  collection  │  collection  │  collection  │collection│ │
│  └──────────────┴──────────────┴──────────────┴─────────┘  │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔐 Authentication Flow

```
┌──────────────┐
│   Browser    │
│  (React UI)  │
└──────┬───────┘
       │
       │ 1. User enters credentials
       ↓
┌──────────────────────────────┐
│  Login Form Component        │
│  { email, password }         │
└──────────────┬───────────────┘
               │
               │ 2. Call authAPI.login()
               ↓
┌──────────────────────────────┐
│  Axios Instance              │
│  POST /api/auth/login        │
└──────────────┬───────────────┘
               │
               │ 3. HTTP Request
               ↓
┌──────────────────────────────────────┐
│  Express Backend                     │
│  auth.routes.js → login()            │
└──────────────┬───────────────────────┘
               │
               │ 4. Find user in database
               ↓
┌──────────────────────────────────────┐
│  MongoDB - users collection          │
│  findOne({ email })                  │
└──────────────┬───────────────────────┘
               │
               │ 5. User found
               ↓
┌──────────────────────────────────────┐
│  bcrypt.compare()                    │
│  Verify password hash                │
└──────────────┬───────────────────────┘
               │
               │ 6. Password valid
               ↓
┌──────────────────────────────────────┐
│  jsonwebtoken.sign()                 │
│  Generate JWT token                  │
│  { id: user._id }                    │
└──────────────┬───────────────────────┘
               │
               │ 7. Return response
               ↓
┌──────────────────────────────────────┐
│  Response                            │
│  { user, token }                     │
└──────────────┬───────────────────────┘
               │
               │ 8. Receive response
               ↓
┌──────────────────────────────────────┐
│  AuthContext                         │
│  • setUser(userData)                 │
│  • setToken(authToken)               │
│  • localStorage.setItem('token')     │
└──────────────┬───────────────────────┘
               │
               │ 9. User logged in
               ↓
┌──────────────────────────────────────┐
│  Protected Routes Accessible         │
│  Token sent in all API requests      │
│  Authorization: Bearer <token>       │
└──────────────────────────────────────┘
```

---

## 📡 API Request Flow

### Example: Get All Products

```
Frontend                               Backend                          Database
────────                               ───────                          ────────

User visits
/products page
     │
     ↓
useEffect() hook
calls API
     │
     ↓
productsAPI.getAll()
     │
     ↓
axios.get('/products')
     │
     │ HTTP GET Request
     │ ────────────────────────→
     │                              server.js
     │                                  ↓
     │                              CORS middleware✓
     │                                  ↓
     │                              product.routes.js
     │                                  ↓
     │                              getAllProducts()
     │                                  ↓
     │                              Product.find(query)
     │                                  │
     │                                  │ Query
     │                                  │ ─────────────→
     │                                  │               MongoDB Atlas
     │                                  │               products collection
     │                                  │                     ↓
     │                                  │               Find documents
     │                                  │                     ↓
     │                                  │ ←─────────────
     │                                  │ Results array
     │                                  ↓
     │                              Format response
     │                              { status, data }
     │                                  │
     │ ←────────────────────────────────│
     │ HTTP Response (JSON)
     ↓
Response interceptor
     ↓
Update state
     ↓
Re-render UI
with products
```

---

## 🗃️ Database Collections Schema

```
MongoDB Atlas - greenpa-infotech database
│
├── 📊 users
│   └── Documents
│       ├── _id: ObjectId
│       ├── name: String
│       ├── email: String (unique, indexed)
│       ├── password: String (hashed)
│       ├── role: "user" | "admin"
│       ├── phone: String
│       ├── address: Object
│       ├── isActive: Boolean
│       ├── createdAt: Date
│       └── updatedAt: Date
│
├── 📊 services
│   └── Documents
│       ├── _id: ObjectId
│       ├── title: String
│       ├── description: String
│       ├── category: String (enum)
│       ├── price: { min: Number, max: Number }
│       ├── duration: String
│       ├── features: [String]
│       ├── icon: String
│       ├── isActive: Boolean
│       ├── createdAt: Date
│       └── updatedAt: Date
│
├── 📊 products
│   └── Documents
│       ├── _id: ObjectId
│       ├── name: String
│       ├── description: String
│       ├── category: String (enum)
│       ├── brand: String
│       ├── price: Number
│       ├── stock: Number
│       ├── images: [Object]
│       ├── specifications: Map
│       ├── features: [String]
│       ├── rating: Number
│       ├── isFeatured: Boolean
│       ├── slug: String (unique, auto-generated)
│       ├── createdAt: Date
│       └── updatedAt: Date
│
└── 📊 bookings
    └── Documents
        ├── _id: ObjectId
        ├── user: ObjectId → users
        ├── service: ObjectId → services
        ├── customerInfo: Object
        ├── preferredDate: Date
        ├── preferredTime: String
        ├── status: "pending" | "confirmed" | ...
        ├── estimatedCost: Number
        ├── actualCost: Number
        ├── notes: [Object]
        ├── createdAt: Date
        └── updatedAt: Date
```

---

## 🚀 Development Workflow

```
Developer Machine
│
├── Terminal 1 (Backend)
│   │
│   ├── cd backend/
│   ├── npm run dev
│   │   └── nodemon server.js
│   │       └── Port 5000
│   │           └── Auto-restart on file changes
│   │
│   └── Logs:
│       ├── API requests
│       ├── Database queries
│       └── Errors
│
├── Terminal 2 (Frontend)
│   │
│   ├── npm run dev
│   │   └── vite
│   │       └── Port 5173
│   │           ├── Hot Module Replacement
│   │           └── Fast refresh
│   │
│   └── Logs:
│       ├── Build info
│       └── Warnings
│
└── Browser
    │
    ├── http://localhost:5173
    │   └── React App
    │
    ├── DevTools Console
    │   ├── API responses
    │   ├── Errors
    │   └── Logs
    │
    └── Network Tab
        └── API calls to localhost:5000
```

---

## 📦 NPM Scripts

### Backend (backend/package.json)
```bash
npm start       # Production: node server.js
npm run dev     # Development: nodemon server.js (auto-restart)
npm run seed    # Populate database with sample data
```

### Frontend (package.json)
```bash
npm run dev     # Development: vite (with HMR)
npm run build   # Production build
npm run preview # Preview production build
npm run lint    # Run ESLint
```

---

## 🔑 Environment Variables

### Backend (.env)
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://...
JWT_SECRET=secret_key
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:5173
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
```

---

## 📊 Technology Stack Summary

```
┌─────────────────────────────────────────┐
│         PRESENTATION LAYER               │
│  React 19 + Vite + React Router          │
│  Framer Motion + React Icons             │
└─────────────────┬───────────────────────┘
                  │ Axios
┌─────────────────▼───────────────────────┐
│         APPLICATION LAYER                │
│  Node.js + Express.js                    │
│  JWT + bcryptjs + CORS                   │
└─────────────────┬───────────────────────┘
                  │ Mongoose
┌─────────────────▼───────────────────────┐
│           DATA LAYER                     │
│  MongoDB Atlas (Cloud)                   │
│  4 Collections: users, services,         │
│  products, bookings                      │
└──────────────────────────────────────────┘
```

---

## 🎯 Key Features Map

```
Frontend Features              Backend Support
─────────────────              ───────────────

🏠 Homepage                    → GET /api/products?isFeatured=true
                              → GET /api/services

🛍️ Product Catalog            → GET /api/products
   • Filtering                → ?category=laptops&minPrice=...
   • Search                   → ?search=dell
   • Pagination               → ?page=1&limit=12

🛠️ Services Page               → GET /api/services
                              → GET /api/services/:id

📅 Booking System              → POST /api/bookings
   • Create booking           → GET /api/bookings/my-bookings
   • View bookings            → PUT /api/bookings/:id/cancel

👤 User Authentication         → POST /api/auth/register
   • Register                 → POST /api/auth/login
   • Login                    → GET /api/auth/me
   • Profile                  → PUT /api/auth/profile

🔐 Admin Dashboard             → GET /api/admin/stats
   • Statistics               → GET /api/admin/users
   • User management          → POST/PUT/DELETE /api/services
   • Service CRUD             → POST/PUT/DELETE /api/products
   • Product CRUD             → GET /api/bookings (all)
   • Booking management       → PUT /api/bookings/:id/status
```

---

This architecture provides a scalable, maintainable, and secure foundation for
your IT sales and services platform! 🚀
