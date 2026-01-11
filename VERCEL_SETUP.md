# 🚀 Vercel Deployment Configuration

## ⚙️ Vercel Settings for Your Project

Since your frontend is in a subdirectory, use these settings in the Vercel dashboard:

### **Root Directory**
```
frontend
```

### **Framework Preset**
```
Vite
```
(Or leave blank - Vercel will auto-detect)

### **Build Command**
```
npm run build
```
(Leave empty if Root Directory is set to `frontend`)

### **Output Directory**
```
dist
```

### **Install Command**
```
npm install
```
(Leave empty if Root Directory is set to `frontend`)

---

## 📝 Step-by-Step Vercel Setup

1. **Go to Vercel Dashboard**
   - Visit [vercel.com](https://vercel.com)
   - Click "Add New..." → "Project"

2. **Import Repository**
   - Select your GitHub repository: `SDP42/HackNova-L5614`
   - Click "Import"

3. **Configure Project Settings**
   
   **Project Settings:**
   - **Project Name**: `swift-logistics-frontend` (or any name)
   
   **Build and Output Settings:**
   - **Framework Preset**: `Vite` (or `Other` if Vite not shown)
   - **Root Directory**: `frontend` ⚠️ **IMPORTANT**
   - **Build Command**: `npm run build` (or leave empty)
   - **Output Directory**: `dist`
   - **Install Command**: `npm install` (or leave empty)

4. **Environment Variables**
   Click "Environment Variables" and add:
   ```
   VITE_API_URL = https://your-backend-url.onrender.com
   ```
   (Replace with your actual backend URL)

5. **Deploy**
   - Click "Deploy"
   - Wait for build to complete
   - Your site will be live!

---

## ✅ Quick Reference

| Setting | Value |
|---------|-------|
| **Root Directory** | `frontend` |
| **Framework Preset** | `Vite` |
| **Build Command** | `npm run build` |
| **Output Directory** | `dist` |
| **Install Command** | `npm install` |

---

## 🔍 Troubleshooting

### If build fails:
- ✅ Make sure **Root Directory** is set to `frontend`
- ✅ Check that `package.json` exists in `frontend/` directory
- ✅ Verify environment variables are set correctly
- ✅ Check build logs for specific errors

### If site shows 404:
- ✅ Verify **Output Directory** is `dist` (not `frontend/dist`)
- ✅ Check that build completed successfully
- ✅ Verify `vercel.json` rewrites are correct

---

## 📌 Alternative: Manual Configuration

If the dashboard doesn't work, you can also configure via `vercel.json` file (already created in your repo).

The `vercel.json` file will be automatically used by Vercel.

---

**Need help?** Check the build logs in Vercel dashboard for specific error messages.
