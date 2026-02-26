const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'goutamnirmala@gmail.com',
        pass: 'htak udbu rznx xiux'
    }
});

const mailOptions ={
    from: "goutamnirmala@gmail.com",
    to: Email,
    subject: "hello from admin",
    text: "user is added successfully",
    html: "<h1>hii</h1>"
}
transporter.sendMail(mailOptions, (error,info) =>{
    if (error){
        console.log("Error sending email", error);
    }
    else{
        console.log("Email sent" + info.response);
    }
})