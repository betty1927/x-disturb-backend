const Campus = require('../models/Campus');

// 1. ካምፓስ ለመፍጠር
exports.createCampus = async (req, res, next) => {
    try {
        const { name, location } = req.body;
        if (!name || !location) {
            return res.status(400).json({ success: false, message: 'Name and location are required' });
        }
        const campus = await Campus.create({ name, location });
        res.status(201).json({ success: true, data: campus });
    } catch (err) {
        next(err); // ወደ ማእከላዊ ኤረር ማስተናገጃ ይልከዋል
    }
};

// 2. ሁሉንም ካምፓስ ለማግኘት (GET /api/campus/all)
exports.getAllCampuses = async (req, res, next) => {
    try {
        const campuses = await Campus.find();
        res.status(200).json({ success: true, count: campuses.length, data: campuses });
    } catch (err) {
        next(err);
    }
};

// 3. ካምፓስ ለማሻሻል (PUT)
exports.updateCampus = async (req, res, next) => {
    try {
        const campus = await Campus.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!campus) {
            return res.status(404).json({ success: false, message: 'Campus not found' });
        }
        res.status(200).json({ success: true, data: campus });
    } catch (err) {
        next(err);
    }
};

// 4. ካምፓስ ለማጥፋት (DELETE)
exports.deleteCampus = async (req, res, next) => {
    try {
        const campus = await Campus.findByIdAndDelete(req.params.id);
        if (!campus) {
            return res.status(404).json({ success: false, message: 'Campus not found' });
        }
        res.status(200).json({ success: true, message: 'Campus deleted successfully' });
    } catch (err) {
        next(err);
    }
};