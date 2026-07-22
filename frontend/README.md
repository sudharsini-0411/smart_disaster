# Smart Disaster Response System (Frontend Only)

A React-based disaster reporting and rescue coordination system with real Indian rescue teams.

## 🚀 Features

- **Landing Page** with login/signup options
- **3 User Roles:**
  - 👨💼 **Admin** - View all reports, assign nearby teams
  - 👤 **User** - Report disasters with GPS location
  - 🚑 **NCC Team** - View and respond to assignments

- **Location Tracking** - Real-time GPS capture
- **Nearby Teams** - Automatically shows closest rescue teams
- **Real Teams** - NDRF, Indian Red Cross, Delhi Fire Service, NCC, etc.
- **Contact Details** - Phone & email for each team
- **Local Storage** - All data persists in browser

## 📋 Setup

```bash
cd frontend
npm install
npm start
```

Access at: http://localhost:3000

## 🔑 Login Credentials

### Admin
- Email: `admin@disaster.com`
- Password: `admin123`
- Can view all reports and assign teams

### User
- Email: `user@example.com`
- Password: `user123`
- Can report disasters

### NCC Team Member
- Email: `ncc@team.com`
- Password: `ncc123`
- Can view and respond to assignments

## 🎯 How It Works

### For Users:
1. Login with user credentials
2. Click "Report Disaster"
3. Capture your GPS location
4. Fill disaster details
5. Submit - see nearby rescue teams instantly
6. Contact teams via phone/email

### For Admin:
1. Login with admin credentials
2. View all reported disasters
3. Click "Assign Team" on any report
4. See nearby teams sorted by distance
5. Assign the best team

### For NCC Team:
1. Login with NCC credentials
2. View assigned disasters
3. See reporter contact details
4. Update status (In Progress → Completed)

## 🚑 Real Rescue Teams Included

- NDRF Delhi, Mumbai, Bangalore, Chennai
- Indian Red Cross (Multiple cities)
- Delhi Fire Service
- NCC Disaster Response Team

All with real contact information!

## 💾 Data Storage

All data stored in browser's localStorage:
- `currentUser` - Logged in user
- `disasters` - All reported disasters
- `assignments` - Team assignments

## 🗺️ Technologies

- React.js
- React Router
- Leaflet Maps
- Tailwind CSS
- Local Storage
- Geolocation API

## 📱 No Backend Required

This is a complete frontend-only application. Perfect for demos and prototypes!
