const mysql = require('mysql2');
const connection = mysql.createConnection({
    host:"localhost",
    user:"root",
    port:"3306",
    password:"12345",
    database:"dash"

})
connection.connect(function(error){
    if(error){
        console.log('error', error.sqlMessage)
    }else{
        console.log('connected....')
    }
})
module.exports = connection