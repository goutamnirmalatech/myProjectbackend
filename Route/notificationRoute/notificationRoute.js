// const express = require('express');
// const notificationRoute = express.Router();
// const{postnotification,getnotification,patchnotfication} = require('../../Controller/notificationController/notificationController');

// notificationRoute.post('/addnotifications',postnotification);
// notificationRoute.get("/getnotifucations/:user_type/:userid",getnotification);
// notificationRoute.patch('/read/:id',patchnotfication);


// module.exports = notificationRoute;

const express = require("express");
const notificationRoute = express.Router();

// ✅ Correct import with proper exported names
const {
  postNotification,
  getNotifications,
  markNotificationRead,
  getUnreadCount,
} = require("../../Controller/notificationController/notificationController");

// ✅ Add new notification
notificationRoute.post("/add", postNotification);

// ✅ Get notifications by user type and userid
notificationRoute.get("/:user_type/:userid", getNotifications);

// ✅ Mark notification as read
notificationRoute.patch("/read/:id", markNotificationRead);

notificationRoute.get('/notifications/unread/:user_type/:userid', getUnreadCount);


module.exports = notificationRoute;
