const express = require('express');
const propertyRoute = express.Router();
const {getProperty, addProperty ,getPropertyPhotos,deleteProperty,getPropertiesBySeller,updateproperty,getbyCity,getPropertiesByCategory,getRecentProperties} = require('../../Controller/propertiesController/propertiesController');
const upload = require('../../Middleware/propertymulter');
const uploadUpdate =require('../../Middleware/propertyUpdatemulter');

// POST route with multiple photo upload
propertyRoute.get('/viewsellerproperties', getProperty);
propertyRoute.post('/addnewproperty', upload.array('photo', 5), addProperty);
propertyRoute.get('/views-property/:propertyid', getPropertyPhotos);
propertyRoute.delete('/deleteproperty/:propertyid', deleteProperty);
// propertyRoute.get('/showSellerProperties/:sellerid', getPropertiesBySeller);
propertyRoute.get("/getpropertiesbyseller/:sellerid", getPropertiesBySeller);
// propertyRoute.put("/update-property/:propertyid", upload.array("photos"), updateproperty);
propertyRoute.put("/updatedofproperty/:propertyid", uploadUpdate.array("photos", 5), updateproperty);
propertyRoute.get('/viewcity/:city',getbyCity);
propertyRoute.get("/properties/category/:category", getPropertiesByCategory);
propertyRoute.get("/recentproperties", getRecentProperties);
// propertyRoute.get("/selecttype",getbyType)
module.exports = propertyRoute;
