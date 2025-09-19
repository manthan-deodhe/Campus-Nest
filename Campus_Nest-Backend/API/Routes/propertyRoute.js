const express= require('express');
const router= express.Router();

const propertyController= require('../Controllers/propertyController');

router.post('/', propertyController.createProperty);

router.get('/', propertyController.getAllProperties);

router.get('/:id', propertyController.getPropertyById);

router.put('/:id', propertyController.updatePropertyById);

router.put('/block/:id',propertyController.blockProperty);

router.put('/unblock/:id',propertyController.unBlockProperty);

router.put('/verify/:id',propertyController.verifyProperty);

router.put('/unVerify/:id',propertyController.unVerifyProperty);

router.put('/markAvailable/:id',propertyController.markPropertyAvailable);

router.put('/markUnavailable/:id',propertyController.markPropertyUnavailable);

router.get('/getAll/UnblockedAndAvailableProperties',propertyController.getAllUnblockedAndAvailableProperties);

router.get('/getAllOwnerProperties/:ownerId', propertyController.getAllPropertiesByOwnerId);

router.post('/getAllPropertiesByLocationAddress', propertyController.getAllPropertiesByLocationAddress);

router.get('/getAllLikedPropertiesByUserId/:userId', propertyController.getAllLikedPropertiesByUserId);




module.exports=router;
