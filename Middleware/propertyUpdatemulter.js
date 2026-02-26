// middleware/updateMulter.js
// const multer = require("multer");
// const path = require("path");

// // Storage setup
// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, "uploads/"); // upload folder (folder already exist होना चाहिए)
//   },
//   filename: function (req, file, cb) {
   
//       const sellerid = req.body.sellerid
//       Math.round(Math.random() * 1e9) +
//       path.extname(file.originalname);
//     cb(null, uniqueName);
//   },
// });

// // File type filter
// const fileFilter = (req, file, cb) => {
//   const allowedTypes = /jpeg|jpg|png|webp/;
//   const ext = path.extname(file.originalname).toLowerCase();
//   if (allowedTypes.test(ext)) cb(null, true);
//   else cb(new Error("Only image files (jpg, jpeg, png, webp) allowed"));
// };

// // Multer instance
// const uploadUpdate = multer({ storage, fileFilter });

// module.exports = uploadUpdate;


// const multer = require("multer");
// const path = require("path");

// // Storage setup
// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, "uploads/"); // uploads folder must exist
//   },
//   filename: function (req, file, cb) {
//     const uniqueName =
//       Date.now() + "-" + Math.round(Math.random() * 1e9) + path.extname(file.originalname);
//     cb(null, uniqueName);
//   },
// });

// // File type filter
// const fileFilter = (req, file, cb) => {
//   const allowedTypes = /jpeg|jpg|png|webp/;
//   const ext = path.extname(file.originalname).toLowerCase();
//   if (allowedTypes.test(ext)) cb(null, true);
//   else cb(new Error("Only image files (jpg, jpeg, png, webp) allowed"));
// };

// // Multer instance
// const uploadUpdate = multer({ storage, fileFilter });

// module.exports = uploadUpdate;
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// ensure uploads dir exists
const uploadDir = path.join(__dirname, "../uploads");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

// storage setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const uniqueName = `${req.body.sellerid || "unknown"}_${req.body.propertyid || "prop"}_${Date.now()}${path.extname(file.originalname)}`;
    cb(null, uniqueName);
  },
});

// file filter
const fileFilter = (req, file, cb) => {
  const allowed = /jpeg|jpg|png|webp/;
  const ext = path.extname(file.originalname).toLowerCase();
  if (allowed.test(ext)) cb(null, true);
  else cb(new Error("Only image files (jpg, jpeg, png, webp) allowed"));
};

// ✅ Define multer instance
const uploadUpdate = multer({ storage, fileFilter });

// ✅ Export only after definition
module.exports = uploadUpdate;
