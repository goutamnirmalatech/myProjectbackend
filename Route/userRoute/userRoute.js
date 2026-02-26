const express = require('express');
const userRoute = express.Router();
const authenticateToken = require("../../Middleware/auth");
const verifyAdmin = require('../../Middleware/athorize');
const {
    getuser, postuser, putuser, patchuser, deleteuser,
    updateStatus, getusercount, login,changePassword,Signup
} = require('../../Controller/userController/user');

// Admin APIs
userRoute.get('/viewuser', authenticateToken, verifyAdmin, getuser);
userRoute.get('/viewgetuserCount', authenticateToken, verifyAdmin, getusercount);
userRoute.post('/postuser', authenticateToken, verifyAdmin, postuser);
userRoute.put('/putuser/:userid', authenticateToken, verifyAdmin, putuser);
userRoute.patch('/patchuser/:userid', patchuser);
userRoute.delete('/deleteuser/:userid', deleteuser);
userRoute.put('/updateStatus/:userid', updateStatus);
  //// login route ///
userRoute.post('/addlogin', login);
userRoute.post('/addpasswordchange',authenticateToken,changePassword);
userRoute.post('/addsignup', Signup);


module.exports = userRoute;


// module.exports = userRoute;