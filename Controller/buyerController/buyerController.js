const bcrypt = require('bcrypt');
const connection = require('../../Model/dbconnect');
const getbuyer =(req,res) =>{
    let sql = 'select * from buyers';
    connection.query(sql,function(error,result){

        if(error){
            console.log('error',error.sqlMessage)
        }
        else{
            res.send(result);
        }
    })
}


// const postbuyer = async (req, res) => {
//     try {
//         const data = req.body;

//         // Password hash
//         const salt = await bcrypt.genSalt(10);
//         const hashedPassword = await bcrypt.hash(data.password, salt);

//         // Explicit insert
//         const sql = `INSERT INTO buyers 
//         (buyerid, name, address, city, mobile, email, aadhar, password) 
//         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;

//         const values = [
//             data.buyerid,
//             data.name,
//             data.address,
//             data.city,
//             data.mobile,
//             data.email,
//             data.aadhar,
//             hashedPassword
//         ];

//         connection.query(sql, values, (error, result) => {
//             if (error) {
//                 console.log('DB Error:', error.sqlMessage);
//                 return res.status(500).json({ success: false, message: error.sqlMessage });
//             }
//             res.json({ success: true, message: 'Buyer registered successfully', result });
//         });

//     } catch(err) {
//         console.log(err);
//         res.status(500).json({ success: false, message: err.message });
//     }
// };


// const bcrypt = require("bcrypt");
// const connection = require("../../Model/dbconnect");

// const postbuyer = async (req, res) => {
//   try {
//     const data = req.body;

//     // ✅ Required fields check
//     if (!data.buyerid || !data.name || !data.email || !data.password || !data.sellerid || !data.propertyid) {
//       return res.status(400).json({
//         success: false,
//         message: "buyerid, name, email, password, sellerid, propertyid are required",
//       });
//     }

//     // ✅ Hash Password
//     const salt = await bcrypt.genSalt(10);
//     const hashedPassword = await bcrypt.hash(data.password, salt);

//     // ✅ Step 1: Insert Buyer
//     const sqlBuyer = `
//       INSERT INTO buyers (buyerid, name, address, city, mobile, email, aadhar, password)
//       VALUES (?, ?, ?, ?, ?, ?, ?, ?)
//     `;
//     const buyerValues = [
//       data.buyerid,
//       data.name,
//       data.address,
//       data.city,
//       data.mobile,
//       data.email,
//       data.aadhar,
//       hashedPassword,
//     ];

//     connection.query(sqlBuyer, buyerValues, (err, result) => {
//       if (err) {
//         console.log("DB Error:", err.sqlMessage);
//         return res.status(500).json({ success: false, message: err.sqlMessage });
//       }

//       // ✅ Step 2: Create inquiry for that buyer-seller-property
//       const sqlInquiry = `
//         INSERT INTO inquiries (buyerid, sellerid, propertyid, inquiry_date, status, message)
//         VALUES (?, ?, ?, NOW(), 'pending', ?)
//       `;
//       const inquiryValues = [
//         data.buyerid,
//         data.sellerid,
//         data.propertyid,
//         "Buyer is interested in your property.",
//       ];

//       connection.query(sqlInquiry, inquiryValues, (inqErr) => {
//         if (inqErr) {
//           console.log("Inquiry Error:", inqErr.sqlMessage);
//           return res.status(500).json({ success: false, message: inqErr.sqlMessage });
//         }

//         // ✅ Step 3: Create notifications (1 for seller, 1 for buyer)
//         const sqlNotif = `
//           INSERT INTO notifications (user_type, userid, message, created_at, is_read)
//           VALUES 
//           ('seller', ?, 'New inquiry received for your property', NOW(), 0),
//           ('buyer', ?, 'Your inquiry was sent successfully', NOW(), 0)
//         `;

//         const notifValues = [data.sellerid, data.buyerid];

//         connection.query(sqlNotif, notifValues, (notifErr) => {
//           if (notifErr) {
//             console.log("Notification Error:", notifErr.sqlMessage);
//             return res.status(500).json({ success: false, message: notifErr.sqlMessage });
//           }

//           // ✅ Final Success Response
//           res.status(201).json({
//             success: true,
//             message: "Buyer registered, inquiry created, and notifications sent successfully",
//           });
//         });
//       });
//     });
//   } catch (err) {
//     console.log("Server Error:", err);
//     res.status(500).json({ success: false, message: err.message });
//   }
// };




const postbuyer = async (req, res) => {
  try {
    const data = req.body;

    console.log(" Received Buyer Registration Request:", data);

    //  Required fields check
    if (
      !data.buyerid ||
      !data.name ||
      !data.email ||
      !data.password ||
      !data.sellerid ||
      !data.propertyid
    ) {
      console.warn("Missing required fields in buyer registration");
      return res.status(400).json({
        success: false,
        message:
          "buyerid, name, email, password, sellerid, propertyid are required",
      });
    }

    // Step 1: Hash Password
    console.log("Hashing buyer password...");
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(data.password, salt);

    // Step 2: Insert Buyer
    console.log("Inserting new buyer into database...");
    const sqlBuyer = `
      INSERT INTO buyers (buyerid, name, address, city, mobile, email, aadhar, password)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;
    const buyerValues = [
      data.buyerid,
      data.name,
      data.address,
      data.city,
      data.mobile,
      data.email,
      data.aadhar,
      hashedPassword,
    ];

    connection.query(sqlBuyer, buyerValues, (err, result) => {
      if (err) {
        console.error("Buyer Insert Error:", err.sqlMessage);
        return res
          .status(500)
          .json({ success: false, message: err.sqlMessage });
      }

      console.log(" Buyer inserted successfully:", data.buyerid);

      //  Step 3: Create Inquiry
      console.log(
        ` Creating inquiry for seller: ${data.sellerid}, property: ${data.propertyid}`
      );
      const sqlInquiry = `
        INSERT INTO inquiries (buyerid, sellerid, propertyid, inquiry_date, status, message)
        VALUES (?, ?, ?, NOW(), 'pending', ?)
      `;
      const inquiryValues = [
        data.buyerid,
        data.sellerid,
        data.propertyid,
        "Buyer is interested in your property.",
      ];

      connection.query(sqlInquiry, inquiryValues, (inqErr, inqResult) => {
        if (inqErr) {
          console.error(" Inquiry Insert Error:", inqErr.sqlMessage);
          return res
            .status(500)
            .json({ success: false, message: inqErr.sqlMessage });
        }

        console.log("Inquiry created successfully for property:", data.propertyid);

        // ✅ Step 4: Create Notifications (Seller + Buyer)
        console.log("Creating notifications for seller and buyer...");
        const sqlNotif = `
          INSERT INTO notifications (user_type, userid, message, created_at, is_read)
          VALUES 
          ('seller', ?, ' New inquiry received for your property', NOW(), 0),
          ('buyer', ?, ' Your inquiry was sent successfully', NOW(), 0)
        `;

        const notifValues = [data.sellerid, data.buyerid];

        connection.query(sqlNotif, notifValues, (notifErr, notifResult) => {
          if (notifErr) {
            console.error(" Notification Insert Error:", notifErr.sqlMessage);
            return res
              .status(500)
              .json({ success: false, message: notifErr.sqlMessage });
          }

          console.log(" Notifications sent successfully to seller and buyer");

          //  Step 5: Final Success Response
          res.status(201).json({
            success: true,
            message:
              " Buyer registered, inquiry created, and notifications sent successfully",
            buyerid: data.buyerid,
            sellerid: data.sellerid,
            propertyid: data.propertyid,
          });
        });
      });
    });
  } catch (err) {
    console.error(" Server Error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};




const updateBuyerStatus = (req, res) => {
  const { buyerid } = req.params;
  const { status } = req.body; // "Active" or "Inactive"

  const sql = "UPDATE buyers SET status = ? WHERE buyerid = ?";
  connection.query(sql, [status, buyerid], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ success: false, message: "Database error" });
    }

    res.json({ success: true, message: "Status updated successfully" });
  });
};


//  const registerBuyer = (req, res) => {
//     console.log(data)
//   const { name, email, password, mobile } = req.body;
//   if (!name || !email || !password)
//     return res.status(400).json({ message: "All fields are required" });

//   const hashed = bcrypt.hashSync(password, 10);
//   const query = "INSERT INTO buyers (name, email, password, mobile) VALUES (?, ?, ?, ?)";

//   connection.query(query, [name, email, hashed, mobile], (err) => {
//     if (err) return res.status(500).json({ message: "Email already exists or DB error" });
//     res.status(201).json({ message: "Buyer registered successfully" });
//   });
// };

// ✅ LOGIN
//  const loginBuyer = (req, res) => {
//   const { email, password } = req.body;
//   connection.query("SELECT * FROM buyers WHERE email = ?", [email], (err, rows) => {
//     if (err || rows.length === 0)
//       return res.status(400).json({ message: "Invalid email or password" });

//     const buyer = rows[0];
//     const validPass = bcrypt.compareSync(password, buyer.password);
//     if (!validPass) return res.status(400).json({ message: "Invalid password" });

//     const token = jwt.sign({buyerid: buyer.buyerid }, "goutam", { expiresIn: "2h" });
//     res.json({ token, buyer });
//   });
// };
const jwt = require("jsonwebtoken");

const loginBuyer = (req, res) => {
  const { email, password } = req.body;

  connection.query("SELECT * FROM buyers WHERE email = ?", [email], (err, rows) => {
    if (err || rows.length === 0)
      return res.status(400).json({ message: "Invalid email or password" });

    const buyer = rows[0];
    const validPass = bcrypt.compareSync(password, buyer.password);
    if (!validPass)
      return res.status(400).json({ message: "Invalid password" });

    // ✅ Fix: jwt defined here
    const token = jwt.sign({ buyerid: buyer.buyerid }, "goutam", { expiresIn: "2h" });

    res.json({
      success: true,
      token,
      buyer,
      message: "Login successful "
    });
  });
};

// ✅ PROFILE
 const getBuyerProfile = (req, res) => {
  const { buyerid } = req.params;
  connection.query("SELECT id, name, email, mobile, address FROM buyers WHERE id = ?", [buyerid], (err, rows) => {
    if (err) return res.status(500).json({ message: "Database error" });
    if (rows.length === 0) return res.status(404).json({ message: "Buyer not found" });
    res.json(rows[0]);
  });
};



const signup = async (req, res) => {
    const { name, address, city, mobile, email, aadhar, password } = req.body;

    try {
        // Password Hash
        const bcrypt = require("bcrypt");
        const hashedPassword = await bcrypt.hash(password, 10);

        // Auto-generate buyerid (b1, b2...)
        const [rows] = await connection.query("SELECT COUNT(*) AS total FROM buyers");
        const buyerNumber = rows[0].total + 1;
        const buyerid = "b" + buyerNumber;

        // Insert query
        const sql = `
            INSERT INTO buyers (buyerid, name, address, city, mobile, email, reg_date, status, aadhar, password) 
            VALUES (?, ?, ?, ?, ?, ?, NOW(), 'Inactive', ?, ?)
        `;

        await connection.query(sql, [
            buyerid,
            name,
            address,
            city,
            mobile,
            email,
            aadhar,
            hashedPassword
        ]);

        res.json({ status: "ok", buyerid });

    } catch (err) {
        console.log(err);
        res.json({ status: "error", error: err });
    }
};




module.exports={getbuyer,postbuyer,updateBuyerStatus,loginBuyer,getBuyerProfile,signup}