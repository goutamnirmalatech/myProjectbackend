// const connection = require('../../Model/dbconnect');
// const multer = require('multer');
// const path = require('path');
// const storage = multer.diskStorage({
//     destination: function(req, file, cb) {
//         cb(null, 'uploads/'); // folder jahan photos save honge
//     },
//     filename: function(req, file, cb) {
//         const uniqueName = Date.now() + path.extname(file.originalname);
//         cb(null, uniqueName);
//     }
// });

// // yaha upload define karo
// const upload = multer({ storage: storage }).single('photo');
// module.exports = upload;

// const multer = require('multer');
// const path = require('path');

// const storage = multer.diskStorage({
//     destination: function(req, file, cb) {
//         cb(null, 'uploads/'); // folder jahan photos save honge
//     },
//     filename: function(req, file, cb) {
//         const uniqueName = Date.now() + path.extname(file.originalname);
//         cb(null, uniqueName);
//     }
// });

// // ✅ sirf multer instance export karo
// const upload = multer({ storage: storage });

// module.exports = upload;

// const multer = require('multer');
// const path = require('path');

// const storage = multer.diskStorage({
//     destination: function(req, file, cb) {
//         cb(null, 'uploads/');
//     },
//     filename: function(req, file, cb) {
//         // req.body.userid ka use karenge
//         const userid = req.body.userid || 'user'; // agar userid na ho toh 'user' default
//         const timestamp = Date.now();
//         const originalName = path.parse(file.originalname).name; // extension ke bina
//         const ext = path.extname(file.originalname);

//         // sequential number add karne ke liye
//         if (!req.fileIndex) req.fileIndex = 1;
//         const filename = `${userid}_${originalName}_photo${req.fileIndex}${ext}`;
//         req.fileIndex += 1;

//         cb(null, filename);
//     }
// });

// const upload = multer({ storage: storage });
// module.exports = upload;

// const multer = require('multer');
// const path = require('path');

// const storage = multer.diskStorage({
//   destination: (req, file, cb) => cb(null, 'uploads'),
//   filename: (req, file, cb) => {
//     const sellerid = req.body.sellerid || 'seller';
//     const ext = path.extname(file.originalname);

//     // Sequential number add karne ke liye
//     if (!req.fileIndex) req.fileIndex = 1;
//     const filename = `${sellerid}_photo${req.fileIndex}${ext}`;
//     req.fileIndex += 1;

//     cb(null, filename);
//   }
// });

// module.exports = multer({ storage });
// multer/sellerMulter.js
const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const sellerid = req.body.sellerid || 'seller';
    const ext = path.extname(file.originalname);
    const originalName = path.parse(file.originalname).name; // extension के बिना
    const filename = `${sellerid}_${originalName}${ext}`;

    cb(null, filename);
  }
});

const upload = multer({ storage });
module.exports = upload;
