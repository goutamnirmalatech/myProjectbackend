// // const connection = require("../../Model/dbconnect");

// // const addInquiry = (req, res) => {
// //   console.log(req.body)
// //   const { buyerid, sellerid, propertyid, message } = req.body;

// //   if (!buyerid || !sellerid || !propertyid) {
// //     return res.status(400).json({ message: "Missing required fields" });
// //   }

// //   const sql = "INSERT INTO inquiries (buyerid, sellerid, propertyid, message) VALUES (?, ?, ?, ?)";
// //   connection.query(sql, [buyerid, sellerid, propertyid, message], (err) => {
// //     console.log("DB Error:", err);
// //     if (err) return res.status(500).json({ message: "Database error" });

// //     const notifMessage = `New inquiry received for your property from buyer ${buyerid}`;
// //     addNotification("seller", sellerid, notifMessage);
// //     res.json({ message: "Inquiry sent successfully ✅" });
// //   });
// // };

// const connection = require("../../Model/dbconnect");
// const { addNotification } = require("../notificationController/notificationController");

// const addInquiry = (req, res) => {
//   console.log(req.body);
//   const { buyerid, sellerid, propertyid, message } = req.body;

//   if (!buyerid || !sellerid || !propertyid) {
//     return res.status(400).json({ message: "Missing required fields" });
//   }

//   const sql =
//     "INSERT INTO inquiries (buyerid, sellerid, propertyid, message) VALUES (?, ?, ?, ?)";

//   connection.query(sql, [buyerid, sellerid, propertyid, message], (err) => {
//     if (err) {
//       console.log("DB Error:", err);
//       return res.status(500).json({ message: "Database error" });
//     }

//     // 🔔 Add Notification for Seller
//     const notifMessage = `You have a new inquiry for your property (Property ID: ${propertyid}) from Buyer ${buyerid}.`;

//     addNotification("seller", sellerid, notifMessage);

//     res.json({ message: "Inquiry sent successfully ✅" });
//   });
// };

// module.exports = { addInquiry };



// const viewInquiry = (req, res) => {
//   const { sellerid } = req.params;
//   console.log("SellerID:", sellerid);

//   const sql = `
//     SELECT 
//       i.inquiryid,
//       i.inquiry_date,
//       i.status,
//       i.message,
//       b.name AS buyer_name,
//       p.type AS property_type,
//       p.photo AS property_photo
//     FROM inquiries i
//     JOIN buyers b USING (buyerid)
//     JOIN properties p USING (propertyid)
//     WHERE i.sellerid = ?
//     ORDER BY i.inquiry_date DESC;
//   `;

//   connection.query(sql, [sellerid], (err, result) => {
//     if (err) {
//       console.error("Error fetching seller inquiries:", err);
//       return res.status(500).json({ message: "Database error" });
//     }
//     res.json(result);
//   });
// };


// const updateinquire = (req, res) => {
//   const { inquiryid } = req.params;
//   const { status } = req.body;

//   const sql = "UPDATE inquiries SET status = ? WHERE inquiryid = ?";
//   connection.query(sql, [status, inquiryid], (err, result) => {
//     if (err) {
//       console.error("Error updating status:", err);
//       return res.status(500).json({ message: "Database error" });
//     }
//     res.json({ message: "Inquiry status updated ✅" });
//   });
// };


// module.exports= { addInquiry,viewInquiry ,updateinquire}


const connection = require("../../Model/dbconnect");
const { addNotification } = require("../notificationController/notificationController");

// ✅ 1️⃣ Add Inquiry (Buyer → Seller)
const addInquiry = (req, res) => {
  console.log("📩 Inquiry Request Received:", req.body);

  const { buyerid, sellerid, propertyid, message } = req.body;

  if (!buyerid || !sellerid || !propertyid) {
    console.warn("⚠️ Missing required fields in inquiry request");
    return res.status(400).json({ message: "buyerid, sellerid, propertyid are required" });
  }

  const sql = `
    INSERT INTO inquiries (buyerid, sellerid, propertyid, inquiry_date, status, message)
    VALUES (?, ?, ?, NOW(), 'pending', ?)
  `;

  connection.query(sql, [buyerid, sellerid, propertyid, message || "Interested in your property"], (err, result) => {
    if (err) {
      console.error("❌ Inquiry Insert Error:", err.sqlMessage);
      return res.status(500).json({ message: "Database error while creating inquiry" });
    }

    console.log(`✅ Inquiry added successfully for Property ${propertyid} by Buyer ${buyerid}`);

    // 🔔 Send Notifications to both Seller & Buyer
    const notifSeller = `📩 New inquiry for your property (ID: ${propertyid}) from Buyer ${buyerid}`;
    const notifBuyer = `✅ Your inquiry for property (ID: ${propertyid}) has been sent to Seller ${sellerid}`;

    // Send to Seller
    addNotification("seller", sellerid, notifSeller);

    // Send to Buyer
    addNotification("buyer", buyerid, notifBuyer);

    res.json({ success: true, message: "Inquiry created & notifications sent ✅" });
  });
};

// ✅ 2️⃣ View Inquiries (Seller Dashboard)
const viewInquiry = (req, res) => {
  const { sellerid } = req.params;
  console.log("👀 Fetching inquiries for seller:", sellerid);

  const sql = `
    SELECT 
      i.inquiryid,
      i.buyerid,
      i.propertyid,
      i.inquiry_date,
      i.status,
      i.message,
      b.name AS buyer_name,
      b.email AS buyer_email,
      p.type AS property_type,
      p.photo AS property_photo,
      p.price AS property_price
    FROM inquiries i
    JOIN buyers b ON i.buyerid = b.buyerid
    JOIN properties p ON i.propertyid = p.propertyid
    WHERE i.sellerid = ?
    ORDER BY i.inquiry_date DESC;
  `;

  connection.query(sql, [sellerid], (err, result) => {
    if (err) {
      console.error("❌ Error fetching seller inquiries:", err);
      return res.status(500).json({ message: "Database error" });
    }

    console.log(`✅ Found ${result.length} inquiries for seller ${sellerid}`);
    res.json(result);
  });
};

// ✅ 3️⃣ Update Inquiry Status
// const updateinquire = (req, res) => {
//   const { inquiryid } = req.params;
//   const { status } = req.body;

//   if (!inquiryid || !status)
//     return res.status(400).json({ message: "inquiryid and status required" });

//   const sql = "UPDATE inquiries SET status = ? WHERE inquiryid = ?";
//   connection.query(sql, [status, inquiryid], (err, result) => {
//     if (err) {
//       console.error("❌ Error updating inquiry status:", err);
//       return res.status(500).json({ message: "Database error" });
//     }

//     console.log(`✅ Inquiry ${inquiryid} status updated to ${status}`);
//     res.json({ success: true, message: "Inquiry status updated ✅" });
//   });
// };
const updateinquire = (req, res) => {
  const { inquiryid } = req.params;
  const { status } = req.body;

  console.log("🔹 Incoming Inquiry Update Request");
  console.log("📦 Params:", req.params);
  console.log("📦 Body:", req.body);

  if (!inquiryid || !status) {
    console.log("⚠️ Missing inquiryid or status!");
    return res.status(400).json({ message: "inquiryid and status required" });
  }

  const sql = "UPDATE inquiries SET status = ? WHERE inquiryid = ?";
  connection.query(sql, [status, inquiryid], (err, result) => {
    if (err) {
      console.error("❌ Error updating inquiry status:", err);
      return res.status(500).json({ message: "Database error" });
    }

    console.log(`✅ Inquiry ${inquiryid} status updated to ${status}`);
    res.json({ success: true, message: "Inquiry status updated ✅" });
  });
};




module.exports = { addInquiry, viewInquiry, updateinquire };
