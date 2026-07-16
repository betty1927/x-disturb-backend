const express = require('express');
const router = express.Router();
const zoneController = require('../controllers/zoneController');

router.post('/zone', zoneController.createZone);
router.get('/zone/all', zoneController.getAllZones); // 🔥 Pagination እዚህ ውስጥ ይሰራል
router.put('/zone/:id', zoneController.updateZone);   // 🔥 አዲስ የተጨመረ
router.delete('/zone/:id', zoneController.deleteZone); // 🔥 አዲስ የተጨመረ

module.exports = router;