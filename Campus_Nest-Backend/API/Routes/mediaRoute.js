const express = require('express');
const router = express.Router();
const mediaController = require('../Controllers/mediaController');

// Route for creating a new media file
router.post('/uploadMedia/:propertyId', (req, res, next) => {
    next();
  }, mediaController.upload.array('mediaFiles', 10), mediaController.uploadMedia);
  
router.get('/getMediaForProperty/:propertyId', mediaController.getMediaForProperty);

router.get('/getMedia/:id', mediaController.getMediaById);

router.delete('/deleteMedia/:id', mediaController.deleteMediaById);

module.exports = router;