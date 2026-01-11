# ⚡ Quick Deployment Guide

## 🚀 Fastest Deployment (Recommended)

### Option 1: Render (Backend) + Vercel (Frontend) - 15 minutes

#### Step 1: Deploy Backend on Render
1. Go to [render.com](https://render.com) and sign up/login
2. Click **"New +"** → **"Web Service"**
3. Connect your GitHub repository: `SDP42/HackNova-L5614`
4. Configure:
   - **Name**: `swiftlogistics-backend`
   - **Root Directory**: `backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
   - **Plan**: Free

5. Add Environment Variables:
   ```
   NODE_ENV=production
   PORT=3000
   JWT_SECRET=your-super-secret-jwt-key-change-this-12345678901234567890
   CORS_ORIGIN=https://your-frontend.vercel.app
   ```

6. Click **"Create Web Service"**
7. Copy the service URL (e.g., `https://swiftlogistics-backend.onrender.com`)

#### Step 2: Deploy Frontend on Vercel
1. Go to [vercel.com](https://vercel.com) and sign up/login with GitHub
2. Click **"Add New..."** → **"Project"**
3. Import repository: `SDP42/HackNova-L5614`
4. Configure:
   - **Framework Preset**: Vite
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

5. Add Environment Variable:
   ```
   VITE_API_URL=https://swiftlogistics-backend.onrender.com
   ```

6. Click **"Deploy"**
7. Copy your frontend URL (e.g., `https://hacknova-l5614.vercel.app`)

#### Step 3: Update CORS
1. Go back to Render dashboard
2. Edit your backend service
3. Update `CORS_ORIGIN` environment variable to your Vercel URL
4. Save changes (service will restart)

#### ✅ Done!
- Frontend: Your Vercel URL
- Backend: Your Render URL
- Test: Visit frontend URL and login!

---

## 🐳 Docker Deployment (Alternative)

### Prerequisites
- Docker installed
- Docker Compose installed

### Steps
```bash
# 1. Clone repository
git clone https://github.com/SDP42/HackNova-L5614.git
cd HackNova-L5614

# 2. Update environment variables in docker-compose.yml
# Edit DATABASE_URL, JWT_SECRET, etc.

# 3. Start services
docker-compose up -d

# 4. View logs
docker-compose logs -f

# 5. Access
# Frontend: http://localhost:5173
# Backend: http://localhost:3000
```

---

## 📝 Environment Variables Reference

### Backend (.env)
```env
PORT=3000
NODE_ENV=production
JWT_SECRET=your-secret-key-min-32-chars
CORS_ORIGIN=https://your-frontend-url.com
```

### Frontend (.env)
```env
VITE_API_URL=https://your-backend-url.com
```

---

## ⚠️ Important Notes

1. **Database**: Currently using in-memory storage. For production, set up PostgreSQL.
2. **JWT Secret**: Generate a strong secret key (32+ characters)
3. **CORS**: Must match your frontend URL exactly
4. **HTTPS**: Always use HTTPS in production
5. **Environment Variables**: Never commit `.env` files to Git

---

## 🔍 Troubleshooting

### Backend won't start
- Check logs in Render dashboard
- Verify environment variables are set
- Ensure PORT is not conflicting

### Frontend can't connect to backend
- Check `VITE_API_URL` matches backend URL
- Verify CORS_ORIGIN includes frontend URL
- Check browser console for errors

### CORS errors
- Backend `CORS_ORIGIN` must exactly match frontend URL
- Include protocol (https://) in CORS_ORIGIN
- Restart backend after changing CORS_ORIGIN

---

## 📚 Full Documentation

See `DEPLOYMENT.md` for detailed deployment options and configurations.
