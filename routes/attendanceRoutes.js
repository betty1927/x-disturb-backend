const express = require('express');
const router = express.Router();
const attendanceController = require('../controllers/attendanceController');

// 1. Check-In ለመመዝገብ
router.post('/attendance/checkin', attendanceController.checkIn);

// 2. Check-Out ለመመዝገብ
router.post('/attendance/checkout', attendanceController.checkOut);

// 3. የበለጸገ አናሊቲክስ (Time-spent & Date filter) ለማግኘት
router.get('/attendance/analytics', attendanceController.getAnalytics);

module.exports = router;