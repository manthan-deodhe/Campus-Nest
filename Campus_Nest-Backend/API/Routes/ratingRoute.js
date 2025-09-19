const express= require('express');
const router= express.Router();

const ratingController= require('../Controllers/ratingController');

router.get('/getAllRatings', ratingController.getAllRatings);

router.post('/createNewEntry', ratingController.createRatingEntry);

router.get('/getAllRatingsOfTheProperty/:propertyId', ratingController.getAllRatingsOfTheProperty);

router.get('/getAllTheHistoryOfTheVerifier/:verifierId', ratingController.getAllTheHistoryOfTheVerifier);

router.patch('/incentivizeTheVerifier/:propertyId', ratingController.incentivizeTheVerifier);

router.get('/getAllTheIncentivizedRatingsByPropertyId/:verifierId', ratingController.getAllTheIncentivizedRatingsByPropertyId);


module.exports=router;
