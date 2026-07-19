# 🚀 Complete Render Deployment Guide (Eventora)

This guide will walk you step-by-step through deploying the full-stack **Eventora MERN Application** (`Event-Booking`) to [Render.com](https://render.com) for free on a single domain.

---

## 🏗️ How Our Production Setup Works

We have optimized the codebase so that:
1. **Frontend (`React + Vite`)** is built into static files (`frontend/dist`).
2. **Backend (`Node.js + Express`)** serves `/api/*` requests **AND** serves the compiled static frontend + SPA fallback (`index.html`) on the same domain and port (`process.env.PORT`).
3. **API Requests** automatically detect the environment: in local dev they use `http://localhost:5000/api`, and on Render they use `/api` cleanly without CORS issues.

---

## ⚡ Method 1: Automated Blueprint Setup (Recommended & Fastest)

Because we have added `render.yaml` at the root of the project, deploying takes just 3 clicks:

1. **Push your code to GitHub / GitLab:**
   ```bash
   git add .
   git commit -m "Configure production deployment for Render"
   git push origin main
   ```
2. Log in to your [Render Dashboard](https://dashboard.render.com).
3. Click the **New +** button in the top right and select **Blueprint**.
4. Connect your GitHub repository (`Event-Booking`).
5. Render will automatically detect the `render.yaml` file and create the `eventora-app` Web Service.
6. Under **Environment Variables**, provide values for the secret variables:
   - `MONGO_URI`: Your MongoDB Atlas Connection String (e.g. `mongodb+srv://user:pass@cluster0.net/events`)
   - `EMAIL_USER`: Your Gmail address used for sending OTPs
   - `EMAIL_PASS`: Your 16-character Gmail App Password
7. Click **Apply Blueprint**. Render will install dependencies, build the frontend, and start your unified server!

---

## 🔧 Method 2: Manual Web Service Setup

If you prefer configuring the service manually without `render.yaml`, follow these steps:

### Step 1: Create a New Web Service
1. In the [Render Dashboard](https://dashboard.render.com), click **New +** > **Web Service**.
2. Connect your repository.

### Step 2: Configure Service Settings
Fill out the configuration fields exactly as shown below:

| Field | Setting |
| :--- | :--- |
| **Name** | `eventora-platform` (or any unique name) |
| **Region** | Singapore, Frankfurt, or Oregon (closest to your users) |
| **Branch** | `main` |
| **Root Directory** | *(Leave blank / empty)* |
| **Runtime** | `Node` |
| **Build Command** | `npm run build` |
| **Start Command** | `npm start` |
| **Instance Type** | `Free` |

> [!NOTE]
> `npm run build` automatically runs `npm run install-all` (installing root, backend, and frontend dependencies) and then builds `frontend/dist`.
> `npm start` runs `node backend/server.js`, starting Express on Render's assigned port.

### Step 3: Add Environment Variables
Scroll down to the **Environment Variables** section and add the following keys:

| Key | Value Example | Description |
| :--- | :--- | :--- |
| `NODE_ENV` | `production` | Tells Express and Vite we are running in production |
| `PORT` | `5000` | Optional fallback (Render sets `PORT` automatically) |
| `MONGO_URI` | `mongodb+srv://admin:pass@cluster.mongodb.net/events` | MongoDB Atlas database connection string |
| `JWT_SECRET` | `mySuperSecretJwtKey2026` | Random secure string for signing user tokens |
| `EMAIL_USER` | `your.email@gmail.com` | Gmail address that sends OTP verification emails |
| `EMAIL_PASS` | `abcd efgh ijkl mnop` | 16-character Gmail App Password (NOT regular password) |

Click **Create Web Service**.

---

## 🌱 Step 4: Seeding Demo Data on Render (Optional)

Once your application is deployed and running, you can seed initial demo events and users into your MongoDB Atlas database:
1. Go to your Web Service in the Render Dashboard.
2. Click on the **Shell** tab on the left menu.
3. In the terminal prompt, run:
   ```bash
   npm run seed
   ```
4. You will see `MongoDB Connected` followed by demo users and events being generated!

---

## ❓ Common Errors & Troubleshooting

### 1. `Cannot GET /` on the deployed URL
- **Cause:** The frontend build (`frontend/dist`) was not created or `NODE_ENV` is not `production`.
- **Fix:** Verify your **Build Command** is set to `npm run build` and your **Start Command** is `npm start`.

### 2. `MongoDB Connection Error` in deployment logs
- **Cause:** Your IP is blocked by MongoDB Atlas, or your `MONGO_URI` variable is incorrect.
- **Fix:** Go to MongoDB Atlas > **Network Access** > Click **Add IP Address** > Select **Allow Access From Anywhere (`0.0.0.0/0`)**. Render uses dynamic IP addresses, so `0.0.0.0/0` is required.

### 3. OTP Emails not sending (`Error sending OTP email`)
- **Cause:** You entered your regular Gmail password instead of a Google App Password.
- **Fix:** Enable **2-Step Verification** on your Google Account, go to [App Passwords](https://myaccount.google.com/apppasswords), generate a 16-letter App Password, and put it in `EMAIL_PASS`.

### 4. API Calls returning `Network Error` or `CORS Error`
- **Cause:** The frontend is trying to connect to `localhost:5000` instead of the production API.
- **Fix:** This is already fixed in our codebase (`axios.js`). When deployed using `npm start`, all API calls automatically route to `/api` on the same domain.
