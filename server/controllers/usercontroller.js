const Errorhandler = require("../utilities/errorhandler");
const asynchandler = require("../utilities/asynchandler");


const login=(req,res)=>{
    res.send("hello from login")
}
const register=asynchandler(async(req,res,next)=>{
    const {email,username,password}=req.body;
    if(!email || !username || !password){
        return next(new Errorhandler("All fields are required", 400));
        }
   
res.send("register completed");
})
module.exports={login,register};