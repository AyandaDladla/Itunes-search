const express = require('express');
const router = express.Router();
const itunesController = require('../controllers/itunesController');
const { jwtMiddleware } = require('../middleware/jwtMiddleware');

// Search for music (protected route)
router.get('/search', jwtMiddleware, itunesController.searchMusic);

// Get specific album details (protected route)
router.get('/album/:albumId', jwtMiddleware, itunesController.getAlbumDetails);

module.exports = router;
