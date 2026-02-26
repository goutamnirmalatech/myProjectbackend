const connection = require('../../Model/dbconnect');
const bcrypt = require('bcrypt');

const jwt = require('jsonwebtoken');



//// register ke liye post api /////

// const postSeller = async (req, res) => {
//   try {
//     const data = req.body;

//     // Password hash
//     const saltRounds = 10;
//     const hashedPassword = await bcrypt.hash(data.password, saltRounds);
//     data.password = hashedPassword;

//     // Single photo upload (form me sirf ek file input)
//     if (req.file) {
//       data.photo = req.file.filename;
//     }

//     const sql = 'INSERT INTO sellers SET ?';
//     connection.query(sql, data, (error, result) => {
//       if (error) {
//         console.log('error', error.sqlMessage);
//         return res
//           .status(500)
//           .json({ success: false, message: error.sqlMessage });
//       }
//       res.json({ success: true, message: 'Seller added successfully', result });
//     });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

const postSeller = (req, res) => {
  const data = req.body;

  // Agar photo upload hua hai toh filename add kar do
  if (req.file) {
    data.photo = req.file.filename;
  }

  // Simple SQL query
  const sql = "INSERT INTO sellers SET ?";

  connection.query(sql, data, (error, result) => {
    if (error) {
      console.log("Database Error:", error.sqlMessage);
      return res
        .status(500)
        .json({ success: false, message: "Database Error" });
    }

    console.log("Data Inserted:", result);
    res.status(200).json({
      success: true,
      message: "Seller added successfully",
    });
  });
};


const getPropertiesBySeller = (req, res) => {
  const { sellerid } = req.query;
  if (!sellerid) return res.status(400).json({ message: "Seller ID is required" });

  const sql = "SELECT * FROM properties WHERE sellerid=?";
  connection.query(sql, [sellerid], (err, result) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json(result);
  });
};



//      Seller Login   ///

// const loginSeller = (req, res) => {
//   const { sellerid, password } = req.body;
//   const sql = 'SELECT * FROM sellers WHERE sellerid=? AND password=?';
//   connection.query(sql, [sellerid, password], (err, result) => {
//     if (err) return res.status(500).json({ success: false, message: err.message });
//     if (result.length > 0) {
//       res.json({ success: true, seller: result[0], message: 'Login successful' });
//     } else {
//       res.json({ success: false, message: 'Seller not found, please register' });
//     }
//   });
// };



const loginSeller = (req, res) => {
  const { sellerid, password } = req.body;
  const sql = 'SELECT * FROM sellers WHERE sellerid=? AND password=?';

  connection.query(sql, [sellerid, password], (err, result) => {
    if (err) return res.status(500).json({ success: false, message: err.message });

    if (result.length > 0) {
      const seller = result[0];

      // ✅ Token generate karna
      const token = jwt.sign(
        { sellerid: seller.sellerid, role: seller.role },  // payload
        "goutam",                                  // secret key
        { expiresIn: "1h" }                                 // expiration
      );

      res.json({
        success: true,
        seller: {
          sellerid: seller.sellerid,
          name: seller.name,
          role: seller.role,
          token: token   //  yaha token add
        },
        message: 'Login successful'
      });

    } else {
      res.json({ success: false, message: 'Seller not found, please register' });
    }
  });
};


// seller get ki api ////
// const getseller = (req, res) => {
//     const sql = 'SELECT * FROM sellers'; 
//     connection.query(sql, (error, result) => {
//         if(error){
//             console.log('DB Error:', error.sqlMessage);
//             return res.status(500).json({ success:false, message: error.sqlMessage });
//         }
//         res.json({ success:true, sellers: result });
//     });
// };


const getseller = (req, res) => {
    const sql = 'SELECT * FROM sellers'; 
    connection.query(sql, (error, result) => {
        if(error){
            console.log('DB Error:', error.sqlMessage);
            return res.status(500).json({ success:false, message: error.sqlMessage });
        }
        // ✅ Ye line backend se frontend ko data bhej rahi hai
        res.json({ success:true, sellers: result });
    });
};



const updateSellerStatus = (req, res) => {
  const { sellerid } = req.params;
  const { status } = req.body; // "Active" or "Inactive"

  const sql = "UPDATE sellers SET status = ? WHERE sellerid = ?";
  connection.query(sql, [status, sellerid], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ success: false, message: "Database error" });    
    }

    res.json({ success: true, message: "Status updated successfully" });
  });
};





module.exports = { postSeller ,loginSeller,getseller,updateSellerStatus,getPropertiesBySeller};

