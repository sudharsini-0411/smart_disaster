# Smart Disaster Response System

Full-stack application with Express.js backend and React frontend.

## Setup Instructions

### 1. Backend Setup

```bash
cd backend
npm install
```

Update `.env` file with your MongoDB password:
```
MONGODB_URI=mongodb+srv://sudharsinir2024aids_db_user:YOUR_PASSWORD@cluster0.btit1pr.mongodb.net/disaster_response?retryWrites=true&w=majority
```

Seed the database with teams:
```bash
node src/seed.js
```

Start the backend:
```bash
npm start
```

Backend runs on: http://localhost:5000

### 2. Frontend Setup

```bash
cd frontend
npm install
npm start
```

Frontend runs on: http://localhost:3000

## API Endpoints

### Auth
- POST `/api/auth/register` - Register user
- POST `/api/auth/login` - Login user

### Disasters
- POST `/api/disasters/report` - Report disaster
- GET `/api/disasters/all` - Get all disasters
- PATCH `/api/disasters/:id/status` - Update status
- POST `/api/disasters/assign-team` - Assign team

### Teams
- GET `/api/teams/all` - Get all teams
- GET `/api/teams/nearby?lat=28.6139&lng=77.2090` - Get nearby teams

## Features

✅ Real MongoDB Atlas database
✅ JWT authentication
✅ Geospatial queries for nearby teams
✅ Role-based access control
✅ Call & message functionality
✅ Modern gradient UI
