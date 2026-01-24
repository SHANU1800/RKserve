# Backend Structure

```
backend/
├── src/
│   ├── server.js              # Main server file (Express setup, MongoDB connection)
│   ├── models/
│   │   ├── User.js            # User schema (name, email, password, role, rating)
│   │   └── Service.js         # Service schema (title, description, price, category, provider)
│   └── routes/
│       ├── userRoutes.js      # User CRUD endpoints
│       └── serviceRoutes.js   # Service CRUD endpoints
├── package.json               # Dependencies (express, mongoose, cors, dotenv, bcryptjs)
├── .env.example               # Environment variables template
├── .gitignore                 # Git ignore rules
└── test-api.js                # Simple API test script

## Key Features:
✅ Express.js server with CORS enabled
✅ MongoDB connection with Mongoose
✅ Password hashing with bcryptjs
✅ User model (customer/provider roles)
✅ Service model (linked to provider)
✅ Full CRUD operations for both models
✅ Error handling middleware
✅ Health check endpoint
```

# Frontend Structure

```
frontend/
├── src/
│   ├── App.jsx                # Main component (handles all API calls & UI)
│   ├── main.jsx               # Entry point
│   ├── index.css              # Global styles
│   ├── App.css                # Component styles
│   └── assets/                # Static files
├── package.json               # Dependencies (react, vite, tailwind, axios)
├── vite.config.js             # Vite configuration
└── index.html                 # HTML template

## Key Features:
✅ React with Hooks (useState, useEffect)
✅ Real-time API integration
✅ Auto-refresh on data creation
✅ Server health check
✅ User creation form (customer/provider)
✅ Service creation form (with provider dropdown)
✅ Live lists with auto-update
✅ Tailwind CSS styling (dark theme)
✅ Loading states & error handling
```
