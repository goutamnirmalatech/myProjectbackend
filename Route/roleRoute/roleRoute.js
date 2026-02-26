const express = require('express');
const roleRoute = express.Router();
const  {getrole,postrole,putrole,deleterole}=require('../../Controller/roleController/role')

roleRoute.get('/viewrole',getrole);
roleRoute.post('/addrole',postrole);
roleRoute.put('/update/:roleid',putrole);
roleRoute.delete('/delete/:roleid',deleterole);

module.exports=roleRoute;