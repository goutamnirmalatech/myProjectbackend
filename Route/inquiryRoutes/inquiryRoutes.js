const express =require('express');
const inquiryRoute = express.Router();
const{addInquiry,viewInquiry,updateinquire}= require('../../Controller/inquiryController/inquiryController');


inquiryRoute.post('/addedinquiry',addInquiry);
inquiryRoute.get('/viewinquiry/:sellerid',viewInquiry);
inquiryRoute.patch('/updateinquiry/:inquiryid',updateinquire);


module.exports=inquiryRoute;