const mongoose = require('mongoose');

const attendanceLogSchema = new mongoose.Schema({
    student: {
        type: mongoose.Schema.Types.ObjectId,
        required: [true, 'የተማሪው ID ያስፈልጋል']
    },
    locationType: {
        type: String,
        enum: ['Classroom', 'Library', 'Dormitory', 'Lecture Hall', 'Off-Campus'],
        required: [true, 'የቦታው አይነት መታወቅ አለበት']
    },
    checkIn: { 
        type: Date, 
        default: Date.now 
    },
    checkOut: { 
        type: Date 
    },
    stayedOvernight: { 
        type: Boolean, 
        default: false 
    }
});

module.exports = mongoose.model('AttendanceLog', attendanceLogSchema);