const express = require('express');
const buyerRoute = express.Router();
const  {getbuyer,postbuyer,updateBuyerStatus,loginBuyer,getBuyerProfile,signup}=require('../../Controller/buyerController/buyerController')

buyerRoute.get('/viewbuyer',getbuyer);
buyerRoute.post('/addbuyer',postbuyer);
buyerRoute.patch("/updatebuyerstatus/:buyerid", updateBuyerStatus);
// buyerRoute.post('/registerbuyer',registerBuyer);
buyerRoute.post('/loginbuyer',loginBuyer);
// buyerRoute.get('/getbuyerprofile',getBuyerProfile);
buyerRoute.post('/signuppp',signup);


module.exports=buyerRoute;  

