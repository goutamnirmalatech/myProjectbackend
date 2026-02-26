// const express = require ('express');
// const app = express();
// const port = 7000;
// const connection = require('./dbconnect');
// const multer = require('multer');
// app.use(express.json());

// const config = multer.diskStorage({
//     destination: function(req,file,cb){
//         cb(null, './Image')
//     },
//     filename: function(res,file,cb){
//         cb(null, `image-${Date.now()}.${file.originalname}`)
//     }
// })

// const upload = multer({
//     storage: config
// })



// app.post('/photos/upload',upload.array('image',12) ,(req,res) => {
//     const filename = req.files.filename;
//     const data = {
//         image: filename
//     }
//     const query = `INSERT INTO multerimage SET ?`
//     connection.query(query,data, (err, result) => {
//         if(err){
//             return res.send({Error: err.sqlMessage})
//         }
//         return res.send({Status: 200, Response: result.Response})
//     })
// })



// app.listen(port, () => {
//     console.log(`server is running on port ${port}`)
// })




// const express = require('express');
// const app = express();
// const port = 7000;
// const connection = require('./dbconnect');
// const multer = require('multer');

// app.use(express.json());

// const config = multer.diskStorage({
//     destination: function (req, file, cb) {
//         cb(null, './Image');
//     },
//     filename: function (req, file, cb) {
//         const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
//         const ext = file.originalname.split('.').pop();
//         cb(null, `image-${uniqueSuffix}.${ext}`);
//     }
// });

// const upload = multer({ storage: config });

// app.post('/photos/upload', upload.array('image', 12), (req, res) => {
//     const filenames = req.files.map(file => file.filename);  // Array of filenames

//     const data = {
//         image: filenames.join(',')  // Store as comma-separated string
//     };

//     const query = `INSERT INTO multerimage SET ?`;

//     connection.query(query, data, (err, result) => {
//         if (err) {
//             return res.send({ Error: err.sqlMessage });
//         }
//         return res.send({ Status: 200, Response: result });
//     });
// });

// app.listen(port, () => {
//     console.log(`Server is running on port ${port}`);
// });

// const multer = require('multer');
// const path = require('path');

// const storage = multer.diskStorage({
//     destination: (req, file, cb) => {
//         cb(null, ('./uploads'));
//     },
//     filename: (req, file, cb) => {
//         const ext = path.extname(file.originalname); // e.g., '.jpg'
//         const uniqueName = Date.now().toString(36) + Math.random().toString(36).substring(2, 6) + ext;
//         cb(null, uniqueName); // e.g., 'userid_username_profile.jpg'
//     }
// });

// const uploadProfile = multer({
//     storage,
//     limits: { fileSize: 8 * 1024 * 1024 } // 8MB
    
// });

// module.exports = uploadProfile;



// ===============================================================
// const multer = require('multer');
// const path = require('path');

// const storage = multer.diskStorage({
//     destination: (req, file, cb) => {
//         cb(null, './uploads'); // Make sure this folder exists
//     },
//     filename: (req, file, cb) => {
//         const ext = path.extname(file.originalname);
//         const uniqueName = Date.now().toString(36) + '-' + Math.random().toString(36).substr(2, 5) + ext;
//         cb(null, uniqueName);
        // if(file.filename === "userid_userName_profile.jpg") {
        //     return cb(null, `${userid}_${username}_profile${ext}`);
        // }
        // if(file.filename === "userid_userName_Qualification.jpg") {
        //     return cb(null, `${userid}_${username}_docx${ext}`);
        // }
        // if(file.filename === "userid_userName_pan.jpg") {
        //     return cb(null, `${userid}_${username}_pan${ext}`);
        // }
        //  if(file.filename === "userid_userName_aadhar.jpg") {
        //     return cb(null, `${userid}_${username}_aadhar${ext}`);
        // }
        
        // cb(null,Date.now() + "_" + file.originalname)
        
//     }
// });

// const uploadProfile = multer({
//     storage,
//     limits: { fileSize: 8 * 1024 * 1024 } // 8MB
// });

// module.exports = uploadProfile;

const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
  destination: "Uploads/",   // Ensure this folder exists

  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const userid = req.body.userid || "user";
    const name = req.body.name || "guest" ;

    let suffix = "file";  // Default suffix

    if (file.fieldname === "profile_photo") suffix = "profile";
    else if (file.fieldname === "qualification_photo") suffix = "qualification";
    
    else if (file.fieldname === "aadhar_photo") suffix = "aadhar";

    const customFileName = `${userid}_${name}_${suffix}${ext}`;
    cb(null, customFileName);  // Example: 123_nirmala_profile.jpg
  },
});

const fileFilter = (req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();

  if (
    file.fieldname === "profile_photo" ||
    
    file.fieldname === "aadhar_photo"
  ) {
    const allowed = [".jpg", ".jpeg", ".png"];
    if (!allowed.includes(ext)) {
      return cb(
        new Error("Only JPG or PNG allowed for Profile, and Aadhar photos"),
        false
      );
    }
  }

  if (file.fieldname === "qualification_photo") {
    const allowed = [".pdf", ".docx"];
    if (!allowed.includes(ext)) {
      return cb(new Error("Only PDF or DOCX allowed for qualification"), false);
    }
  }

  cb(null, true);
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 8 * 1024 * 1024 }, // Max file size 8MB
});

module.exports = upload;
