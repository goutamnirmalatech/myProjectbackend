// const express=require("express");
// const roleassignRoute= express.Router();
// const{getroleassignByuser,assignRolesTouser, deleteroleassign} = require("../../Controller/roleassignController/roleassign")

// roleassignRoute.post('/addroleassign',getroleassignByuser);
// roleassignRoute.get('/viewroleassignbyuser',assignRolesTouser);
// roleassignRoute.delete('/deleteroleassign', deleteroleassign);


// module.exports=(roleassignRoute)

const express = require("express");
const roleassignRoute = express.Router();
const { getroleassignByuser, assignRolesTouser, deleteroleassign } = require("../../Controller/roleassignController/roleassign");

roleassignRoute.get('/viewroleassignbyuser/:userid', getroleassignByuser);
roleassignRoute.post('/addroleassign', assignRolesTouser);
roleassignRoute.delete('/deleteroleassign/:userid', deleteroleassign);

module.exports = roleassignRoute;
