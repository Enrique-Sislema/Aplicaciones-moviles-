const express = require('express');
const router = express.Router();
const { hello } = require('../controllers/helloController');

// GET /api/hello (public)
router.get('/', hello);

// GET /api/hello/private (requires authentication)
const { authenticate, authorize } = require('../middlewares/authMiddleware');
router.get('/private', authenticate, hello);

// GET /api/hello/admin (requires admin role)
router.get('/admin', authenticate, authorize('admin'), (req, res) => {
  res.json({ message: 'Hello admin!' });
});

module.exports = router;