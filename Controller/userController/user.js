const connection = require('../../Model/dbconnect');
const bcrypt = require('bcrypt');
const jwt = require("jsonwebtoken");
// const sendMail = require('../../config/mailer');  // ✅ Correct import


const getuser =(req,res) =>{
    const sql = 'select * from user';
    connection.query(sql,function(error,result){
        if(error){
            console.log('error', error.sqlMessage)
        }
        else{
            res.send(result)
        }
    })
}


//////get user status count /////
const getusercount =(req, res) =>{
    let sql ='SELECT status, count(*) total FROM USER GROUP BY status ORDER BY status ASC';
    
    connection.query(sql, function(error,result){
        if(error){
            console.log("error...", error.sqlMessage);
        }else{
            res.send(result);
        }
    })
}

// const postuser =(req,res) =>{
//     const data = req.body;
//     console.log(data);
//     const sql ='INSERT INTO user SET ?';
//     connection.query(sql,[data],function(error,result){
//         if(error){
//             console.log('error',error.sqlMessage)
//         }
//         else{
//             res.send(result)
//         }
//     })
// }

// const postuser =(req,res) =>{
//     const data = req.body;

//     // Remove the invalid key if it exists
//     if (data.hasOwnProperty('ddress')) {
//         delete data.ddress;
//     }

//     console.log(data);
//     const sql ='INSERT INTO user SET ?';
//     connection.query(sql,[data],function(error,result){
//         if(error){
//             console.log('error',error.sqlMessage)
//         }
//         else{
//             res.send(result)
//         }
//     })
// }



// const postuser = (req, res) => {
//   const data = { ...req.body }; // Copy to avoid mutating req.body

//   // Remove invalid key if exists
//   if (data.hasOwnProperty('ddress')) {
//     delete data.ddress;
//   }

//   const saltRounds = 10;

//   // Hash the password
//   bcrypt.hash(data.password, saltRounds, (err, hashedPassword) => {
//     if (err) {
//       console.log("Error hashing password:", err);
//       return res.status(500).send("Error hashing password");
//     }

//     // Replace plain password with hashed password
//     data.password = hashedPassword;

//     console.log("Final Data to insert:", data);

//     const sql = 'INSERT INTO user SET ?';
//     connection.query(sql, [data], function (error, result) {
//       if (error) {
//         console.log('Insert Error:', error.sqlMessage);
//         return res.status(500).send(error.sqlMessage);
//       } else {
//         res.send(result);
//       }
//     });
//   });
// };

   


const nodemailer = require('nodemailer');

// Configure NodeMailer transporter
// const transporter = nodemailer.createTransport({
//   service: 'gmail',  //  apni  email service ka use 
//   auth: {
//     user: 'goutamnirmala@gmail.com',        // email 
//     pass: 'flog yobe iyzb nszp'    // Gmail App Password use 
//   }
// });

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true, // true for 465
  auth: {
   user: 'goutamnirmala@gmail.com',        // email 
    pass: 'flog yobe iyzb nszp'
  }
});

const postuser = (req, res) => {
  const data = { ...req.body };

  // Remove invalid key if exists
  if (data.hasOwnProperty('ddress')) {
    delete data.ddress;
  }

  const saltRounds = 10;

  bcrypt.hash(data.password, saltRounds, (err, hashedPassword) => {
    if (err) {
      console.log("Error hashing password:", err);
      return res.status(500).send("Error hashing password");
    }

    data.password = hashedPassword;

    console.log("Final Data to insert:", data);

    const sql = 'INSERT INTO user SET ?';
    connection.query(sql, [data], function (error, result) {
      if (error) {
        console.log('Insert Error:', error.sqlMessage);
        return res.status(500).send(error.sqlMessage);
      } else {
        // Prepare email details
        const mailOptions = {
          from: 'goutamnirmala@gmail.com',
          to: data.email,  // User का email
          subject: 'Welcome to Our App',
          text: `Hi ${data.username || 'User'},\n\nThank you for registering at Our App.\n\nBest regards,\nTeam`
        };

        // Send Email
        transporter.sendMail(mailOptions, (error, info) => {
          if (error) {
            console.log('Email Error:', error);
            // We can still respond success even if email failed
            return res.status(200).send({ result, emailSent: false, emailError: error });
          } else {
            console.log('Email sent: ' + info.response);
            return res.status(200).send({ result, emailSent: true });
          }
        });
      }
    });
  });
};









const putuser =(req,res) =>{
    const data = [req.body.name,req.body.email,req.body.mobile,req.body.address,req.body.dob,req.body.status,req.params.userid];
    console.log(data);
    const sql = 'update user set name = ?, email = ? , mobile = ?, address = ?, dob=?, status =? where userid =? '
    connection.query(sql,data,function(error,result){
        if(error){
            console.log('error', error.sqlMessage)
        }
        else{
            res.send(result)
        }
    })
}

const patchuser =(req,res) =>{
    const data = [req.body.email,req.params.userid]
    const sql = 'update user set email = ? where userid =?';
    connection.query(sql,data,function(error,result){
        if(error){
            console.log('error', error.sqlMessage)
        }
        else{
            res.send(result)
        }
    })
}




const deleteuser =(req,res) =>{
    const data = req.params.userid
    const sql = 'delete from user where userid =? '
    connection.query(sql,data,function(error,result){
        if(error){
            console.log('error',error.sqlMessage)
        }
        else{
            res.send(result)
        }
    })

}


const updateStatus = (req,res) =>{
    const data = [req.body.status,req.params.userid];
    const sql = 'update user SET status =? where userid =?';
    connection.query(sql,data,(error,result)=>{
        if(error){
            console.log('error',error.sqlMessage);
        }else{
            res.send(result)
        }
    })
}



// // Change password API
// const changePassword = async (req, res) => {
//   try {
//     const { password } = req.body; // body se userid lo
//     const {userid} = req.params;
//     if (!userid || !oldPassword || !newPassword) {
//       return res.status(400).json({ message: "All fields are required" });
//     }

//     // Step 1: Userid ke basis par current password fetch karo
//     const sqlSelect = "SELECT password FROM user WHERE userid = ?";
//     connection.query(sqlSelect, [userid], async (err, result) => {
//       if (err) {
//         console.log("SQL Error:", err.sqlMessage);
//         return res.status(500).json({ message: "Database error" });
//       }

//       if (result.length === 0) {
//         return res.status(404).json({ message: "User not found" });
//       }

//       // Step 2: Old password compare karo
//       const isMatch = await bcrypt.compare(password, result[0].password);
//       if (!isMatch) {
//         return res.status(400).json({ message: "Old password incorrect" });
//       }

//       // Step 3: New password hash karo
//       const hashedPassword = await bcrypt.hash(newPassword, 10);

//       // Step 4: Database me update karo
//       const sqlUpdate = "UPDATE user SET password = ? WHERE userid = ?";
//       connection.query(sqlUpdate, [hashedPassword, userid], (err2) => {
//         if (err2) {
//           console.log("SQL Error:", err2.sqlMessage);
//           return res.status(500).json({ message: "Database error" });
//         }

//         res.json({ message: "Password changed successfully" });
//       });
//     });
//   } catch (error) {
//     console.error("Catch Error:", error);
//     res.status(500).json({ message: "Server error" });
//   }
// };


// const changePassword = async (req, res) => {
//   try {
//     const { userid, oldPassword, newPassword } = req.body;

//     if (!userid || !oldPassword || !newPassword) {
//       return res.status(400).json({ message: "All fields are required" });
//     }

//     // Step 1: Fetch current password from DB
//     const sqlSelect = "SELECT password FROM user WHERE userid = ?";
//     connection.query(sqlSelect, [userid], async (err, result) => {
//       if (err) {
//         console.error("SQL Error:", err.sqlMessage);
//         return res.status(500).json({ message: "Database error" });
//       }

//       if (result.length === 0) {
//         return res.status(404).json({ message: "User not found" });
//       }

//       const dbPassword = result[0].password;

//       // Step 2: Compare old password
//       const isMatch = await bcrypt.compare(oldPassword, dbPassword);
//       if (!isMatch) {
//         return res.status(400).json({ message: "Old password is incorrect" });
//       }

//       // Step 3: Hash new password
//       const hashedPassword = await bcrypt.hash(newPassword, 10);

//       // Step 4: Update password in DB
//       const sqlUpdate = "UPDATE user SET password = ? WHERE userid = ?";
//       connection.query(sqlUpdate, [hashedPassword, userid], (err2) => {
//         if (err2) {
//           console.error("SQL Error:", err2.sqlMessage);
//           return res.status(500).json({ message: "Database error" });
//         }

//         res.json({ message: "Password changed successfully" });
//       });
//     });
//   } catch (error) {
//     console.error("Catch Error:", error);
//     res.status(500).json({ message: "Server error" });
//   }
// };

const changePassword = async (req, res) => {
  // const { userid, oldPassword, newPassword, confirmPassword, email } = req.body;
  const { oldPassword, newPassword, confirmPassword, email } = req.body;
const userid = req.user.userid;  // 👈 get from token instead of body


  if (!userid || !oldPassword || !newPassword || !confirmPassword || !email) {
    return res.status(400).send({
      success: false,
      message: "All fields are required",
    });
  }

  if (newPassword !== confirmPassword) {
    return res.status(400).send({
      success: false,
      message: "New password and confirm password do not match",
    });
  }

  // Get user from DB
  const queryUser = "SELECT * FROM user WHERE userid = ?";
  connection.query(queryUser, [userid], async (err, results) => {
    if (err)
      return res.status(500).send({ success: false, message: err.sqlMessage });
    if (!results.length)
      return res
        .status(404)
        .send({ success: false, message: "User not found" });

    const user = results[0];

    // Verify old password
    const match = await bcrypt.compare(oldPassword, user.password);
    if (!match) {
      return res
        .status(400)
        .send({ success: false, message: "Old password is incorrect" });
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Update password
    const updateQuery = "UPDATE user SET password = ? WHERE userid = ?";
    connection.query(
      updateQuery,
      [hashedPassword, userid],
      async (err2, result) => {
        if (err2)
          return res
            .status(500)
            .send({ success: false, message: err2.sqlMessage });

        try {
          // Send email
          const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
              user: "goutamnirmala@gmail.com",
              pass: "flog yobe iyzb nszp", // App password
            },
          });

          await transporter.sendMail({
            from: "goutamnirmala@gmail.com",
            to: email,
            subject: "Password Changed",
            html: `<h2>Hello!</h2><p>Your password has been changed successfully.</p>`,
          });
          console.log("Password change email sent to:", req.body.email);

          res.send({
            success: true,
            message: "Password updated and email sent",
          });
        } catch (mailErr) {
          console.log("Error sending email:", mailErr);
          res.send({
            success: true,
            message: "Password updated but email not sent",
            error: mailErr.message,
          });
        }
      }
    );
  });
};

const Signup = (req, res) => {
  const { userid, name, email, mobile, address, dob, password } =
    req.body;

  if (!userid || !name || !email || !mobile || !address || !dob ||!password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const query =
    "INSERT INTO user (userid, name, email, mobile, address, dob ,password) VALUES (?, ?, ?, ?, ?, ?, ?)";
  connection.query(
    query,
    [userid, name, email, mobile, address, dob,password],
    (err, result) => {
      if (err) {
        console.log(err);
        return res.status(500).json({ message: "Database error" });
      }
      res.status(200).json({ message: "User registered successfully" });
    }
  );
};


const login = async (req, res) => {
    // console.log(req.body);
    const sql = `SELECT 
    u.userid, 
    u.name, 
    u.email, 
    u.password, 
    u.status, 
    GROUP_CONCAT(r.rolename) AS roles
    FROM user u
    LEFT JOIN role_assign ra ON u.userid = ra.userid
    LEFT JOIN role r ON ra.roleid = r.roleid
    WHERE u.email = ?
    GROUP BY u.userid`;

    connection.query(sql, [req.body.email], (err, data) => {
        if (err) return res.json({ Error: 'Login error in server' });

        if (data.length > 0) {
            const user = data[0];
            //// check krna ki user inactive hai
            // console.log('User Status:', user.status);
            // if(user.status !== 'Active'){
            //     return res.json({Error:'Your account is inactive. please contact support'});
            // }
            const inputPassword = req.body.password.toString();
            const storedPassword = user.password;

            // Try bcrypt compare
            bcrypt.compare(inputPassword, storedPassword, (err, isMatch) => {
                if (err) {
                    console.error("Bcrypt error:", err);
                    return res.json({ Error: "Password compare error" });
                }

                // If bcrypt matches or plain text matches
                if (isMatch || inputPassword === storedPassword) {
                    const userid = user.userid;
                    const name = user.name;
                    const role =  user.roles ? user.roles.split(',') : []; 
                    console.log(role)
                    const token = jwt.sign({ userid, name ,role}, "nirmala", { expiresIn: "1d" });
                    console.log(token)
                     return res.json({ 
                     Status: "Success", 
                     token, 
                     role
                     });
                    
                    // return res.json({ Status: "Success", token });
                } else {
                    return res.json({ Error: "Password not matched" });
                }
            });
        } else {
            return res.json({ Error: "No email existed" });
        }
    });
};





module.exports ={getuser,postuser,putuser,patchuser,deleteuser,updateStatus,getusercount,login,changePassword,Signup}