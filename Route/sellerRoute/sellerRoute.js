// const express = require('express');
// const sellerRoute = express.Router();
// const  {postSeller}=require('../../Controller/SellerController/sellerController')

// sellerRoute.post('/postseller',postSeller);


// module.exports=sellerRoute;
// const upload = require('../../Middleware/sellermulter');
const express = require('express');
const sellerRoute = express.Router();
const upload= require('../../Middleware/sellermulter');
const { postSeller,loginSeller,getseller,updateSellerStatus,getPropertiesBySeller } = require('../../Controller/SellerController/sellerController');


// sellerRoute.post('/postseller', upload.single('photo'), postSeller);
// sellerRoute.post('/postseller', upload.single.array('photos'), postSeller);

sellerRoute.post('/signup', upload.single('photo'), postSeller);
sellerRoute.post('/login', loginSeller); 
sellerRoute.get('/viewseller',getseller); 
sellerRoute.patch("/updatesellerstatus/:sellerid", updateSellerStatus);
sellerRoute.get("/getbysellers/:sellerid", getPropertiesBySeller);


module.exports = sellerRoute;
