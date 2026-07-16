const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// 1. የ Route ፋይሎችን ማስገባት
const campusRoutes = require('./routes/campusRoutes');
const zoneRoutes = require('./routes/zoneRoutes');
const attendanceRoutes = require('./routes/attendanceRoutes');

const app = express();

// 2. Middlewares ማዘጋጀት
app.use(cors());
app.use(express.json()); // JSON ዳታ ለመቀበል

// 📝 Simple Logging Middleware (ሊኡል የጠየቀው)
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} request to ${req.url}`);
    next();
});

// 🛡️ NoSQL Injection ለመከላከል የራሳችንን ቀላልና አስተማማኝ Middleware እንጠቀም
app.use((req, res, next) => {
    const sanitize = (obj) => {
        if (obj instanceof Object) {
            for (let key in obj) {
                if (key.startsWith('$') || key.startsWith('.')) {
                    delete obj[key];
                } else {
                    sanitize(obj[key]);
                }
            }
        }
    };
    sanitize(req.body);
    sanitize(req.params);
    try {
        sanitize(req.query);
    } catch (e) {}
    next();
});

// 3. የ Routes መገናኛዎች
app.use('/api', campusRoutes);
app.use('/api', zoneRoutes);
app.use('/api', attendanceRoutes);

// 4. ቀላል የመፈተኛ ራውት
app.get('/', (req, res) => {
    res.send('X-Disturb Backend is Running successfully! 🚀');
});

// 🚨 Centralized Error Handling Middleware (ሊኡል የጠየቀው)
app.use((err, req, res, next) => {
    console.error('💥 Error status:', err.stack);
    const statusCode = err.statusCode || 500;
    res.status(statusCode).json({
        success: false,
        message: err.message || 'Internal Server Error',
        stack: process.env.NODE_ENV === 'production' ? null : err.stack
    });
});

// 5. ከ MongoDB ጋር ማገናኘት
const PORT = process.env.PORT || 5001;
const MONGO_URI = process.env.MONGO_URI;

mongoose.connect(MONGO_URI)
    .then(() => {
        console.log('✅ MongoDB Database connected successfully!');
        app.listen(PORT, () => {
            console.log(`🚀 Server is running on port: ${PORT}`);
        });
    })
    .catch((err) => {
        console.error('❌ Database connection error:', err.message);
    });