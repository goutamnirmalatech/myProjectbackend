
// const multer = require('multer');
// const path = require('path');

// const storage = multer.diskStorage({
//   destination: (req, file, cb) => cb(null, 'uploads'),
//   filename: (req, file, cb) => {
//     const sellerid = req.body.sellerid || 'seller';
//     const propertyid = req.body.propertyid || 'property';
//     const ext = path.extname(file.originalname);

//     if (!req.fileIndex) req.fileIndex = 1;
//     const filename = `${sellerid}_${propertyid}_photo${req.fileIndex}${ext}`;
//     req.fileIndex += 1;

//     cb(null, filename);
//   }
// });

// module.exports = multer({ storage });
// upload.js
// const multer = require("multer");
// const path = require("path");

// const storage = multer.diskStorage({
//   destination: (req, file, cb) => cb(null, "uploads"),
//   filename: (req, file, cb) => {
//     const sellerid = req.body.sellerid || "seller";
//     const propertyid = req.body.propertyid || "property";
//     const ext = path.extname(file.originalname);
//     const index = req.filesIndex ? req.filesIndex++ : (req.filesIndex = 1);
//     cb(null, `${sellerid}_${propertyid}_photo${index}${ext}`);
//   },
// });

// module.exports = multer({ storage }); // ⚠️ don't call .array here
const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads"),
  filename: (req, file, cb) => {
    const sellerid = req.body.sellerid || "seller";
    const propertyid = req.body.propertyid || "property";
    const ext = path.extname(file.originalname);
    cb(null, `${sellerid}_${propertyid}_${Date.now()}${ext}`);
  },
});

const upload = multer({ storage });

module.exports = upload;


