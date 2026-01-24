# RKserve Full Stack Setup Instructions

## Prerequisites
- Node.js (v16+)
- MongoDB (locally installed or MongoDB Atlas)
- npm or yarn

## Backend Setup

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Create `.env` file
Copy `.env.example` to `.env` and update:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/rkserve
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

### 3. Start MongoDB
- **Local MongoDB**: `mongod`
- **Or use MongoDB Atlas**: Update `MONGODB_URI` in `.env`

### 4. Start Backend Server
```bash
npm run dev
```

Expected output:
```
✅ MongoDB connected successfully
🚀 Server running on http://localhost:5000
```

### 5. Test Backend Endpoints

**Health Check (GET)**
```bash
curl http://localhost:5000/api/health
```

**Create User (POST)**
```bash
curl -X POST http://localhost:5000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "role": "customer"
  }'
```

**Get All Users (GET)**
```bash
curl http://localhost:5000/api/users
```

**Create Service (POST)** - Replace `PROVIDER_ID` with actual user ID
```bash
curl -X POST http://localhost:5000/api/services \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Web Design",
    "description": "Professional web design service",
    "price": 500,
    "category": "Design",
    "provider": "PROVIDER_ID"
  }'
```

**Get All Services (GET)**
```bash
curl http://localhost:5000/api/services
```

## Frontend Setup

### 1. Install Dependencies
```bash
cd frontend
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

Opens at `http://localhost:5173`

### 3. Testing the Frontend
- **Server Status**: Shows connection to backend
- **Create Users**: Form to add new users (GET will auto-populate)
- **Create Services**: Form to add services (requires a provider user)
- **Live Lists**: Auto-updates when data is added

## Testing Workflow

### Step 1: Verify MongoDB Connection
- Start backend, check for "✅ MongoDB connected" message

### Step 2: Test Backend APIs
- Use provided curl commands or Postman
- Create at least 1 provider user
- Create some services

### Step 3: Test Frontend
- Start frontend
- Check "Server Status" shows ✅ Connected
- Create users via form
- Create services via form
- Verify lists update in real-time

## API Endpoints

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Services
- `GET /api/services` - Get all services
- `GET /api/services/:id` - Get service by ID
- `POST /api/services` - Create service
- `PUT /api/services/:id` - Update service
- `DELETE /api/services/:id` - Delete service

### Health
- `GET /api/health` - Server health check

## Troubleshooting

**MongoDB Connection Failed**
- Ensure MongoDB is running: `mongod`
- Check `MONGODB_URI` in `.env`
- Verify MongoDB is accessible on localhost:27017

**CORS Errors**
- Backend already has CORS enabled
- Frontend runs on port 5173, backend on 5000

**Port Already in Use**
- Backend: Change `PORT` in `.env`
- Frontend: Vite will use next available port

**Modules not found**
- Run `npm install` in both backend and frontend folders
