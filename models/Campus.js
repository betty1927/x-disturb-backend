const mongoose = require('mongoose');

const campusSchema = new mongoose.Schema({
    name: { 
        type: String, 
        required: [true, 'የካምፓሱ ስም መሞላት አለበት'], 
        unique: true 
    },
    location: { 
        type: String, 
        required: [true, 'የካምፓሱ አድራሻ መሞላት አለበት'] 
    },
    createdAt: { 
        type: Date, 
        default: Date.now 
    }
});

module.exports = mongoose.model('Campus', campusSchema);