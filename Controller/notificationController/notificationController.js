// const connection = require('../../Model/dbconnect')

// // const postnotification = (req, res) => {
// //   const { user_type, userid, message } = req.body;
// //   const sql = "INSERT INTO notifications (user_type, userid, message) VALUES (?, ?, ?)";
// //   connection.query(sql, [user_type, userid, message], (err, result) => {
// //     if (err) return res.status(500).json({ message: "DB error", err });
// //     res.json({ message: "Notification added ✅" });
// //   });
// // };

// const postnotification = (user_type, userid, message) => {
//   const sql = "INSERT INTO notifications (user_type, userid, message) VALUES (?, ?, ?)";
//   connection.query(sql, [user_type, userid, message], (err) => {
//     if (err) console.log("Notification Error:", err);
//     else console.log("Notification added ✅");
//   });
// };


// // 🔹 Get notifications for specific user
// const getnotification = (req, res) => {
//   const { user_type, userid } = req.params;
//   const sql = `
//     SELECT * FROM notifications 
//     WHERE user_type = ? AND userid = ? 
//     ORDER BY created_at DESC
//   `;
//   connection.query(sql, [user_type, userid], (err, result) => {
//     if (err) return res.status(500).json({ message: "DB error", err });
//     res.json(result);
//   });
// };

// // 🔹 Mark notification as read
// const patchnotfication = (req, res) => {
//   const { id } = req.params;
//   connection.query("UPDATE notifications SET is_read = 1 WHERE id = ?", [id], (err, result) => {
//     if (err) return res.status(500).json({ message: "DB error", err });
//     res.json({ message: "Notification marked as read ✅" });
//   });
// };

// module.exports ={postnotification,getnotification,patchnotfication}

const connection = require("../../Model/dbconnect");

/**
 * 🟢 Helper (used by inquiry or buyer)
 */
// const addNotification = (user_type, userid, message) => {
//   const sql = `
//     INSERT INTO notifications (user_type, userid, message, created_at, is_read)
//     VALUES (?, ?, ?, NOW(), 0)
//   `;
//   connection.query(sql, [user_type, userid, message], (err) => {
//     if (err) {
//       console.error("❌ Notification Error:", err.sqlMessage);
//     } else {
//       console.log(`✅ Notification added for ${user_type} (${userid})`);
//     }
//   });
// };
const addNotification = (user_type, userid, message) => {
  return new Promise((resolve, reject) => {
    const sql = `
      INSERT INTO notifications (user_type, userid, message, created_at, is_read)
      VALUES (?, ?, ?, NOW(), 0)
    `;
    connection.query(sql, [user_type, userid, message], (err, result) => {
      if (err) {
        console.error("❌ Notification Error:", err.sqlMessage);
        reject(err);
      } else {
        console.log(`✅ Notification added for ${user_type} (${userid})`);
        resolve(result);
      }
    });
  });
};

const getUnreadCount = (req, res) => {
  const { user_type, userid } = req.params;

  const sql = `
    SELECT COUNT(*) AS unreadCount
    FROM notifications
    WHERE user_type = ? AND userid = ? AND is_read = 0
  `;

  connection.query(sql, [user_type, userid], (err, result) => {
    if (err) return res.status(500).json({ message: "Database error" });
    res.json(result[0]);
  });
};



/**
 * 🟢 POST → /notifications
 * Add a notification manually
 */
const postNotification = (req, res) => {
  const { user_type, userid, message } = req.body;

  if (!user_type || !userid || !message) {
    return res
      .status(400)
      .json({ message: "user_type, userid, and message are required" });
  }

  const sql = `
    INSERT INTO notifications (user_type, userid, message, created_at, is_read)
    VALUES (?, ?, ?, NOW(), 0)
  `;
  connection.query(sql, [user_type, userid, message], (err) => {
    if (err) {
      console.error("❌ DB Error:", err.sqlMessage);
      return res.status(500).json({ message: "Database error" });
    }
    console.log("✅ Notification added manually");
    res.status(201).json({ success: true, message: "Notification added ✅" });
  });
};

/**
 * 🟢 GET → /notifications?user_type=seller&userid=s1
 * Fetch notifications for a user
 */
const getNotifications = (req, res) => {
  const { user_type, userid } = req.query;

  if (!user_type || !userid)
    return res.status(400).json({ message: "user_type and userid required" });

  const sql = `
    SELECT * FROM notifications 
    WHERE user_type = ? AND userid = ?
    ORDER BY created_at DESC
  `;
  connection.query(sql, [user_type, userid], (err, result) => {
    if (err) {
      console.error("❌ Fetch Error:", err.sqlMessage);
      return res.status(500).json({ message: "Database error" });
    }
    res.json(result);
  });
};

/**
 * 🟢 PATCH → /notifications/:id
 * Mark notification as read
 */
const markNotificationRead = (req, res) => {
  const { id } = req.params;

  if (!id) return res.status(400).json({ message: "Notification ID required" });

  connection.query(
    "UPDATE notifications SET is_read = 1 WHERE id = ?",
    [id],
    (err) => {
      if (err) {
        console.error("❌ Update Error:", err.sqlMessage);
        return res.status(500).json({ message: "Database error" });
      }
      res.json({ success: true, message: "Notification marked as read ✅" });
    }
  );
};

// ✅ Export sab sahi case me
module.exports = {
  addNotification,
  postNotification,
  getNotifications,
  markNotificationRead,
  getUnreadCount,
};
