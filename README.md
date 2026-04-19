# 🥻 Dipa Saree & Blouse Museum
### *Popularly known as Dipa Saree Design*

A complete full-stack saree shop website built with **React + Node.js + Express + MongoDB**.

---

## 📁 Project Structure

```
dipa-saree/
├── backend/
│   ├── models/          # MongoDB Schemas (User, Product, Order, Cart, Carousel)
│   ├── routes/          # API Routes (auth, products, cart, orders, admin, carousel)
│   ├── middleware/       # Auth (JWT) + Upload (Multer) middleware
│   ├── server.js         # Express app entry point
│   ├── seed.js           # Database seeder (sample data + admin user)
│   ├── .env.example      # Environment variables template
│   └── package.json
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── components/
│       │   ├── Header/   # Animated sticky header + mobile menu
│       │   └── Footer/   # Footer with map, social links
│       ├── context/
│       │   ├── AuthContext.js   # JWT auth state
│       │   └── CartContext.js   # Cart state management
│       ├── pages/
│       │   ├── HomePage.js           # Hero carousel + products
│       │   ├── ProductsPage.js       # Grid with filters & search
│       │   ├── ProductDetailPage.js  # Image gallery + book/cart
│       │   ├── CartPage.js           # Cart + order placement
│       │   ├── OrdersPage.js         # My orders list
│       │   ├── OrderDetailPage.js    # Status tracker
│       │   ├── LoginPage.js          # Login + Register
│       │   ├── ContactPage.js        # Contact + WhatsApp
│       │   └── admin/
│       │       ├── AdminDashboard.js # Stats + recent orders
│       │       ├── AdminProducts.js  # Add/edit/delete products
│       │       ├── AdminOrders.js    # Update order statuses
│       │       └── AdminCarousel.js  # Manage homepage slides
│       ├── utils/api.js   # Axios instance with JWT interceptor
│       ├── App.js          # Router + protected routes
│       └── index.css       # Global styles + CSS variables
│
└── README.md
```

---

## 🚀 Quick Setup

### Prerequisites
- **Node.js** v18+ 
- **MongoDB** (local or [MongoDB Atlas](https://cloud.mongodb.com))
- **npm** v9+

---

### 1️⃣ Clone & Install

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies  
cd ../frontend
npm install
```

---

### 2️⃣ Configure Environment

```bash
cd backend
cp .env.example .env
```

Edit `.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/dipa-saree
JWT_SECRET=your_super_secret_key_change_this

# WhatsApp number for Book Now button (include country code, no +)
WHATSAPP_NUMBER=919999999999

# Admin credentials (change these!)
ADMIN_PHONE=9999999999
ADMIN_PASSWORD=admin123
```

---

### 3️⃣ Seed the Database

```bash
cd backend
npm run seed
```

This creates:
- ✅ Admin user (phone: `9999999999`, password: `admin123`)
- ✅ 6 sample saree products
- ✅ 3 homepage carousel slides

---

### 4️⃣ Start the Backend

```bash
cd backend
npm run dev   # Development (with nodemon)
# or
npm start     # Production
```

Backend runs at: `http://localhost:5000`

---

### 5️⃣ Start the Frontend

```bash
cd frontend
npm start
```

Frontend runs at: `http://localhost:3000`

---

## 🌐 Environment Variables (Frontend)

Create `frontend/.env`:
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_WHATSAPP=919999999999
```

---

## 🔑 Admin Access

1. Register any account **or** use the seeded admin:
   - Phone: `9999999999`
   - Password: `admin123`
2. After login, visit `/admin`

**Admin can:**
- Add / Edit / Delete sarees with image URLs
- Change homepage carousel slides
- View all orders and update status
- Add custom messages per order

---

## 📱 Features Implemented

### Customer Features
- 🏠 Animated homepage with hero carousel
- 🥻 Product browsing with search + category/occasion filters
- 🖼️ Product detail with 5-image gallery (Amazon-style)
- 📲 Book Now → WhatsApp with pre-filled message
- 🛒 Add to Cart (requires login)
- 📦 Place Order with delivery address
- 📊 Order status tracker (5 stages)
- 👤 Login / Register with phone number

### Admin Features  
- 📊 Dashboard with stats
- ➕ Add products with URLs for images
- ✏️ Edit / Delete products
- ⭐ Feature products on homepage
- 🔄 Update order status
- 💬 Add custom message per order
- 🖼️ Manage carousel slides

### Key Rules Implemented
- ✅ No pricing shown anywhere
- ✅ Payment handled offline (WhatsApp/shop)
- ✅ Orders cannot be edited/cancelled after placement
- ✅ Phone number must be unique
- ✅ Email is optional but validated if entered

---

## 🗄️ API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Get current user |

### Products
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | Get all products (filter: category, occasion, search, featured) |
| GET | `/api/products/:id` | Get single product |
| POST | `/api/products` | Admin: Add product |
| PUT | `/api/products/:id` | Admin: Update product |
| DELETE | `/api/products/:id` | Admin: Delete product |

### Cart
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/cart` | Get user cart |
| POST | `/api/cart/add` | Add to cart |
| DELETE | `/api/cart/remove/:id` | Remove item |
| DELETE | `/api/cart/clear` | Clear cart |

### Orders
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/orders` | Place order |
| GET | `/api/orders/my-orders` | Get my orders |
| GET | `/api/orders/:id` | Get order details |
| GET | `/api/orders` | Admin: All orders |
| PUT | `/api/orders/:id/status` | Admin: Update status |

### Carousel
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/carousel` | Get active slides |
| POST | `/api/carousel` | Admin: Add slide |
| PUT | `/api/carousel/:id` | Admin: Update slide |
| DELETE | `/api/carousel/:id` | Admin: Delete slide |

---

## 🎨 Customization

### Change Shop Details
Update in `frontend/src/components/Footer/Footer.js`:
- Address, phone, email
- Google Maps embed URL

### Change WhatsApp Number
Update in `.env`:
```env
WHATSAPP_NUMBER=919876543210  # Your number with country code
```

### Change Admin Credentials
Update in `backend/.env`:
```env
ADMIN_PHONE=9876543210
ADMIN_PASSWORD=yourSecurePassword
```
Then re-run `npm run seed`.

---

## 🚀 Deployment

### Backend (Render / Railway / Heroku)
1. Set environment variables
2. Set `MONGODB_URI` to MongoDB Atlas connection string
3. Deploy `backend/` folder

### Frontend (Vercel / Netlify)
1. Set `REACT_APP_API_URL` to your deployed backend URL
2. Run `npm run build` 
3. Deploy `frontend/build/` folder

---

## 📞 Support

For any issues, contact via WhatsApp or raise an issue.

**Built with ❤️ for Dipa Saree & Blouse Museum**
