# 🚀 HOW TO START THE PROJECT

## ✅ MongoDB Connection: WORKING

## Step-by-Step Instructions:

### Step 1: Start Backend Server

**Option A - Double Click:**
- Double-click `start-backend.bat`
- Wait for message: "🚀 Server is running on port 5000"
- Keep this window open!

**Option B - Manual:**
```bash
cd backend
npm start
```

### Step 2: Start Frontend Server (in NEW window)

**Option A - Double Click:**
- Double-click `start-frontend.bat`
- Wait for browser to open automatically
- URL: http://localhost:3000

**Option B - Manual:**
```bash
cd frontend
npm start
```

### Step 3: Test Registration

1. Browser opens at http://localhost:3000
2. Click "Sign Up" button (top right corner)
3. Fill in the form:
   - Name: Test User
   - Email: test@example.com
   - Password: test123
   - Phone: 1234567890
   - Role: User
4. Click "Sign Up"

### Expected Result:
✅ "Registration successful!" toast message
✅ Automatically logged in
✅ Redirected to dashboard

## ⚠️ IMPORTANT:

1. **Keep BOTH windows open** (backend and frontend)
2. **Backend MUST start first** (wait for "Server is running")
3. **Then start frontend**

## 🔍 How to Know Backend is Running:

You should see in the backend window:
```
🚀 Server is running on port 5000
✅ Connected to MongoDB Atlas
🔗 Health check: http://localhost:5000/
```

## 🔍 How to Know Frontend is Running:

You should see in the frontend window:
```
Compiled successfully!
You can now view disaster-response-frontend in the browser.
Local: http://localhost:3000
```

## ❌ If You See "Network Error":

**Cause:** Backend is not running

**Solution:**
1. Check backend window - is it running?
2. Look for "Server is running on port 5000"
3. If not, restart backend using `start-backend.bat`

## 🧪 Test Backend Manually:

Open browser and go to: http://localhost:5000

You should see:
```json
{
  "status": "online",
  "database": "connected",
  "timestamp": "...",
  "ip": "..."
}
```

## 📝 Quick Test Accounts to Create:

**User:**
- Email: user@test.com
- Password: user123
- Role: User

**Admin:**
- Email: admin@test.com
- Password: admin123
- Role: Admin

**Team:**
- Email: team@test.com
- Password: team123
- Role: Team Member

## 🆘 Still Having Issues?

1. Close all terminal windows
2. Double-click `start-backend.bat`
3. Wait 5 seconds
4. Double-click `start-frontend.bat`
5. Try again

---

**Remember: Backend first, then Frontend!** 🎯
