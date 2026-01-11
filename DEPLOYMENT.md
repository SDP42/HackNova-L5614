# 🚀 Deployment Guide - Swift Logistics Platform

This guide provides multiple deployment options for your logistics platform.

## 📋 Project Structure

- **Frontend**: React + Vite (Port 5173)
- **Backend**: Node.js + Express (Port 3000)
- **AI Service**: Python + FastAPI (Optional)
- **Database**: PostgreSQL (Recommended for production)

---

## 🎯 Deployment Options

### Option 1: Vercel (Frontend) + Render/Railway (Backend) ⭐ Recommended

**Best for**: Easy deployment with minimal configuration

#### Frontend (Vercel)
1. Push code to GitHub (already done ✅)
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub
3. Click "New Project" → Import your repository
4. Configure:
   - **Framework Preset**: Vite
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Environment Variables**:
     ```
     VITE_API_URL=https://your-backend-url.onrender.com
     ```

#### Backend (Render/Railway)
1. Sign up at [render.com](https://render.com) or [railway.app](https://railway.app)
2. Create new Web Service
3. Connect your GitHub repository
4. Configure:
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
   - **Environment Variables**:
     ```
     PORT=3000
     NODE_ENV=production
     JWT_SECRET=your-super-secret-jwt-key-change-this
     DATABASE_URL=postgresql://user:pass@host:5432/dbname
     CORS_ORIGIN=https://your-frontend.vercel.app
     ```

---

### Option 2: Docker Deployment 🐳

**Best for**: Full control, containerized deployment

#### Prerequisites
- Docker installed
- Docker Compose installed

#### Quick Start
```bash
# Build and run all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

#### Individual Services
```bash
# Build frontend
cd frontend
docker build -t swift-logistics-frontend .
docker run -p 5173:5173 swift-logistics-frontend

# Build backend
cd backend
docker build -t swift-logistics-backend .
docker run -p 3000:3000 swift-logistics-backend
```

---

### Option 3: Traditional VPS (AWS EC2, DigitalOcean, etc.)

**Best for**: Full server control, custom configurations

#### Setup Steps

1. **Server Setup**
   ```bash
   # Update system
   sudo apt update && sudo apt upgrade -y
   
   # Install Node.js 18+
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt install -y nodejs
   
   # Install PostgreSQL
   sudo apt install postgresql postgresql-contrib -y
   
   # Install PM2 (Process Manager)
   sudo npm install -g pm2
   ```

2. **Clone Repository**
   ```bash
   git clone https://github.com/SDP42/HackNova-L5614.git
   cd HackNova-L5614
   ```

3. **Backend Setup**
   ```bash
   cd backend
   npm install
   
   # Create .env file
   nano .env
   # Add environment variables (see .env.example)
   
   # Start with PM2
   pm2 start server.js --name backend
   pm2 save
   pm2 startup
   ```

4. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   npm run build
   
   # Serve with PM2 using serve
   sudo npm install -g serve
   pm2 serve dist 5173 --name frontend --spa
   pm2 save
   ```

5. **Setup Nginx Reverse Proxy**
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;
       
       # Frontend
       location / {
           proxy_pass http://localhost:5173;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
       
       # Backend API
       location /api {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Host $host;
           proxy_set_header X-Real-IP $remote_addr;
       }
   }
   ```

---

## 🔐 Environment Variables

### Backend (.env)
```env
# Server
PORT=3000
NODE_ENV=production

# Security
JWT_SECRET=your-super-secret-jwt-key-min-32-chars-change-this

# Database (PostgreSQL)
DATABASE_URL=postgresql://username:password@localhost:5432/swiftlogistics

# CORS
CORS_ORIGIN=https://your-frontend-domain.com

# Razorpay (Optional)
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret

# Gemini AI (Optional)
GEMINI_API_KEY=your_gemini_api_key
```

### Frontend (.env)
```env
VITE_API_URL=https://your-backend-api-url.com
VITE_SOCKET_URL=https://your-backend-api-url.com
```

---

## 🗄️ Database Setup (PostgreSQL)

### Option 1: Managed Database (Recommended)
- **Render**: Free PostgreSQL database
- **Railway**: Built-in PostgreSQL
- **Supabase**: Free tier available
- **Neon**: Serverless PostgreSQL

### Option 2: Self-Hosted
```bash
# Create database
sudo -u postgres psql
CREATE DATABASE swiftlogistics;
CREATE USER swiftuser WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE swiftlogistics TO swiftuser;
\q

# Run migrations (if you have them)
cd backend
node scripts/init-db.js
```

---

## 📦 Build Commands

### Frontend
```bash
cd frontend
npm install
npm run build
# Output: dist/
```

### Backend
```bash
cd backend
npm install
# No build step needed for Node.js
```

---

## 🔍 Health Checks

### Backend Health Check
```bash
curl https://your-backend-url.com/health
# Expected: {"status":"ok","timestamp":"..."}
```

### Frontend Check
- Visit your frontend URL
- Should load the login page

---

## 🚨 Common Issues & Solutions

### Issue: CORS Errors
**Solution**: Ensure `CORS_ORIGIN` in backend matches your frontend URL

### Issue: Socket.io Connection Failed
**Solution**: 
- Check WebSocket support on your hosting
- Ensure Socket.io CORS is configured
- Use same domain or configure CORS properly

### Issue: Environment Variables Not Working
**Solution**: 
- Restart server after adding env vars
- Check for typos in variable names
- Ensure `.env` file is in correct directory

### Issue: Build Fails
**Solution**:
- Check Node.js version (18+ required)
- Clear `node_modules` and reinstall
- Check for dependency conflicts

---

## 📊 Monitoring & Logs

### PM2 Monitoring
```bash
pm2 status
pm2 logs backend
pm2 logs frontend
pm2 monit
```

### Render/Railway
- Check logs in dashboard
- Set up alerts for errors

---

## 🔄 CI/CD Setup (Optional)

### GitHub Actions Example
Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy
on:
  push:
    branches: [main]
jobs:
  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: cd backend && npm install
      # Add deployment steps
```

---

## ✅ Deployment Checklist

- [ ] Environment variables configured
- [ ] Database set up and migrated
- [ ] Frontend built successfully
- [ ] Backend starts without errors
- [ ] Health check endpoint working
- [ ] CORS configured correctly
- [ ] SSL/HTTPS enabled (production)
- [ ] Domain configured (if applicable)
- [ ] Monitoring set up
- [ ] Backups configured

---

## 🎯 Recommended: Quick Deploy to Render

1. **Backend on Render**:
   - New Web Service → Connect GitHub repo
   - Root Directory: `backend`
   - Start Command: `node server.js`
   - Add environment variables

2. **Frontend on Vercel**:
   - New Project → Import GitHub repo
   - Root Directory: `frontend`
   - Framework: Vite
   - Add `VITE_API_URL` env var

3. **Database on Render**:
   - New PostgreSQL Database
   - Copy connection string to backend env vars

---

## 📞 Support

If you encounter issues:
1. Check logs (backend/frontend)
2. Verify environment variables
3. Test health endpoints
4. Check CORS configuration
5. Verify database connection

---

**Last Updated**: 2024  
**Status**: Production Ready ✅
