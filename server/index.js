const express = require('express')
const app=express()
const connectDB = require('./db/db.js');
const login =require('./routes/userroutes');
const errorMiddleware = require("./middleware/errorMiddleware");
require("dotenv").config();
connectDB();
app.use(express.json());

app.get('/',(req,res)=>{
    res.send("hi")
})
app.use('/api',login);
app.use(errorMiddleware);
const PORT = process.env.PORT ||5000;
app.listen(PORT,()=>{
    console.log(`server is running on http://localhost:${PORT}`)
})