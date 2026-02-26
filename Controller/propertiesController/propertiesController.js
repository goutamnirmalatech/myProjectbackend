const connection = require('../../Model/dbconnect');
const { param } = require('../../Route/propertiesRoute/propertiesRoute');

const getProperty = (req, res) => {
    let sql = 'SELECT * FROM properties';
    connection.query(sql, function (error, result) {
        if (error) {
            console.log('Error:', error.sqlMessage);
            res.status(500).json({ success: false, message: error.sqlMessage });
        } else {
            if (result.length > 0) {
                res.json({ success: true, sellers: result });
            } else {
                res.json({ success: false, sellers: [] });
            }
        }
    });
}





const deleteProperty = (req, res) => {
    const { propertyid } = req.params;

    // 1️⃣ Delete child rows first
    connection.query("DELETE FROM seller_property_img WHERE propertyid = ?", [propertyid], (err, result) => {
        if (err) return res.status(500).send({ error: "Error deleting property images" });

        // 2️⃣ Delete parent row
        connection.query("DELETE FROM properties WHERE propertyid = ?", [propertyid], (err2, result2) => {
            if (err2) return res.status(500).send({ error: "Error deleting property" });

            res.send({ message: "Property deleted successfully" });
        });
    });
};



const getPropertyPhotos = (req, res) => {
    const propertyid = req.params.propertyid;
    const sql = "SELECT photo FROM seller_property_img WHERE propertyid = ?";
    connection.query(sql, [propertyid], (err, results) => {
        if (err) return res.status(500).json({ error: err });
        res.json(results); // [{photo: 's1_p1_photo1.jpg'}, {photo: 's1_p1_photo2.jpg'}, ...]
    });
};



// GET /getpropertiesbyseller/:sellerid
// const getPropertiesBySeller = (req, res) => {
//     const sellerid = req.params.sellerid; // URL se sellerid le rahe hain
//     const sql = "SELECT * FROM properties WHERE sellerid = ?";

//     connection.query(sql, [sellerid], (err, results) => {
//         if (err) return res.status(500).json({ error: err });

//         if (results.length === 0) {
//             return res.status(404).json({ message: "No properties found for this seller" });
//         }

//         res.json(results); // array of properties
//     });
// };

// routes/propertyRoutes.js



// const getPropertiesBySeller = (req, res) => {
//   const sellerid = req.params.sellerid;

//   // Step 1: Get all properties of seller
//   const propertyQuery = "SELECT * FROM properties WHERE sellerid = ?";

//   connection.query(propertyQuery, [sellerid], (err, properties) => {
//     if (err) return res.status(500).json({ error: err });
//     if (properties.length === 0) {
//       return res.status(404).json({ message: "No properties found for this seller" });
//     }

//     // Step 2: Get all images of those properties
//     const propertyIds = properties.map(p => p.propertyid);
//     const imageQuery = "SELECT * FROM propertyimages WHERE propertyid IN (?)";

//     connection.query(imageQuery, [propertyIds], (err, images) => {
//       if (err) return res.status(500).json({ error: err });

//       // Step 3: Merge images into their respective property
//       const finalData = properties.map((property) => ({
//         ...property,
//         images: images.filter(img => img.propertyid === property.propertyid)
//       }));

//       res.json(finalData);
//     });
//   });
// };

// const getPropertiesBySeller = (req, res) => {
//   const sellerid = req.params.sellerid;
//   console.log("📩 Seller ID received:", sellerid);

//   if (!sellerid) {
//     return res.status(400).json({ error: "Seller ID is required" });
//   }

//   // Step 1: Get all properties of seller
//   const propertyQuery = "SELECT * FROM properties WHERE sellerid = ?";

//   connection.query(propertyQuery, [sellerid], (err, properties) => {
//     if (err) return res.status(500).json({ error: err });
//     if (properties.length === 0) {
//       return res.status(404).json({ message: "No properties found for this seller" });
//     }

//     // Step 2: Get all images of those properties
//     const propertyIds = properties.map((p) => p.propertyid);

//     if (!propertyIds.length) {
//       return res.status(404).json({ message: "No property IDs found" });
//     }

//     const imageQuery = `SELECT * FROM propertyimages WHERE propertyid IN (${propertyIds.map(() => '?').join(',')})`;

//     connection.query(imageQuery, propertyIds, (err, images) => {
//       if (err) return res.status(500).json({ error: err });

//       // Step 3: Merge images into their respective property
//       const finalData = properties.map((property) => ({
//         ...property,
//         images: images.filter((img) => img.propertyid === property.propertyid),
//       }));

//       res.json(finalData);
//     });
//   });
// };


const getPropertiesBySeller = (req, res) => {
  const sellerid = req.params.sellerid;
  // console.log("📩 Seller ID received:", sellerid);

  if (!sellerid) {
    return res.status(400).json({ error: "Seller ID is required" });
  }

  // 🧱 Step 1: Fetch all properties by sellerid
  const propertyQuery = "SELECT * FROM properties WHERE sellerid = ?";
  connection.query(propertyQuery, [sellerid], (err, properties) => {
    if (err) {
      // console.error("❌ DB Error fetching properties:", err);
      return res.status(500).json({ error: "Database error fetching properties" });
    }

    if (!properties || properties.length === 0) {
      // console.warn("⚠️ No properties found for seller:", sellerid);
      return res.status(404).json({ message: "No properties found for this seller" });
    }

    const propertyIds = properties.map((p) => p.propertyid);
    // console.log("🧩 Property IDs found:", propertyIds);

    if (!propertyIds.length) {
      return res.status(404).json({ message: "No property IDs found for this seller" });
    }

    // 🧱 Step 2: Build safe dynamic query for all property IDs
    const placeholders = propertyIds.map(() => "?").join(",");
    const imageQuery = `SELECT * FROM seller_property_img WHERE propertyid IN (${placeholders})`;


    // console.log("🧠 Final imageQuery:", imageQuery);

    // 🔥 Step 3: Fetch all images
   connection.query(imageQuery, propertyIds, (err, images) => {
  if (err) {
    // console.error("❌ DB Error fetching images:", err.sqlMessage);
    // console.log("🔍 Query:", imageQuery);
    // console.log("🧩 Params:", propertyIds);
    return res.status(500).json({ error: err.sqlMessage });
  }


      // console.log("🖼️ Total images fetched:", images.length);

      // 🧱 Step 4: Merge images with respective properties
      const finalData = properties.map((property) => ({
        ...property,
        images: images.filter((img) => img.propertyid === property.propertyid),
      }));

      console.log("✅ Returning data for seller:", sellerid);
      res.status(200).json(finalData);
    });
  });
};






const addProperty = (req, res) => {
    const { propertyid, sellerid, type, category, state, city, location, nearby, description, status,price } = req.body;

    if (!req.files || req.files.length === 0) {
        return res.status(400).json({ message: "No files uploaded or key name mismatch" });
    }

    const propertyPhoto = req.files[0].filename; // first photo

    // Insert into properties table
    const sqlProp = `INSERT INTO properties 
        (propertyid, sellerid, type, category, state, city, location, nearby, description, photo, status,price)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?,?)`;

    connection.query(sqlProp, [
        propertyid,
        sellerid,
        type,
        category,
        state,
        city,
        location,
        nearby,
        description,
        propertyPhoto,       // ✅ yaha propertyPhoto use kare
        status || "available" , // ✅ default status fix
        price
    ], (err, result) => {
        if (err) return res.status(500).json({ message: "Database error", error: err });

        // ✅ Fix: safe descriptions
        const descriptions = Array.isArray(req.body.descriptions) ? req.body.descriptions : [];
        
        const photoData = req.files.map((file, index) => [
            sellerid,
            propertyid,
            file.filename,
            descriptions[index] || null  // ✅ ab crash nahi hoga
        ]);

        const sqlPhoto = `INSERT INTO seller_property_img (sellerid, propertyid, photo, imagedescription) VALUES ?`;

        connection.query(sqlPhoto, [photoData], (err2, result2) => {
            if (err2) return res.status(500).json({ message: "Photo insert error", error: err2 });

            res.json({ message: "Property and photos added successfully" });
        });
    });
};


// const addProperty = (req, res) => {
//   const { propertyid, sellerid, type, category, state, city, location, nearby, description, status } = req.body;

//   if (!req.files || req.files.length === 0) {
//     return res.status(400).json({ message: "No files uploaded or key name mismatch" });
//   }

//   // Pehli photo as main property photo
//   const mainPhoto = req.files[0].filename;

//   // Insert into properties table
//   const sqlProp = `
//     INSERT INTO properties 
//     (propertyid, sellerid, type, category, state, city, location, nearby, description, photo, status)
//     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
//   `;

//   connection.query(sqlProp, [
//     propertyid,
//     sellerid,
//     type,
//     category,
//     state,
//     city,
//     location,
//     nearby,
//     description,
//     mainPhoto,
//     status || "inactive"
//   ], (err, result) => {
//     if (err) return res.status(500).json({ message: "Database error", error: err });

//     // Multiple photos insert into seller_property_img table
//     const photoData = req.files.map((file) => [
//       sellerid,
//       propertyid,
//       file.filename,
//       null // description optional, ab crash nahi hoga
//     ]);

//     const sqlPhoto = `
//       INSERT INTO seller_property_img (sellerid, propertyid, photo, imagedescription)
//       VALUES ?
//     `;

//     connection.query(sqlPhoto, [photoData], (err2) => {
//       if (err2) return res.status(500).json({ message: "Photo insert error", error: err2 });

//       res.json({ message: "Property and photos added successfully" });
//     });
//   });
// };




// const updateproperty = (req, res) => {
//   const propertyid = req.params.propertyid;
//   const {type, category, state, city, location, nearby, description, photo, status } = req.body;

//   const sql = `
//     UPDATE properties 
//     SET
//       sellerid =?,
//       type = ?, 
//       category = ?, 
//       state = ?, 
//       city = ?, 
//       location = ?, 
//       nearby = ?, 
//       description = ?, 
//       photo = ?
//     WHERE propertyid = ?`;

//  connection.query(sql, [sellerid, type, category, state, city, location, nearby, description, photo], (err, result) => {
//     if (err) {
//       console.error("Error updating property:", err);
//       return res.status(500).json({ message: "Database error" });
//     }
//     res.status(200).json({ message: "Property updated successfully", result });
//   });
// };


// const updateproperty = (req, res) => {
//   const propertyid = req.params.propertyid;
//   const {
//     sellerid,
//     type,
//     category,
//     state,
//     city,
//     location,
//     nearby,
//     description,
//     status,
//   } = req.body;

//   // Multer से file
//   const photoFile = req.file ? req.file.filename : null;

//   // अगर नई photo आई है तो पुरानी delete कर दो (optional)
//   if (photoFile) {
//     const getOldPhoto = `SELECT photo FROM properties WHERE propertyid = ?`;
//     connection.query(getOldPhoto, [propertyid], (err, result) => {
//       if (!err && result.length > 0 && result[0].photo) {
//         const oldPath = path.join(__dirname, "../uploads", result[0].photo);
//         if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
//       }
//     });
//   }

//   // SQL Query
//   const sql = `
//     UPDATE properties 
//     SET sellerid=?, type=?, category=?, state=?, city=?, location=?, nearby=?, description=?, status=?, photo=?
//     WHERE propertyid=?
//   `;

//   connection.query(
//     sql,
//     [
//       sellerid,
//       type,
//       category,
//       state,
//       city,
//       location,
//       nearby,
//       description,
//       status,
//       photoFile, // अगर null तो photo update नहीं होगी
//       propertyid,
//     ],
//     (err, result) => {
//       if (err) {
//         console.error("Error updating property:", err);
//         return res.status(500).json({ message: "Database error" });
//       }
//       res.status(200).json({ message: "Property updated successfully", result });
//     }
//   );
// };



// 🧩 Update Property Controller (Multiple Photos)
const updateproperty = (req, res) => {
  const propertyid = req.params.propertyid;
  const {
    sellerid,
    type,
    category,
    state,
    city,
    location,
    nearby,
    description,
    status,
    oldPhotos = "", // optional, default to empty string
    price = null,   // include price if you store it
  } = req.body;

  // req.files → array of uploaded files (works when using upload.array('photo'))
  const uploadedFiles = req.files ? req.files.map((f) => f.filename) : [];

  // If new files uploaded and oldPhotos provided, delete old files
  if (uploadedFiles.length > 0 && oldPhotos) {
    const oldFilesArray = oldPhotos.split(",").map(s => s.trim()).filter(Boolean);
    oldFilesArray.forEach((file) => {
      const oldPath = path.join(__dirname, "../uploads", file);
      fs.unlink(oldPath, (err) => {
        if (err) console.log(`Old photo not found / delete failed: ${file}`, err);
        else console.log(`Deleted old photo: ${file}`);
      });
    });
  }

  // Final photos string to store in DB (empty string if none)
  const finalPhotos = uploadedFiles.length > 0 ? uploadedFiles.join(",") : (oldPhotos || "");

  // Build SQL - include price if your table has it
  const sql = `
    UPDATE properties 
    SET sellerid=?, type=?, category=?, state=?, city=?, location=?, nearby=?, description=?, status=?, photo=?, price=?
    WHERE propertyid=?
  `;

  const params = [
    sellerid || "",
    type || "",
    category || "",
    state || "",
    city || "",
    location || "",
    nearby || "",
    description || "",
    status || "",
    finalPhotos,
    price,        // will be null if not provided
    propertyid,
  ];

  connection.query(sql, params, (err, result) => {
    if (err) {
      console.error("Error updating property:", err);
      return res.status(500).json({ message: "Database error", error: err.message });
    }
    // Optionally check result.affectedRows
    return res.status(200).json({ message: "Property updated successfully", result });
  });
};








/////// GET PROPERTIES BY CATEGORY //////
const getPropertiesByCategory = (req, res) => {
  const category = req.params.category; // frontend से जो भी भेजा जाएगा
  const sql = "SELECT * FROM properties WHERE category = ?";
  
  connection.query(sql, [category], (err, data) => {
    if (err) return res.status(500).json({ error: "Database error", details: err });
    return res.json(data);
  });
};

// GET /properties?search=delhi
// const getbyCity = (req, res) => {
//   const { search } = req.query;

//   let query = "SELECT * FROM properties WHERE 1=1";
//   let params = [];

//   if (search) {
//     query += " AND (LOWER(city) LIKE ? OR LOWER(name) LIKE ? OR LOWER(address) LIKE ?)";
//     const searchParam = `%${search.toLowerCase()}%`;
//     params.push(searchParam, searchParam, searchParam);
//   }

//   connection.query(query, params, (err, result) => {
//     if (err) {
//       console.error(err);
//       return res.status(500).send("Server Error");
//     }
//     res.json(result);
//   });
// };



const getbyCity = (req, res) => {
  const { city } = req.params;

  if (!city) return res.status(400).json({ message: "Please provide a city" });

  const query = "SELECT * FROM properties WHERE city = ?";
  const params = [city];

  connection.query(query, params, (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).send("Server Error");
    }
    res.json(result);
  });
};


// const getbyType =(req,res) =>{
//   const {type} = req.params;
//   const sql ="SELECT * FROM properties WHERE type = ?";
//   connection.query(sql,[type],function(err,result){
//     if(err){
//       console.log(err);
//     }
//     res.json(result);
//   });

// };



// const getbyCity = (req, res) => {
//   console.log("👉 API called: /getbycity");
//   const { city } = req.params;
//   console.log("🟢 Query param city:", city);

//   if (!city) return res.status(400).json({ message: "Please provide a city" });

//   const query = "SELECT * FROM properties WHERE city = ?";
//   console.log("🟡 SQL:", query);

//   connection.query(query, [city], (err, result) => {
//     if (err) {
//       console.error("🔴 Database error:", err);
//       return res.status(500).json({ message: "Server Error", error: err });
//     }

//     console.log("🟢 Query result:", result);
//     res.status(200).json(result);
//   });
// };





const getRecentProperties = (req, res) => {
    const limit = parseInt(req.query.limit) || 20;
    const offset = parseInt(req.query.offset) || 0;

    const sql = "SELECT * FROM properties ORDER BY created_at DESC LIMIT ? OFFSET ?";

    connection.query(sql, [limit, offset], (err, results) => {
        if (err) {
            console.log('Error:', err.sqlMessage);
            return res.status(500).json({ success: false, message: err.sqlMessage });
        }
        res.json({ success: true, sellers: results });
    });
};


module.exports = { addProperty, getPropertyPhotos, getProperty, deleteProperty,getPropertiesBySeller,updateproperty ,getbyCity,getPropertiesByCategory,getRecentProperties};
