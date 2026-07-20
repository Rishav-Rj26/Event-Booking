const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const fs = require('fs');

dotenv.config();

const authRoutes = require('./routes/auth');
const eventRoutes = require('./routes/event');
const bookingRoutes = require('./routes/bookings');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/bookings', bookingRoutes);

// Also mount routes without /api prefix to prevent 404 errors if VITE_API_URL is configured without /api
app.use('/auth', authRoutes);
app.use('/events', eventRoutes);
app.use('/bookings', bookingRoutes);

// Serve Frontend Static Files (in production or when built on Render)
const distPath = path.join(__dirname, '../frontend/dist');
const indexHtmlPath = path.resolve(distPath, 'index.html');

if (fs.existsSync(indexHtmlPath)) {
    app.use(express.static(distPath));
    app.use((req, res) => {
        res.sendFile(indexHtmlPath);
    });
} else {
    // If static build doesn't exist (e.g. standalone API deployment on Render), return friendly API status instead of 404
    app.get('/', (req, res) => {
        res.json({ status: 'active', message: 'Eventora API Server is running successfully!', apiEndpoints: '/api/events' });
    });
}

// Database Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.error('MongoDB Connection Error:', err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));