const verifyAdmin = (req, res, next) => {
    if (!req.user || !req.user.role) {
        return res.status(403).json({ Error: "Access denied: Admins only" });
    }

    // Role ko array me convert karo agar string ho
    const roles = Array.isArray(req.user.role) ? req.user.role : [req.user.role];

    // Case insensitive check
    const isAdmin = roles.some(r => r.toLowerCase() === "admin");

    if (!isAdmin) {
        return res.status(403).json({ Error: "Access denied: Admins only" });
    }

    next();
};

module.exports = verifyAdmin;

// const verifyHr = (req, res, next) => {
//     if (!req.user || !req.user.role) {
//         return res.status(403).json({ Error: "Access denied: HR only" });
//     }

//     // Role ko array me convert karo agar string ho
//     const roles = Array.isArray(req.user.role) ? req.user.role : [req.user.role];

//     // Case insensitive check for HR
//     const isHr = roles.some(r => r.toLowerCase() === "hr");

//     if (!isHr) {
//         return res.status(403).json({ Error: "Access denied: HR only" });
//     }

//     next(); // ✅ Move to next middleware or route
// };







