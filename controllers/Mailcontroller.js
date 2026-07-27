const express = require('express');
const nodemailer=require('nodemailer');
const dotenv=require('dotenv');

dotenv.config();

const Mailcontroller=async(req,res)=>{
    const { to, subject, message } = req.body;
    try{
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth:{
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            }
        });

        const mailOptions = {
            from: process.env.EMAIL_USER,
            to,
            subject,
            text: message,
        };

        const info = await transporter.sendMail(mailOptions);
        console.log("Email sent:", info.response);

        res.status(200).json({ success:true, message: "Email sent successfully!"});
    } catch (error) {
        console.error("Error sending email:", error);
        res.status(200).json({success: false, message: "Failed to send email" });
    }
}

module.exports=Mailcontroller;