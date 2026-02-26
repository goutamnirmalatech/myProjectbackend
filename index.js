// const connection = require('./Model/dbconnect');
// const express = require('express');
// const app = express();
// port = 5500;
// app.use(express.json());

// const cors = require('cors');
// app.use(cors())

// const roleRoute=require('./Route/roleRoute/roleRoute');
// app.use('/',roleRoute);

// const userRoute =require('./Route/userRoute/userRoute');
// app.use('/',userRoute)

// const roleassignRoute= require('./Route/roleassignRoute/roleassignRoute')
// app.use('/',roleassignRoute)

// const userprofileRoute=require('./Route/userprofileRoute/userprofileRoute')
// app.use('/',userprofileRoute)

// app.listen(port,()=>{
//     console.log(`server is running on port${port}`)
// })

// const connection = require('./Model/dbconnect');
// const express = require('express');
// const path = require("path");
// const cors = require('cors');
// const app = express();
// const port = 7000;
// // require("dotenv").config();
// // const cookieParser = require("cookie-parser")

// // app.use(
// //     cors({
// //         origin:"",
// //         credentials: true,
// //     })
// // );
// // app.use(express.json());


// // app.use("/uploads",express.static("uploads"))


// app.use(express.json());
// app.use(cors(["http://localhost:5173","http://localhost:5174"]));
// // app.use(cors({
// //     origin: 'http://localhost:5174',
// //     methods: ['GET','POST','PUT','PATCH','DELETE'],
// //     allowedHeaders: ['Content-Type','Authorization'],
// //     credentials: true
// // }));

// // app.options('*', cors());



// app.use('/uploads', express.static('uploads'));
// const roleRoute = require('./Route/roleRoute/roleRoute');
// app.use('/', roleRoute);

// const userRoute = require('./Route/userRoute/userRoute');
// app.use('/', userRoute);

// const roleassignRoute = require('./Route/roleassignRoute/roleassignRoute');
// app.use('/', roleassignRoute);

// const userprofileRoute = require('./Route/userprofileRoute/userprofileRoute');
// app.use('/', userprofileRoute);

// const sellerRoute = require('./Route/sellerRoute/sellerRoute');
// app.use('/', sellerRoute);

// const propertyRoute = require('./Route/propertiesRoute/propertiesRoute');
// // app.use('/uploads', express.static('uploads'));
// app.use("/uploads", express.static(path.join(__dirname, "uploads")));
// app.use('/', propertyRoute);


// const buyerRoute = require('./Route/buyerRoute/buyerRoute');
// app.use('/', buyerRoute);

// const inquiryRoute = require('./Route/inquiryRoutes/inquiryRoutes');
// app.use('/', inquiryRoute);


// const notificationRoute = require('./Route/notificationRoute/notificationRoute');
// app.use('/', notificationRoute);




// app.listen(port, () => {
//     console.log(`server is running on port ${port}`);
// });

const connection = require('./Model/dbconnect');
const express = require('express');
const path = require("path");
const cors = require('cors');

// ⭐ NEW: Create express app
const app = express();

// ⭐ NEW: Create HTTP server for socket.io
const http = require("http").createServer(app);

// ⭐ NEW: Attach socket.io
const io = require("socket.io")(http, {
    cors: {
        origin: ["http://localhost:5173", "http://localhost:5174"],
        methods: ["GET", "POST"],
        credentials: true
    }
});

// ⭐ NEW: Socket.io event handling
io.on("connection", (socket) => {
    console.log("Socket connected:", socket.id);

    socket.on("joinAdminRoom", () => {
        socket.join("adminRoom");
        console.log("Admin joined room");
    });

    socket.on("joinSellerRoom", () => {
        socket.join("sellerRoom");
        console.log("Seller joined room");
    });
});

// ⭐ Make io available everywhere (optional but useful)
app.set("socketio", io);


//------------------------------
// OLD EXPRESS CODE (AS IT IS)
//------------------------------

const port = 7000;

app.use(express.json());
app.use(cors(["http://localhost:5173","http://localhost:5174"]));

app.use('/uploads', express.static('uploads'));

const roleRoute = require('./Route/roleRoute/roleRoute');
app.use('/', roleRoute);

const userRoute = require('./Route/userRoute/userRoute');
app.use('/', userRoute);

const roleassignRoute = require('./Route/roleassignRoute/roleassignRoute');
app.use('/', roleassignRoute);

const userprofileRoute = require('./Route/userprofileRoute/userprofileRoute');
app.use('/', userprofileRoute);

const sellerRoute = require('./Route/sellerRoute/sellerRoute');
app.use('/', sellerRoute);

const propertyRoute = require('./Route/propertiesRoute/propertiesRoute');
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use('/', propertyRoute);

const buyerRoute = require('./Route/buyerRoute/buyerRoute');
app.use('/', buyerRoute);

const inquiryRoute = require('./Route/inquiryRoutes/inquiryRoutes');
app.use('/', inquiryRoute);

const notificationRoute = require('./Route/notificationRoute/notificationRoute');
app.use('/', notificationRoute);


// ⭐ CHANGE: app.listen ❌
// ⭐ USE: http.listen ✔ (for socket.io)

http.listen(port, () => {
    console.log(`Server + Socket.io running on port ${port}`);
});
