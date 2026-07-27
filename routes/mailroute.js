const express = require('express');

const MC = require('../controllers/Mailcontroller');

const router = express.Router();

router.get('/',(req,res)=>{
    res.send("<h3>Mail router</h3>");
});

router.post("/sendmail",MC)
module.exports=router;