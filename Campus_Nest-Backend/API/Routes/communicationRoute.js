const express= require('express');
const router= express.Router();

const communicationController = require('../Controllers/communicationController');

router.post('/createEntry', communicationController.createCommunication);

router.get('/getCommunicationsByOwnerId/:ownerId', communicationController.getCommunicationsByOwnerId);

router.get('/getCommunicationsByPropertyId/:propertyId', communicationController.getCommunicationsByPropertyId);

router.get('/getCommunicationsByUserId/:userId', communicationController.getCommunicationsByUserId);

module.exports = router;