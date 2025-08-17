const express=require("express");
const router=express.Router();
const User=require("../models/User");
const dotnev=require("dotenv");
const bcrypt=require("bcryptjs");
const jwt = require('jsonwebtoken');

dotnev.config();


const auth=(req, res, next)=>{
     const token=req.header('x-auth-token');

     if(!token){
        return res.status(401).json({msg:"No token, authorization denied"});
     }

     try{
        const decoded=jwt.verify(token, process.env.JWT_SECRET);
        req.user=decoded.user;
        next();

     }
     catch(err){
        res.status(401).json({msg:"Token is not valid"});
     }
};

router.post('/register', async(req, res)=>{
    const {email, password}=req.body;

    try{
        let user=await User.findOne({email});
        if(user){
            return res.status(400).json({msg:"User already exists"});
        }

        user=new User({email, password});
        await user.save();
        res.status(201).json({msg:"User registered successfully"});
    }
    catch(err){
        console.error(err.message);
        res.status(500).send("Server Error");
    }
});

router.post("/login", async(req, res)=>{
    const {email, password}=req.body;

    if(!email|| !password){
        return res.status(400).json({msg:"Please enter all fields"});
    }

    try{
        const user=await User.findOne({email});

        if(!user){
            return res.status(400).json({msg:'Invalid credential'});
        }

        const isMatch=await bcrypt.compare(password, user.password);

        if(!isMatch){
            return res.status(400).json({msg:"Invalid credentials"});
        }

        const payload={
            user:{
                id:user.id
            }
        };

        const jwtSecret=process.env.JWT_SECRET;

        jwt.sign(
            payload,
            jwtSecret,
            {expiresIn:'1h'},
            (err, token)=>{
                if(err)throw err;
                res.json({token});
            }
        );

    }
    catch(err){
        console.error(err.message);
        res.status(500).send("Server error");
    }
});


router.get("/protected", auth, (req, res)=>{
    res.json({msg:"Welcome to the protected route!", userId:req.user.id});
});

module.exports=router;