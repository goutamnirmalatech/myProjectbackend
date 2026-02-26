const jwt = require("jsonwebtoken");

// const authenticateToken = (req, res, next) => {
//     const authHeader = req.headers['authorization'];
//     const token = authHeader && authHeader.split(' ')[1]; // "Bearer <token>"

//     if (!token) {
//         return res.status(401).json({ error: "Token missing. Access denied." });
//     }

//     jwt.verify(token, process.env.JWT_SECRET || "nirmala_secret_key", (err, user) => {
//         if (err) {
//             return res.status(403).json({ error: "Token invalid or expired." });
//         }
//         req.user = user; // attach user info
//         next(); // move to route
//     });
// };

// module.exports = authenticateToken;

// const jwt = require("jsonwebtoken");
// const secretkey = 'jwt-secret-key';

// const authenticateToken = (req, res, next) => {
//     try{
//         const token = req.headers.authorization.split('')[1];
//         // const token = req.cookies.token;
//         console.log(token);
//         const verify = jwt.verify(token, secretkey);
//         req.user = verify;
//         next();
//     }catch(error){
//         return res.status(400).json({error:error.message})
//     }
   
// };

// module.exports = authenticateToken;

const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'Token missing. Access denied.' });
    }

    jwt.verify(token, "nirmala", (err, user) => {
        if (err) {
            if (err.name === 'TokenExpiredError') {
                return res.status(403).json({ error: 'Token expired. Please login again.' });
            }
            return res.status(403).json({ error: 'Signature invalid.' });
        }

        req.user = user;
        next();
    });
};

module.exports = authenticateToken;