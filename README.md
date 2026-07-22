# 🎫 EventBooker — Event Booking Platform

A full-stack event booking web application built with the **MERN stack** (MongoDB, Express.js, React, Node.js). Users can browse events, register with OTP email verification, and book tickets. Admins can create events, manage bookings, and track revenue — all from a sleek, modern dashboard.

---

## ✨ Features

### 👤 User Features
- **Browse Events** — View upcoming events with cover images, categories, dates, locations, pricing, and live seat availability
- **Search Events** — Real-time debounced search to filter events by title
- **OTP-Based Registration** — Secure email verification during sign-up using 6-digit OTP
- **Book Events** — OTP-verified booking flow to prevent spam registrations
- **User Dashboard** — View all your booking requests with status (pending / confirmed / cancelled) and payment info
- **Cancel Bookings** — Cancel any active booking request from the dashboard

### 🔐 Admin Features
- **Admin Dashboard** — Overview with total revenue, paid clients count, and pending request count
- **Create Events** — Publish new events with title, description, date, location, category, pricing, seats, and image URL
- **Delete Events** — Remove events from the platform
- **Manage Bookings** — Approve bookings as "Paid" or "Undecided", or reject them entirely
- **Seat Management** — Seats are automatically adjusted when bookings are confirmed or cancelled

### 🛡️ Security
- **JWT Authentication** — Secure token-based auth with 30-day expiry
- **OTP Email Verification** — For both account registration and event booking
- **Role-Based Access** — Admin-only routes for event creation, deletion, and booking confirmation
- **Password Hashing** — bcrypt-powered password security

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 19, Vite 8, Tailwind CSS 4, React Router 7 |
| **Backend** | Node.js, Express 5, Mongoose 9 |
| **Database** | MongoDB Atlas (cloud) |
| **Auth** | JWT (jsonwebtoken), bcryptjs |
| **Email** | Nodemailer (Gmail SMTP) |
| **Icons** | React Icons (Font Awesome) |
| **HTTP Client** | Axios |
| **Dev Tools** | Nodemon, ESLint, Concurrently |

---

## 📁 Project Structure

```
Event-Booking/
├── package.json              # Root — runs both servers with concurrently
├── backend/
│   ├── server.js             # Express app entry point
│   ├── .env                  # Environment variables
│   ├── seed.js               # Database seeder with demo data
│   ├── controllers/
│   │   ├── authController.js     # Register, login, OTP verification
│   │   ├── eventController.js    # CRUD operations for events
│   │   └── bookingController.js  # Book, confirm, cancel, OTP send
│   ├── models/
│   │   ├── User.js           # User schema (name, email, password, role)
│   │   ├── Event.js          # Event schema (title, date, seats, price)
│   │   ├── Booking.js        # Booking schema (userId, eventId, status)
│   │   └── OTP.js            # OTP schema with TTL expiry
│   ├── middleware/
│   │   └── auth.js           # JWT protect & admin middleware
│   ├── routes/
│   │   ├── auth.js           # /api/auth routes
│   │   ├── event.js          # /api/events routes
│   │   └── bookings.js       # /api/bookings routes
│   └── utils/
│       └── email.js          # Nodemailer OTP & booking email sender
├── frontend/
│   ├── index.html
│   ├── vite.config.js        # Vite + React + Tailwind CSS 4
│   ├── src/
│   │   ├── main.jsx          # App entry point
│   │   ├── App.jsx           # Router + AuthProvider wrapper
│   │   ├── index.css         # Tailwind CSS imports
│   │   ├── components/
│   │   │   └── Navbar.jsx    # Navigation bar with auth state
│   │   ├── context/
│   │   │   └── AuthContext.jsx   # Auth state management (login, register, OTP)
│   │   ├── pages/
│   │   │   ├── Home.jsx          # Hero + search + event cards grid
│   │   │   ├── EventDetail.jsx   # Single event view + booking flow
│   │   │   ├── Login.jsx         # Login form with OTP support
│   │   │   ├── Register.jsx      # Registration form with OTP
│   │   │   ├── UserDashboard.jsx # User's bookings list
│   │   │   ├── AdminDashboard.jsx# Admin panel (stats, events, bookings)
│   │   │   ├── PaymentSuccess.jsx# Booking success page
│   │   │   └── PaymentFailed.jsx # Booking failure page
│   │   └── utils/
│   │       └── axios.js      # Axios instance with JWT interceptor
│   └── public/
└── postmanCollec.json        # Postman API collection for testing
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18+ installed
- **MongoDB Atlas** account (or local MongoDB)
- **Gmail account** with [App Password](https://myaccount.google.com/apppasswords) for email OTP

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd Event-Booking
```

### 2. Configure Environment Variables

Create or edit `backend/.env`:

```env
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/events
JWT_SECRET=your_jwt_secret_key_here
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_gmail_app_password
PORT=5000
```

### 3. Install All Dependencies

```bash
npm run install-all
```

This installs dependencies for the root, backend, and frontend in one command.

### 4. Seed the Database (Optional)

```bash
cd backend
node seed.js
```

This populates the database with:
- **10 users** (1 admin + 9 regular users)
- **6 events** with Unsplash cover images
- **~29 randomized bookings** (pending, confirmed, cancelled)

### 5. Run the Project

```bash
npm run dev
```

This single command starts both servers:

| Server | URL |
|--------|-----|
| Backend API | `http://localhost:5000` |
| Frontend App | `http://localhost:5173` |

---

## 🔑 Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| **Admin** | `admin@eventora.com` | `password123` |
| **User** | `user@eventora.com` | `password123` |

> All seeded users share the password `password123`

---

## 📡 API Endpoints

### Auth (`/api/auth`)
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/register` | Register new user (sends OTP) | ❌ |
| POST | `/login` | Login (returns JWT) | ❌ |
| POST | `/verify-otp` | Verify OTP & activate account | ❌ |

### Events (`/api/events`)
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/` | Get all events (supports `?search=` & `?category=`) | ❌ |
| GET | `/:id` | Get single event by ID | ❌ |
| POST | `/` | Create new event | 🔐 Admin |
| PUT | `/:id` | Update event | 🔐 Admin |
| DELETE | `/:id` | Delete event | 🔐 Admin |

### Bookings (`/api/bookings`)
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/send-otp` | Send booking OTP to user email | 🔐 User |
| POST | `/` | Create booking (requires OTP) | 🔐 User |
| GET | `/my` | Get user's bookings (admin gets all) | 🔐 User/Admin |
| PUT | `/:id/confirm` | Confirm booking + set payment status | 🔐 Admin |
| DELETE | `/:id` | Cancel booking | 🔐 User/Admin |

---

## 📜 Available Scripts

From the **project root** (`Event-Booking/`):

| Command | Description |
|---------|-------------|
| `npm run dev` | Start both backend (nodemon) + frontend (vite) concurrently for local dev |
| `npm start` | Start production server (`node backend/server.js`) serving API + static frontend |
| `npm run build` | Install all dependencies across root/backend/frontend & build Vite bundle |
| `npm run install-all` | Install all dependencies without building |

From **backend/**:

| Command | Description |
|---------|-------------|
| `npm run dev` | Start backend with nodemon (auto-reload) |
| `npm start` | Start backend with node |
| `node seed.js` | Seed database with demo data |

From **frontend/**:

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Build for production |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview production build |

---

## ☁️ Deployment on Render

This repository is **100% configured for 1-click or single-service deployment on Render** using a unified setup where Express serves both the backend API and the compiled Vite frontend.

### Quick Deployment Steps
1. **Push your code to GitHub / GitLab.**
2. In your [Render Dashboard](https://dashboard.render.com), click **New +** > **Blueprint** (recommended) or **Web Service**.
3. If using **Blueprint**, connect this repository. Render will automatically read `render.yaml` and prompt you for secrets (`MONGO_URI`, `EMAIL_USER`, `EMAIL_PASS`).
4. If using **Manual Web Service**:
   - **Build Command:** `npm run build`
   - **Start Command:** `npm start`
   - **Environment Variables:** Set `NODE_ENV=production`, `MONGO_URI`, `JWT_SECRET`, `EMAIL_USER`, `EMAIL_PASS`.

> [!IMPORTANT]
> Make sure **MongoDB Atlas Network Access** is set to allow `0.0.0.0/0` (Allow Access From Anywhere), as Render uses dynamic IP addresses.

For complete step-by-step instructions, screenshots guide, database seeding in production shell, and troubleshooting, read the complete guide: **[DEPLOYMENT.md](file:///a:/Test/Event-Booking/DEPLOYMENT.md)**.

---

## 📄 License

ISC
