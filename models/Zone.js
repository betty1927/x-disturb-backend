const mongoose = require('mongoose');

const zoneSchema = new mongoose.Schema({
    name: { 
        type: String, 
        required: [true, 'የጸጥታ ዞኑ ስም መሞላት አለበት'] 
    },
    zoneType: { 
        type: String, 
        enum: ['Library', 'Lecture Hall', 'Examination Center', 'Laboratory', 'Dormitory'], 
        required: [true, 'የዞኑ አይነት መመረጥ አለበት'] 
    },
    // 🔗 ይህ ዞኑን ከካምፓስ ጋር ያገናኘዋል
    campus: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Campus',
        required: [true, 'ዞኑ የሚገኝበት ካምፓስ መታወቅ አለበት']
    },
    createdAt: { 
        type: Date, 
        default: Date.now 
    }
});

module.exports = mongoose.model('Zone', zoneSchema);