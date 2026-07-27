const express = require('express');
const cors = require('cors');
const mailrouter=require('./routes/mailroute');

const app = express();
const port = 5000;

app.use(cors());

app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use("/mail",mailrouter);

app.get("/",(req,res)=>{
    res.send(`<h3>Sending mailer</h3>`)
});

app.listen(port,()=>{
    console.log(`Port is running on ${port}`);
});