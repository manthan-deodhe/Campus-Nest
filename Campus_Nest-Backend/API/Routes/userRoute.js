const express= require('express');
const router= express.Router();

const userController= require('../Controllers/userController');

router.post('/', userController.createUser);
router.get('/', userController.getAllUsers);
router.get('/:id', userController.getUserById);
router.post('/loginUser',userController.loginUser);
router.put('/updateUser/:id', userController.updateUserById);

//Changed Password By Email
router.put('/changePassword/byEmail',  userController.changePasswordByEmail);

router.patch('/requestToSwitchToVerifier/:id', userController.requestToSwitchToVerifier);
router.patch('/confirmSwitchToVerifier/:id', userController.confirmSwitchToVerifier);
router.patch('/rejectSwitchToVerifier/:id', userController.rejectSwitchToVerifier);


router.patch('/like/property', userController.likeProperty);
router.patch('/unLike/property', userController.unLikeProperty);

router.get('/get/All/Requests', userController.getAllTheRequests);

router.patch('/sendEmailRequest/:id', userController.sendEmailRequest);

router.put('/block/:id', userController.blockUser);
router.put('/unblock/:id', userController.unBlockUser);

router.get('/getAll/Verifiers', userController.getAllVerifiers);




module.exports=router;