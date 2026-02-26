
 
// =========================================================================  //

const connection = require('../../Model/dbconnect');

const postuserProfile = (req, res) => {
    const {
        profileid, userid, qualification, aadhar,
        pan_no, mobile_no, address, state, city, pincode
    } = req.body;
    //  console.log(req.body)
    console.log(req.body)
    // Validate required text fields
    if (!profileid || !userid || !qualification || !aadhar ||
        !pan_no || !mobile_no || !address || !state || !city || !pincode) {
        return res.status(400).json({ error: "Required text fields are missing." });
    }

    // Extract file names from uploaded files
    const aadhar_profile_photo = req.files?.aadhar_profile_photo?.[0]?.filename || null;
    const profilephoto = req.files?.profilephoto?.[0]?.filename || null;
    const qualification_photo = req.files?.qualification_photo?.[0]?.filename || null;
    const photo = req.files?.photo?.[0]?.filename || null;

    // Validate required file fields
    if (!aadhar_profile_photo || !profilephoto || !qualification_photo) {
        return res.status(400).json({ error: "Required file uploads are missing." });
    }  

    const sql = `
        INSERT INTO user_profile (
            profileid, userid, qualification, aadhar,
            aadhar_profile_photo, profilephoto, qualification_photo,
            pan_no, mobile_no, address, state, city, pincode
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
        profileid, userid, qualification, aadhar,
        aadhar_profile_photo, profilephoto, qualification_photo,
        pan_no, mobile_no, address, state, city, pincode
    ];

    connection.query(sql, values, (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.sqlMessage });
        }
        return res.status(200).json({ message: "User profile saved successfully." });
    });
};

//  Get all user profiles  //
const getuserProfile = (req, res) => {
    const sql = 'SELECT * FROM user_profile';
    connection.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.sqlMessage });
        }
        res.status(200).json(results);
    });
};



const getByuserid = (req, res) => {
    const data= req.params.userid
    const sql = 'SELECT * FROM user_profile where userid =?';
    connection.query(sql, [data],(err, results) => {
        if (err) {
            return res.status(500).json({ error: err.sqlMessage });
        }
        res.status(200).json(results);
    });
};

// Get all user profiles  ///

const putuserProfile =(req,res) =>{
    const data = [req.body.userid,req.body.qualification,req.body.aadhar,req.body.aadhar_profile_photo,req.body.profilephoto,req.body.qualification_photo,req.body.pan_no,req.body.mobile_no,req.body.address,req.body.state,req.body.city,req.body.pincode,req.params.profileid];
    console.log(data);
    const sql = 'update user_profile set userid = ?, qualification = ? ,aadhar = ?,aadhar_profile_photo = ?,profilephoto = ?,qualification_photo =?,pan_no =?, mobile_no = ?, address = ?, state=?, city =?,pincode =? where profileid =? '
    connection.query(sql,data,function(error,result){
        if(error){
            console.log('error', error.sqlMessage)
        }
        else{
            res.send(result)
        }
    })
}

// delete  user_userprofile
const deleteuserProfile =(req,res) =>{
    const data = req.params.profileid
    const sql = 'delete from user_profile where profileid =? '
    connection.query(sql,data,function(error,result){
        if(error){
            console.log('error',error.sqlMessage)
        }
        else{
            res.send(result)
        }
    })

}

module.exports = { postuserProfile, getuserProfile,putuserProfile,deleteuserProfile,getByuserid};


