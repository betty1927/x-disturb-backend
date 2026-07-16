const Attendance = require('../models/Attendance');

// 1. Check-In ለመመዝገብ
exports.checkIn = async (req, res, next) => {
    try {
        const { studentId, zoneId } = req.body;
        if (!studentId || !zoneId) {
            return res.status(400).json({ success: false, message: 'studentId and zoneId are required' });
        }

        const attendance = await Attendance.create({
            studentId,
            zone: zoneId,
            checkInTime: new Date()
        });

        res.status(201).json({ success: true, data: attendance });
    } catch (err) {
        next(err);
    }
};

// 2. Check-Out ለመመዝገብ
exports.checkOut = async (req, res, next) => {
    try {
        const { studentId, zoneId } = req.body;
        
        // ገና Check-Out ያላደረገ የመጨረሻውን ሪከርድ እንፈልጋለን
        const attendance = await Attendance.findOne({
            studentId,
            zone: zoneId,
            checkOutTime: { $exists: false }
        }).sort({ checkInTime: -1 });

        if (!attendance) {
            return res.status(404).json({ success: false, message: 'No active check-in found for this student' });
        }

        attendance.checkOutTime = new Date();
        await attendance.save();

        res.status(200).json({ success: true, data: attendance });
    } catch (err) {
        next(err);
    }
};

// 3. የበለጸገ አናሊቲክስ (Time-spent calculation & Date filtering)
exports.getAnalytics = async (req, res, next) => {
    try {
        const { startDate, endDate } = req.query;
        let matchStage = {};

        // 📅 የቅድን ማጣሪያ (Date Filtering)
        if (startDate || endDate) {
            matchStage.checkInTime = {};
            if (startDate) matchStage.checkInTime.$gte = new Date(startDate);
            if (endDate) matchStage.checkInTime.$lte = new Date(endDate);
        }

        const analytics = await Attendance.aggregate([
            { $match: matchStage },
            {
                $group: {
                    _id: '$zone',
                    totalVisits: { $sum: 1 },
                    // Check-out ያደረጉትን ብቻ ሰዓታቸውን እናሰላለን
                    totalDurationInMs: {
                        $sum: {
                            $cond: [
                                { $and: ["$checkInTime", "$checkOutTime"] },
                                { $subtract: ["$checkOutTime", "$checkInTime"] },
                                0
                            ]
                        }
                    }
                }
            },
            {
                $project: {
                    zoneId: '$_id',
                    totalVisits: 1,
                    // Duration ን ወደ ደቂቃ (Minutes) እንቀይረዋለን
                    totalDurationMinutes: { $divide: ["$totalDurationInMs", 60000] },
                    _id: 0
                }
            }
        ]);

        res.status(200).json({ success: true, data: analytics });
    } catch (err) {
        next(err);
    }
};