# 🚀 Deploy React Frontend to Heroku

## ✅ All Changes Applied!

Your React frontend is now configured for Heroku deployment.

---

## 📋 What Was Changed:

### 1. ✅ Environment Configuration
- **`.env`** - Updated to use Heroku backend URL
- **`.env.production`** - Created for production builds
- **`.env.example`** - Updated with both dev and prod examples

### 2. ✅ Heroku Configuration Files
- **`static.json`** - Created for static file serving (buildpack configuration)
- **`package.json`** - Added:
  - `heroku-postbuild` script for automatic builds
  - Node/npm engines specification
  - Removed local proxy (not needed in production)

### 3. ✅ API Configuration
- **`src/services/api.ts`** - Increased timeout to 60s for AI processing
- Backend URL: `https://invoicereaderbd-cd4c7c8d916f.herokuapp.com/api`

### 4. ✅ Project Cleanup
- **`.gitignore`** - Created to exclude sensitive files and build artifacts

---

## 🚀 Deploy to Heroku

### Step 1: Install Heroku CLI
```bash
# Download from: https://devcenter.heroku.com/articles/heroku-cli
# Or with npm:
npm install -g heroku
```

### Step 2: Login to Heroku
```bash
heroku login
```

### Step 3: Create Heroku App
```bash
# Initialize git if not already done
git init
git add .
git commit -m "Configure for Heroku deployment"

# Create new Heroku app
heroku create your-invoice-reader-frontend

# Or use existing app
heroku git:remote -a your-existing-app-name
```

### Step 4: Add Buildpacks
```bash
# Add Node.js buildpack
heroku buildpacks:add heroku/nodejs

# Add static buildpack for serving React build
heroku buildpacks:add https://github.com/heroku/heroku-buildpack-static
```

### Step 5: Set Environment Variables
```bash
# Set the backend API URL
heroku config:set REACT_APP_API_BASE_URL=https://invoicereaderbd-cd4c7c8d916f.herokuapp.com/api
```

### Step 6: Deploy
```bash
git push heroku main
# Or if your branch is named master:
# git push heroku master
```

### Step 7: Open Your App
```bash
heroku open
```

---

## 🔍 Verify Deployment

### Check Build Logs
```bash
heroku logs --tail
```

### Check App Status
```bash
heroku ps
```

### Check Config
```bash
heroku config
```

---

## 🔧 Update Backend CORS

After deploying, update your backend to allow requests from your frontend:

```bash
# Get your frontend URL (e.g., https://your-app.herokuapp.com)
heroku info

# Then update backend CORS:
heroku config:set FRONTEND_URL="https://your-frontend-app.herokuapp.com" -a invoicereaderbd
```

---

## 📦 File Structure (Production Ready)

```
invoicereader/
├── public/                    ✅ Static assets
├── src/                       ✅ React source code
│   ├── components/
│   ├── pages/
│   ├── services/
│   │   ├── api.ts            ✅ Configured with Heroku backend
│   │   ├── invoiceService.ts
│   │   └── fieldService.ts
│   ├── App.tsx
│   └── index.tsx
├── .env                       ✅ Current environment (gitignored)
├── .env.example               ✅ Template
├── .env.production            ✅ Production config
├── .gitignore                 ✅ Ignore sensitive files
├── static.json                ✅ Heroku static config
├── package.json               ✅ Updated with Heroku scripts
└── tsconfig.json             ✅ TypeScript config
```

---

## 🧪 Test Locally Before Deploy

### Build Production Version
```bash
npm run build
```

### Test Production Build Locally
```bash
# Install serve globally
npm install -g serve

# Serve the build folder
serve -s build

# Open http://localhost:3000
```

---

## 🔄 Updating Your Deployment

```bash
# Make changes to your code
git add .
git commit -m "Your changes"
git push heroku main

# View logs
heroku logs --tail
```

---

## 🐛 Troubleshooting

### Build Fails
```bash
# Check build logs
heroku logs --tail

# Common issues:
# 1. Missing dependencies - check package.json
# 2. TypeScript errors - run `npm run build` locally first
# 3. Environment variables - check `heroku config`
```

### CORS Errors
```bash
# Make sure backend has your frontend URL
heroku config:set FRONTEND_URL="https://your-app.herokuapp.com" -a invoicereaderbd
```

### App Not Loading
```bash
# Check if app is running
heroku ps

# Restart app
heroku restart

# Check buildpacks
heroku buildpacks
```

---

## 📊 Current Configuration

| Setting | Value |
|---------|-------|
| **Frontend Type** | React + TypeScript |
| **Backend API** | `https://invoicereaderbd-cd4c7c8d916f.herokuapp.com/api` |
| **Node Version** | 18.x |
| **Build Command** | `npm run build` |
| **Timeout** | 60 seconds |

---

## 🎉 You're Ready to Deploy!

All changes have been applied. Follow the steps above to deploy your React frontend to Heroku!

### Quick Deploy Commands:
```bash
git add .
git commit -m "Configure for Heroku deployment"
heroku create your-app-name
heroku buildpacks:add heroku/nodejs
heroku buildpacks:add https://github.com/heroku/heroku-buildpack-static
heroku config:set REACT_APP_API_BASE_URL=https://invoicereaderbd-cd4c7c8d916f.herokuapp.com/api
git push heroku main
heroku open
```

---

**Questions?** Check Heroku logs: `heroku logs --tail`
