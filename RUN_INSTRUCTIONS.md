# 🎬 Step-by-Step Running Instructions

## Prerequisites Check
- Node.js installed? `node --version`
- npm installed? `npm --version`
- MongoDB installed locally? `mongod --version` OR MongoDB Atlas account?

---

## Phase 1: Installation (First Time Only)

Open PowerShell and navigate to your project:

```powershell
cd C:\Users\ritan\Desktop\RKserve
```

### Install Backend Dependencies
```powershell
cd backend
npm install
# Wait for completion... (2-3 minutes)
cd ..
```

### Install Frontend Dependencies
```powershell
cd frontend
npm install
# Wait for completion... (2-3 minutes)
cd ..
```

---

## Phase 2: Create Environment Configuration

### Backend Environment File
In `C:\Users\ritan\Desktop\RKserve\backend`, create `.env` file:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/rkserve
JWT_SECRET=your_secret_key_123
NODE_ENV=development
```

---

## Phase 3: Start MongoDB

Choose ONE option:

### Option A: Local MongoDB (if installed)
```powershell
mongod
```
**Wait for**: "Listening on ... port 27017"

### Option B: MongoDB Atlas (Cloud)
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create cluster
4. Copy connection string
5. Update `.env`: `MONGODB_URI=<your_connection_string>`

---

## Phase 4: Start Backend Server

Open a NEW PowerShell window:

```powershell
cd C:\Users\ritan\Desktop\RKserve\backend
npm run dev
```

**Expected Output:**
```
✅ MongoDB connected successfully
🚀 Server running on http://localhost:5000
```

✅ **Leave this running**

---

## Phase 5: Start Frontend Server

Open ANOTHER NEW PowerShell window:

```powershell
cd C:\Users\ritan\Desktop\RKserve\frontend
npm run dev
```

**Expected Output:**
```
VITE v7.2.4  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  press h + enter to show help
```

✅ **Leave this running**

---

## Phase 6: Open in Browser

Open your web browser and go to:

```
http://localhost:5173
```

You should see:
- "RKserve - Full Stack Testing" heading
- Server Status showing "✅ Connected"
- Two sections: Users and Services

---

## Phase 7: Test It!

### Test 1: Create a Provider User

In the Users section, fill in:
- **Name**: John Provider
- **Email**: john@example.com
- **Password**: test123
- **Role**: Provider (select from dropdown)

Click "Create User" button.

**Expected**: Green success message, user appears in list below

### Test 2: Create Another User (Customer)

Fill in:
- **Name**: Jane Customer
- **Email**: jane@example.com
- **Password**: test123
- **Role**: Customer

Click "Create User".

### Test 3: Create a Service

In the Services section, fill in:
- **Title**: Web Design
- **Description**: Professional website design
- **Price**: 500
- **Category**: Design
- **Provider**: Select "John Provider" from dropdown

Click "Create Service".

**Expected**: Purple success message, service appears in list

---

## Phase 8: Verify MongoDB Data

In a new PowerShell window:

```powershell
mongosh
```

Then type:
```
use rkserve
db.users.find()
db.services.find()
```

You should see your created data!

---

## Testing via Command Line (Alternative)

If you want to test without frontend, use curl:

### Health Check
```powershell
curl http://localhost:5000/api/health
```

### Create User
```powershell
$body = @{
    name = "Test User"
    email = "test@example.com"
    password = "password123"
    role = "customer"
} | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:5000/api/users" `
  -Method POST `
  -ContentType "application/json" `
  -Body $body
```

### Get All Users
```powershell
Invoke-WebRequest -Uri "http://localhost:5000/api/users" -Method GET
```

---

## Stopping Everything

When you're done:

1. **Frontend**: Press `Ctrl + C` in frontend PowerShell
2. **Backend**: Press `Ctrl + C` in backend PowerShell
3. **MongoDB**: Press `Ctrl + C` in MongoDB PowerShell
4. Close PowerShell windows

---

## Summary: Your 3 Running Processes

You should have 3 PowerShell windows open:

| Window | Command | Port | Stop With |
|--------|---------|------|-----------|
| 1 | `mongod` | 27017 | Ctrl + C |
| 2 | `npm run dev` (backend) | 5000 | Ctrl + C |
| 3 | `npm run dev` (frontend) | 5173 | Ctrl + C |

---

## Common Issues & Solutions

### "Cannot find module 'express'"
**Solution**: You forgot `npm install` in backend folder
```
cd backend
npm install
```

### "MongoDB connection refused"
**Solution**: MongoDB isn't running
```
mongod
# Let it start, should say "Listening on port 27017"
```

### "Port 5000 already in use"
**Solution**: Change PORT in backend/.env
```
PORT=5001
```

### "Frontend can't connect to backend"
**Solution**: Check backend is actually running (see ✅ Connected or ❌ Connection failed)

### "Service dropdown is empty"
**Solution**: You haven't created a provider user yet
- Create user with Role = "Provider" first

---

## Next Run (After First Setup)

If you shut down and want to restart:

1. Open 3 PowerShell windows
2. Window 1: `mongod`
3. Window 2: `cd backend && npm run dev`
4. Window 3: `cd frontend && npm run dev`
5. Open http://localhost:5173

That's it! No more npm install needed.

---

## 🎯 You're Done!

Your full-stack app is now running:
- Frontend: React UI
- Backend: Express API server
- Database: MongoDB

Ready to test GET, POST, and see data in real-time! 🚀
