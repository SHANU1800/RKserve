# Quick Start Guide

## 🚀 Installation (5 minutes)

### Terminal 1: Backend Setup
```bash
cd backend
npm install
```

### Terminal 2: Frontend Setup
```bash
cd frontend
npm install
```

---

## 🔌 Start MongoDB

Choose one:

**Option A: Local MongoDB**
```bash
mongod
```

**Option B: MongoDB Atlas (Cloud)**
- Create account at https://www.mongodb.com/cloud/atlas
- Get connection string
- Update in `backend/.env`: `MONGODB_URI=your_connection_string`

---

## 🎯 Start the Application

### Terminal 1: Backend
```bash
cd backend
npm run dev
```

**Expected Output:**
```
✅ MongoDB connected successfully
🚀 Server running on http://localhost:5000
```

### Terminal 2: Frontend
```bash
cd frontend
npm run dev
```

**Expected Output:**
```
  VITE v7.2.4  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  press h + enter to show help
```

---

## ✅ Testing

### Option 1: Using Frontend UI (Easiest)
1. Open http://localhost:5173 in browser
2. Check "Server Status" shows ✅ Connected
3. Create a provider user:
   - Name: "John Provider"
   - Email: "john@example.com"
   - Password: "test123"
   - Role: "Provider"
   - Click "Create User"
4. Create a service:
   - Title: "Web Design"
   - Description: "Beautiful websites"
   - Price: "500"
   - Category: "Design"
   - Provider: Select "John Provider"
   - Click "Create Service"
5. Watch lists auto-update!

### Option 2: Using curl Commands

**Health Check:**
```bash
curl http://localhost:5000/api/health
```

**Create User:**
```bash
curl -X POST http://localhost:5000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane","email":"jane@test.com","password":"test123","role":"customer"}'
```

**Get All Users:**
```bash
curl http://localhost:5000/api/users
```

**Create Service:**
```bash
# First create a provider user and copy their ID
curl -X POST http://localhost:5000/api/services \
  -H "Content-Type: application/json" \
  -d '{"title":"Logo Design","description":"Custom logos","price":200,"category":"Design","provider":"PASTE_USER_ID_HERE"}'
```

**Get All Services:**
```bash
curl http://localhost:5000/api/services
```

### Option 3: Using Node Test Script
```bash
cd backend
node test-api.js
```

---

## 📊 MongoDB Verification

### Using MongoDB Compass
1. Download: https://www.mongodb.com/products/compass
2. Connect to: `mongodb://localhost:27017`
3. Check `rkserve` database → Collections → users & services

### Using Mongo CLI
```bash
# Connect to MongoDB
mongosh

# Switch to database
use rkserve

# View users
db.users.find()

# View services
db.services.find()
```

---

## 🔍 Verification Checklist

- [ ] MongoDB is running (check logs)
- [ ] Backend connected to MongoDB (✅ message in terminal)
- [ ] Frontend shows ✅ Connected status
- [ ] Can create users via frontend
- [ ] User list updates automatically
- [ ] Can create services (with provider selected)
- [ ] Service list updates automatically
- [ ] MongoDB shows data in collections

---

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| "Connection failed" on frontend | Backend not running, check port 5000 |
| MongoDB connection error | mongod not running, or wrong URI in .env |
| Port 5000 already in use | Change PORT in backend/.env |
| CORS errors | Already enabled, ensure URLs are correct |
| Dependencies not found | Run `npm install` in both directories |
| Can't create service | First create a provider user and select it |

---

## 📝 API Reference

### Users Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users` | Get all users |
| GET | `/api/users/:id` | Get user by ID |
| POST | `/api/users` | Create user |
| PUT | `/api/users/:id` | Update user |
| DELETE | `/api/users/:id` | Delete user |

### Services Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/services` | Get all services |
| GET | `/api/services/:id` | Get service by ID |
| POST | `/api/services` | Create service |
| PUT | `/api/services/:id` | Update service |
| DELETE | `/api/services/:id` | Delete service |

### Health Endpoint
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Server health check |

---

## 🎓 What You Have

✅ **Backend**: Express server with MongoDB
✅ **Database**: MongoDB with 2 collections (users, services)
✅ **Frontend**: React UI with real-time data binding
✅ **API**: Complete CRUD for users and services
✅ **Security**: Password hashing, CORS enabled
✅ **Testing**: Multiple testing options

Next steps: Add authentication, booking system, reviews, etc.
