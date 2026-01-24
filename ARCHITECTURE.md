# 🏗️ Architecture Diagram - RKserve Full-Stack

## System Architecture

```
┌────────────────────────────────────────────────────────────────────┐
│                         USER'S BROWSER                              │
│                    http://localhost:5173                            │
│  ┌────────────────────────────────────────────────────────────┐   │
│  │                                                              │   │
│  │              React Frontend (Vite)                          │   │
│  │  ┌──────────────────────────────────────────────┐         │   │
│  │  │        App.jsx Component                     │         │   │
│  │  │  - Server Status Indicator                   │         │   │
│  │  │  - User List & Creation Form                 │         │   │
│  │  │  - Service List & Creation Form              │         │   │
│  │  │  - Real-time Auto-refresh                    │         │   │
│  │  └──────────────────────────────────────────────┘         │   │
│  │                     ↓ HTTPS Requests                        │   │
│  └────────────────────────────────────────────────────────────┘   │
│                          ↓                                          │
│                    CORS Enabled                                     │
│                          ↓                                          │
└────────────────────────────────────────────────────────────────────┘
                           ↓
        ┌──────────────────────────────────────┐
        │   Network (localhost Port 5000)       │
        └──────────────────────────────────────┘
                           ↓
┌────────────────────────────────────────────────────────────────────┐
│                     EXPRESS.JS SERVER                               │
│                 http://localhost:5000                               │
│  ┌────────────────────────────────────────────────────────────┐   │
│  │ Routes                                                      │   │
│  │  /api/health ...................... Health Check           │   │
│  │                                                              │   │
│  │  /api/users                                                 │   │
│  │    GET ............................ Get all users           │   │
│  │    GET /:id ....................... Get user by ID         │   │
│  │    POST ........................... Create user            │   │
│  │    PUT /:id ........................ Update user            │   │
│  │    DELETE /:id ..................... Delete user            │   │
│  │                                                              │   │
│  │  /api/services                                              │   │
│  │    GET ............................ Get all services        │   │
│  │    GET /:id ....................... Get service by ID      │   │
│  │    POST ........................... Create service         │   │
│  │    PUT /:id ........................ Update service         │   │
│  │    DELETE /:id ..................... Delete service         │   │
│  │                                                              │   │
│  └────────────────────────────────────────────────────────────┘   │
│                     ↓ Mongoose Driver                               │
│  ┌────────────────────────────────────────────────────────────┐   │
│  │ Models                                                      │   │
│  │  ┌──────────────────┐        ┌──────────────────────┐     │   │
│  │  │    User Model    │        │   Service Model      │     │   │
│  │  │  - name          │        │  - title             │     │   │
│  │  │  - email         │◄───┐   │  - description       │     │   │
│  │  │  - password      │    │   │  - price             │     │   │
│  │  │  - role          │    │   │  - category          │     │   │
│  │  │  - avatar        │    └───│  - provider (ref)    │     │   │
│  │  │  - rating        │        │  - rating            │     │   │
│  │  └──────────────────┘        └──────────────────────┘     │   │
│  └────────────────────────────────────────────────────────────┘   │
│                     ↓ MongoDB Connection                            │
└────────────────────────────────────────────────────────────────────┘
                           ↓
        ┌──────────────────────────────────────┐
        │   Network (localhost Port 27017)      │
        │   MongoDB Protocol                     │
        └──────────────────────────────────────┘
                           ↓
┌────────────────────────────────────────────────────────────────────┐
│                     MONGODB DATABASE                                │
│                    localhost:27017                                  │
│  ┌────────────────────────────────────────────────────────────┐   │
│  │ Database: rkserve                                           │   │
│  │  ┌──────────────────────┐    ┌──────────────────────────┐  │   │
│  │  │  users (collection)  │    │ services (collection)    │  │   │
│  │  │  ┌────────────────┐  │    │ ┌──────────────────────┐ │  │   │
│  │  │  │ _id            │  │    │ │ _id                  │ │  │   │
│  │  │  │ name           │  │    │ │ title                │ │  │   │
│  │  │  │ email          │  │    │ │ description          │ │  │   │
│  │  │  │ password       │  │    │ │ price                │ │  │   │
│  │  │  │ role           │  │    │ │ category             │ │  │   │
│  │  │  │ rating         │  │    │ │ provider (ObjectId) ─┼─┼──│──┐
│  │  │  │ createdAt      │  │    │ │ rating               │ │  │  │
│  │  │  │ updatedAt      │  │    │ │ createdAt            │ │  │  │
│  │  │  └────────────────┘  │    │ │ updatedAt            │ │  │  │
│  │  │  (Multiple Documents)│    │ └──────────────────────┘ │  │  │
│  │  │                      │    │ (Multiple Documents)     │  │  │
│  │  └──────────────────────┘    └──────────────────────────┘  │  │
│  └────────────────────────────────────────────────────────────┘   │
└────────────────────────────────────────────────────────────────────┘
```

---

## Data Flow Example: Creating a Service

```
┌─────────────────────────────────────────────────────────────────┐
│ 1. USER INTERACTION (Frontend)                                   │
│    - User fills out form                                         │
│    - Clicks "Create Service" button                              │
└──────────────────────┬──────────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────────┐
│ 2. FRONTEND REQUEST                                              │
│    POST /api/services                                            │
│    {                                                              │
│      "title": "Web Design",                                      │
│      "description": "...",                                       │
│      "price": 500,                                               │
│      "category": "Design",                                       │
│      "provider": "USER_ID_123"                                   │
│    }                                                              │
└──────────────────────┬──────────────────────────────────────────┘
                       │ HTTP POST
                       ▼
┌─────────────────────────────────────────────────────────────────┐
│ 3. BACKEND PROCESSING (Express.js)                               │
│    - Validate input                                              │
│    - Check provider exists                                       │
│    - Create Service document                                     │
│    - Add timestamps                                              │
└──────────────────────┬──────────────────────────────────────────┘
                       │ Mongoose
                       ▼
┌─────────────────────────────────────────────────────────────────┐
│ 4. DATABASE OPERATION (MongoDB)                                  │
│    - Insert into services collection                             │
│    - Generate ObjectId                                           │
│    - Store document with all fields                              │
└──────────────────────┬──────────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────────┐
│ 5. RESPONSE (Backend → Frontend)                                 │
│    {                                                              │
│      "message": "✅ Service created successfully",               │
│      "service": {                                                │
│        "_id": "507f1f77bcf86cd799439011",                       │
│        "title": "Web Design",                                    │
│        "price": 500,                                             │
│        "provider": { /* user data */ },                          │
│        "createdAt": "2026-01-24T...",                            │
│        ...                                                        │
│      }                                                            │
│    }                                                              │
└──────────────────────┬──────────────────────────────────────────┘
                       │ HTTP Response
                       ▼
┌─────────────────────────────────────────────────────────────────┐
│ 6. FRONTEND UPDATE (React)                                       │
│    - Show success message                                        │
│    - Fetch all services (GET /api/services)                      │
│    - Update local state                                          │
│    - Re-render list with new service                             │
│    - User sees service appear immediately!                       │
└─────────────────────────────────────────────────────────────────┘
```

---

## File Interaction Map

```
                    App.jsx (React)
                        ↓
            ┌───────────┴────────────┐
            ↓                        ↓
      [Users Form]            [Services Form]
            ↓                        ↓
    POST /api/users        POST /api/services
            ↓                        ↓
    ┌───────────────────────────────┐
    │      Express Server           │
    │      (server.js)              │
    └──────┬────────────────────────┘
           │
    ┌──────┴────────┐
    ↓               ↓
userRoutes    serviceRoutes
    ↓               ↓
User.js ◄─────── Service.js
(Model)  (relation)  (Model)
    ↓               ↓
    └──────┬────────┘
           ↓
    MongoDB Database
    (Collections)
```

---

## Request-Response Cycle

```
Frontend (React)               Backend (Express)              Database (MongoDB)
───────────────                ─────────────────              ───────────────

User clicks
"Create User"
       │
       ├─POST request────────►  Receive request
       │                        Validate data
       │                        Hash password
       │                        Create User
       │                            │
       │                            └───INSERT──────►  New document
       │                                   │          created
       │                                   │
       │◄────JSON response─────────────────  Return
       │    (success message)                generated
       │    (user data)                      ObjectId
       │
    Update
    local state
       │
    Fetch all
    users
       │
       ├─GET request────────►   Fetch all
       │                        users from
       │                        database
       │                            │
       │                            └───FIND───────►  Return all
       │                                               user docs
       │◄────JSON array───────────────────────────
       │
    Update React
    component state
       │
    Re-render
    UI with
    new list
       │
  User sees
  updated
  list ✅
```

---

## Technology Stack Interaction

```
┌─────────────────────────────┐
│   Browser / Frontend        │
│   ┌───────────────────────┐ │
│   │ React 19 (UI)         │ │
│   │ Vite (Build tool)     │ │
│   │ Tailwind CSS (Style)  │ │
│   │ Axios/Fetch (HTTP)    │ │
│   └───────────────────────┘ │
└──────────┬──────────────────┘
           │ HTTP/HTTPS
           │
┌──────────▼──────────────────┐
│   Server / Backend          │
│   ┌───────────────────────┐ │
│   │ Node.js Runtime       │ │
│   │ Express.js (API)      │ │
│   │ Mongoose (ODM)        │ │
│   │ bcryptjs (Security)   │ │
│   └───────────────────────┘ │
└──────────┬──────────────────┘
           │ TCP Connection
           │
┌──────────▼──────────────────┐
│   Database                  │
│   ┌───────────────────────┐ │
│   │ MongoDB (NoSQL)       │ │
│   │ BSON (Data Format)    │ │
│   │ Collections & Docs    │ │
│   └───────────────────────┘ │
└─────────────────────────────┘
```

---

## Deployment Ports

```
┌────────────────┬──────────┬─────────────────────────────┐
│ Service        │ Port     │ URL                          │
├────────────────┼──────────┼─────────────────────────────┤
│ Frontend       │ 5173     │ http://localhost:5173       │
│ Backend API    │ 5000     │ http://localhost:5000       │
│ MongoDB        │ 27017    │ mongodb://localhost:27017   │
└────────────────┴──────────┴─────────────────────────────┘

All 3 Must Be Running Simultaneously!
```

---

This is your complete full-stack marketplace application! 🚀
