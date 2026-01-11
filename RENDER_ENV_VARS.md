# 🔐 Render Environment Variables Setup

## 📋 Required Environment Variables for Backend

Here are all the environment variables you need to set in Render for your backend deployment.

---

## ⚙️ Step-by-Step Setup in Render

1. **Go to your Render Dashboard**
   - Visit [render.com](https://render.com)
   - Click on your backend service (or create new one)

2. **Navigate to Environment Variables**
   - Click on your service
   - Go to "Environment" tab (in left sidebar)
   - Click "Add Environment Variable"

3. **Add each variable one by one** (see list below)

---

## 🔑 Environment Variables List

### **Required Variables (Minimum)**

Add these **required** variables:

| Key | Value | Description |
|-----|-------|-------------|
| `NODE_ENV` | `production` | Sets Node.js to production mode |
| `PORT` | `3000` | Port for the server (Render may override this) |
| `JWT_SECRET` | `your-super-secret-key-here-min-32-chars` | Secret key for JWT tokens (change this!) |

### **CORS Configuration**

| Key | Value | Description |
|-----|-------|-------------|
| `CORS_ORIGIN` | `https://your-frontend.vercel.app` | Your frontend URL (update after frontend deploy) |

### **Optional Variables**

| Key | Value | Description |
|-----|-------|-------------|
| `RAZORPAY_KEY_ID` | `your_razorpay_key` | Razorpay payment gateway key (optional) |
| `RAZORPAY_KEY_SECRET` | `your_razorpay_secret` | Razorpay payment gateway secret (optional) |
| `GEMINI_API_KEY` | `your_gemini_api_key` | Google Gemini API key for chatbot (optional) |
| `DATABASE_URL` | `postgresql://...` | PostgreSQL connection string (if using database) |

---

## 📝 Detailed Variable Descriptions

### 1. `NODE_ENV`
```
Key: NODE_ENV
Value: production
```
- **Purpose**: Sets the environment to production
- **Required**: ✅ Yes
- **Note**: Enables production optimizations

### 2. `PORT`
```
Key: PORT
Value: 3000
```
- **Purpose**: Server port number
- **Required**: ✅ Yes (but Render may auto-set this)
- **Note**: Render usually provides PORT automatically, but set it anyway

### 3. `JWT_SECRET`
```
Key: JWT_SECRET
Value: [Generate a random string, 32+ characters]
```
- **Purpose**: Secret key for signing JWT authentication tokens
- **Required**: ✅ Yes
- **How to generate**: 
  - Use: `openssl rand -base64 32`
  - Or use an online generator: https://randomkeygen.com/
  - Minimum 32 characters recommended
- **Example**: `a7f3b9c2d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2`

### 4. `CORS_ORIGIN`
```
Key: CORS_ORIGIN
Value: https://your-frontend-url.vercel.app
```
- **Purpose**: Allows your frontend to make API requests
- **Required**: ✅ Yes (for production)
- **Note**: 
  - Update this AFTER you deploy your frontend
  - Must match your frontend URL exactly (including https://)
  - Can add multiple origins separated by commas if needed
  - For development, you can use: `*` (not recommended for production)

### 5. `RAZORPAY_KEY_ID` (Optional)
```
Key: RAZORPAY_KEY_ID
Value: rzp_test_xxxxxxxxxxxxx
```
- **Purpose**: Razorpay payment gateway key
- **Required**: ❌ No (only if using payments)
- **Note**: Get this from Razorpay dashboard

### 6. `RAZORPAY_KEY_SECRET` (Optional)
```
Key: RAZORPAY_KEY_SECRET
Value: your_razorpay_secret_key
```
- **Purpose**: Razorpay payment gateway secret
- **Required**: ❌ No (only if using payments)
- **Note**: Get this from Razorpay dashboard

### 7. `GEMINI_API_KEY` (Optional)
```
Key: GEMINI_API_KEY
Value: AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```
- **Purpose**: Google Gemini API key for AI chatbot
- **Required**: ❌ No (only if using chatbot)
- **Note**: Get this from Google Cloud Console

### 8. `DATABASE_URL` (Optional)
```
Key: DATABASE_URL
Value: postgresql://user:password@host:5432/dbname
```
- **Purpose**: PostgreSQL database connection string
- **Required**: ❌ No (currently using in-memory storage)
- **Note**: 
  - Only needed if you set up PostgreSQL database
  - Render provides this automatically if you create a PostgreSQL database
  - Copy from your database service's "Connection String"

---

## 🚀 Quick Setup Guide

### Minimum Setup (Required Only)

Add these 3 variables first:

1. **NODE_ENV** = `production`
2. **PORT** = `3000`
3. **JWT_SECRET** = `[generate a random 32+ character string]`

### After Frontend is Deployed

4. **CORS_ORIGIN** = `https://your-actual-frontend-url.vercel.app`

---

## 📸 Visual Guide

In Render Dashboard:

1. Click your service name
2. Go to **"Environment"** tab (left sidebar)
3. Scroll to **"Environment Variables"** section
4. Click **"Add Environment Variable"** button
5. Enter **Key** and **Value**
6. Click **"Save Changes"**
7. Service will automatically restart

---

## ✅ Verification Checklist

After adding variables:

- [ ] `NODE_ENV` is set to `production`
- [ ] `PORT` is set (even if Render overrides it)
- [ ] `JWT_SECRET` is set with a strong random key
- [ ] `CORS_ORIGIN` matches your frontend URL (add after frontend deploy)
- [ ] Service restarted successfully
- [ ] Health check endpoint works: `https://your-service.onrender.com/health`

---

## 🔄 After Adding Variables

1. **Service automatically restarts** - Wait 1-2 minutes
2. **Check logs** - Go to "Logs" tab to see if server started successfully
3. **Test health endpoint** - Visit `https://your-service.onrender.com/health`

---

## ⚠️ Important Notes

1. **JWT_SECRET**: 
   - Never commit this to Git
   - Must be unique and secret
   - Change it if compromised

2. **CORS_ORIGIN**: 
   - Must include `https://` protocol
   - No trailing slash
   - Must match frontend URL exactly

3. **Port**: 
   - Render may override PORT automatically
   - Still good to set it explicitly

4. **Sensitive Data**: 
   - Never share your environment variables
   - Keep them secret
   - Use different values for development and production

---

## 🔍 Troubleshooting

### Service won't start
- Check all required variables are set
- Verify JWT_SECRET is at least 32 characters
- Check logs for specific errors

### CORS errors in frontend
- Verify CORS_ORIGIN matches frontend URL exactly
- Include `https://` in CORS_ORIGIN
- Restart service after changing CORS_ORIGIN

### Authentication not working
- Verify JWT_SECRET is set correctly
- Check backend logs for JWT errors
- Ensure JWT_SECRET is the same across deployments

---

## 📝 Example: Complete Setup

Here's what your Environment Variables section should look like:

```
NODE_ENV=production
PORT=3000
JWT_SECRET=a7f3b9c2d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2
CORS_ORIGIN=https://your-frontend-app.vercel.app
```

(Optional)
```
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxxx
RAZORPAY_KEY_SECRET=your_secret_key
GEMINI_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

---

**Need help?** Check Render logs in the dashboard for specific error messages!
