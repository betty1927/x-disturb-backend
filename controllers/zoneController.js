const Zone = require('../models/Zone');

// 1. ዞን ለመፍጠር
exports.createZone = async (req, res, next) => {
    try {
        const { name, campusId, coordinates } = req.body;
        if (!name || !campusId || !coordinates) {
            return res.status(400).json({ success: false, message: 'Name, campusId, and coordinates are required' });
        }
        const zone = await Zone.create({ name, campus: campusId, coordinates });
        res.status(201).json({ success: true, data: zone });
    } catch (err) {
        next(err);
    }
};

// 2. ሁሉንም ዞን ለማግኘት (በ Pagination - ሊኡል የጠየቀው)
exports.getAllZones = async (req, res, next) => {
    try {
        // ገጽ ቁጥር (Page) እና በአንድ ገጽ ላይ የሚታየውን መጠን (Limit) ከ Query እንወስዳለን
        const page = parseInt(req.query.page, 10) || 1;
        const limit = parseInt(req.query.limit, 10) || 10;
        const startIndex = (page - 1) * limit;

        const total = await Zone.countDocuments();
        const zones = await Zone.find()
            .populate('campus')
            .skip(startIndex)
            .limit(limit);

        res.status(200).json({
            success: true,
            count: zones.length,
            pagination: {
                total,
                page,
                limit,
                pages: Math.ceil(total / limit)
            },
            data: zones
        });
    } catch (err) {
        next(err);
    }
};

// 3. ዞን ለማሻሻል (PUT)
exports.updateZone = async (req, res, next) => {
    try {
        const zone = await Zone.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!zone) {
            return res.status(404).json({ success: false, message: 'Zone not found' });
        }
        res.status(200).json({ success: true, data: zone });
    } catch (err) {
        next(err);
    }
};

// 4. ዞን ለማጥፋት (DELETE)
exports.deleteZone = async (req, res, next) => {
    try {
        const zone = await Zone.findByIdAndDelete(req.params.id);
        if (!zone) {
            return res.status(404).json({ success: false, message: 'Zone not found' });
        }
        res.status(200).json({ success: true, message: 'Zone deleted successfully' });
    } catch (err) {
        next(err);
    }
};