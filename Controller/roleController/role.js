const connection = require('../../Model/dbconnect');

const getrole =(req,res) =>{
    let sql = 'select * from role';
    connection.query(sql,function(error,result){

        if(error){
            console.log('error',error.sqlMessage)
        }
        else{
            res.send(result);
        }
    })
}


const postrole=(req,res) =>{
    const data=req.body;
    let sql = 'insert into role set ?'
    connection.query(sql,data,function(error,result){
        if(error){
            console.log('error', error.sqlMessage)
        }
        else{
            res.send(result);
        }
    })
}


const putrole =(req,res)=>{
    const data = [req.body.rolename,req.params.roleid]
    let sql ='update role set rolename =? where roleid = ?';
    connection.query(sql,data,function(error,result){
        if(error){
            console.log('error', error.sqlMessage)
        }
        else{
            res.send(result);
        }
    })
}


const deleterole =(req,res) =>{
    const data =[req.params.roleid]
    let sql = 'delete from role where roleid =?';
    connection.query(sql,data,function(error,result){
        if(error){
            console.log('error',error.sqlMessage)
        }
        else{
            res.send(result)
        }
    })

}


module.exports={getrole,postrole,putrole,deleterole}