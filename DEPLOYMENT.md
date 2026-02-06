# HRMS Lite Frontend - Deployment Guide

This guide covers deploying the HRMS Lite frontend to various platforms.

## 📦 Build Configuration

**Build Command:**

```bash
npm run build
```

**Output Directory:** `dist`

**Build Files:**

```
dist/
├── index.html
├── assets/
│   ├── index-[hash].js
│   └── index-[hash].css
└── vite.svg
```

## 🚀 Deployment Platforms

### 1. Vercel (Recommended)

#### Automatic Deployment

1. **Connect GitHub Repository:**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository

2. **Configure Build Settings:**
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

3. **Add Environment Variables:**

   ```
   VITE_API_BASE_URL=https://hrms-backend-production-9132.up.railway.app
   VITE_APP_NAME=HRMS Lite
   VITE_APP_VERSION=1.0.0
   ```

4. **Deploy:**
   - Click "Deploy"
   - Wait for build to complete

#### Vercel CLI Deployment

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Production deploy
vercel --prod
```

### 2. Netlify

#### Automatic Deployment

1. **Connect Repository:**
   - Go to [netlify.com](https://netlify.com)
   - Click "Add new site" > "Import an existing project"
   - Connect GitHub

2. **Configure Build:**
   - Build Command: `npm run build`
   - Publish Directory: `dist`
   - Node Version: 18 (in Environment)

3. **Environment Variables:**
   - Go to Site settings > Build & deploy > Environment
   - Add:
     ```
     VITE_API_BASE_URL=https://hrms-backend-production-9132.up.railway.app
     VITE_APP_NAME=HRMS Lite
     VITE_APP_VERSION=1.0.0
     ```

4. **Create `netlify.toml`:**

   ```toml
   [build]
     command = "npm run build"
     publish = "dist"

   [[redirects]]
     from = "/*"
     to = "/index.html"
     status = 200
   ```

#### Netlify CLI Deployment

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Login
netlify login

# Deploy preview
netlify deploy

# Production deploy
netlify deploy --prod
```

### 3. Railway

1. **Create New Project:**
   - Go to [railway.app](https://railway.app)
   - Click "New Project" > "Deploy from GitHub repo"

2. **Configure:**
   - Build Command: `npm run build`
   - Start Command: `npx serve dist`

3. **Environment Variables:**
   - Add in Settings > Variables

4. **Generate Domain:**
   - Settings > Networking > Generate Domain

### 4. AWS Amplify

1. **Connect Repository:**
   - Go to AWS Amplify Console
   - Click "Host web app"
   - Connect GitHub

2. **Build Settings:**

   ```yaml
   version: 1
   frontend:
     phases:
       preBuild:
         commands:
           - npm install
       build:
         commands:
           - npm run build
     artifacts:
       baseDirectory: dist
       files:
         - "**/*"
     cache:
       paths:
         - node_modules/**/*
   ```

3. **Environment Variables:**
   - Add in App settings > Environment variables

### 5. Docker Deployment

**Dockerfile:**

```dockerfile
# Build stage
FROM node:18-alpine as build

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine

COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

**nginx.conf:**

```nginx
server {
    listen 80;
    server_name localhost;
    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api {
        proxy_pass https://hrms-backend-production-9132.up.railway.app;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

**Build and Run:**

```bash
# Build image
docker build -t hrms-frontend .

# Run container
docker run -p 80:80 hrms-frontend
```

## 🔧 Post-Deployment Configuration

### 1. Update Backend CORS

Add your frontend URL to the backend's CORS configuration:

```python
# Backend settings
CORS_ORIGINS = [
    "http://localhost:3000",
    "http://localhost:5173",
    "https://your-frontend-url.vercel.app",
    "https://your-frontend-url.netlify.app"
]
```

### 2. SSL/HTTPS

All recommended platforms provide automatic SSL certificates. Ensure:

- API calls use HTTPS in production
- No mixed content warnings

### 3. Custom Domain

#### Vercel:

1. Go to Project Settings > Domains
2. Add your domain
3. Update DNS records

#### Netlify:

1. Go to Domain settings
2. Add custom domain
3. Configure DNS

## ✅ Post-Deployment Checklist

- [ ] Build completed successfully
- [ ] All environment variables set correctly
- [ ] Frontend loads without console errors
- [ ] API calls working (no CORS errors)
- [ ] All pages navigable (check routing)
- [ ] Dashboard shows statistics
- [ ] Can create new employee
- [ ] Can mark attendance
- [ ] Can delete employee
- [ ] Toast notifications working
- [ ] Mobile responsive working
- [ ] SSL certificate active

## 🔍 Troubleshooting

### CORS Errors

```
Access to XMLHttpRequest blocked by CORS policy
```

**Solution:** Add frontend URL to backend CORS_ORIGINS

### 404 on Page Refresh

**Solution:** Configure server redirects for SPA routing

- Vercel: Works automatically
- Netlify: Add `netlify.toml` with redirects
- Nginx: Add `try_files` directive

### Environment Variables Not Working

**Solution:**

- Ensure variables start with `VITE_`
- Rebuild after adding variables
- Check they're set in build environment, not runtime

### Build Failing

**Solution:**

1. Check Node.js version (18+)
2. Run `npm install` locally
3. Check for TypeScript/ESLint errors
4. Review build logs

## 📊 Performance Optimization

1. **Enable Compression:**
   - Vercel/Netlify: Automatic
   - Nginx: `gzip on;`

2. **CDN:**
   - Use platform's built-in CDN
   - Assets cached at edge locations

3. **Caching Headers:**
   ```nginx
   location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
       expires 1y;
       add_header Cache-Control "public, immutable";
   }
   ```

## 🔐 Security Headers

Add these headers for production:

```nginx
add_header X-Frame-Options "SAMEORIGIN" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-XSS-Protection "1; mode=block" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
```

## 📈 Monitoring

1. **Vercel Analytics:** Built-in analytics dashboard
2. **Netlify Analytics:** Available as add-on
3. **External:** Google Analytics, Plausible, etc.

---

## Quick Reference

| Platform | Build Command   | Output Dir | Deploy Command          |
| -------- | --------------- | ---------- | ----------------------- |
| Vercel   | `npm run build` | `dist`     | `vercel --prod`         |
| Netlify  | `npm run build` | `dist`     | `netlify deploy --prod` |
| Railway  | `npm run build` | `dist`     | Git push                |
| Docker   | `npm run build` | `dist`     | `docker build`          |
