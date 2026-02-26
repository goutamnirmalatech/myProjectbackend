// const express =require('express');
// const userprofileRoute = express.Router();
// const {getuserProfile, postuserProfile}= require('../../Controller/userprofileController/userProfile');
// // const validateSchema = require('../../Controller/userprofileController/userProfilevalidation');


// userprofileRoute.get('/viewuserprofile',getuserProfile);
// userprofileRoute.post('/adduserprofile',postuserProfile);

// module.exports=userprofileRoute;



// ===================================================

const express = require('express');
const userprofileRoute = express.Router();

// Import controller functions
const { getuserProfile, postuserProfile,putuserProfile,deleteuserProfile,getByuserid} = require('../../Controller/userprofileController/userProfile');

// Import multer middleware
const uploadProfile = require('../../Middleware/load');
const upload = require('../../Middleware/load');

// GET: View all user profiles
userprofileRoute.get('/viewuserprofile', getuserProfile);

/// get by user id
userprofileRoute.get('/viewbyuserid/:userid',getByuserid);

// POST: Add user profile with multiple file uploads
userprofileRoute.post(
    '/adduserprofile',
    uploadProfile.fields([
        { name: 'aadhar_profile_photo', maxCount: 1 },
        { name: 'profilephoto', maxCount: 1 },
        { name: 'qualification_photo', maxCount: 1 }
        
    ]),
    postuserProfile
);

// put: updated userprofile
userprofileRoute.put('/api/user-profile/:profileid', uploadProfile.fields([
    { name: 'aadhar_profile_photo', maxCount: 1 },
    { name: 'profilephoto', maxCount: 1 },
    { name: 'qualification_photo', maxCount: 1 }
]), putuserProfile);


// delete user_profile
userprofileRoute.delete('/delete/user-profile/:profileid', deleteuserProfile);


module.exports = userprofileRoute;
