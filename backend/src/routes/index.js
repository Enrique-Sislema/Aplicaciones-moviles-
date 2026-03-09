const express = require('express');
const router = express.Router();

// Mount sub-routers
router.use('/hello', require('./helloRoutes'));
router.use('/auth', require('./authRoutes'));

module.exports = router;