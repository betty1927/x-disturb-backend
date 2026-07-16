const express = require('express');
const router = express.Router();
const campusController = require('../controllers/campusController');

router.post('/campus', campusController.createCampus);
router.get('/campus/all', campusController.getAllCampuses); // 🔥 አዲስ የተጨመረ
router.put('/campus/:id', campusController.updateCampus);   // 🔥 አዲስ የተጨመረ
router.delete('/campus/:id', campusController.deleteCampus); // 🔥 አዲስ የተጨመረ

module.exports = router;