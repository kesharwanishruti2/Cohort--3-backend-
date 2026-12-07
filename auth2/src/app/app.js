import express from "express"
import jwt from "jsonwebtoken";

import dotenv from "dotenv"
dotenv.config(  )
import Usermodel from "../model/user.model.js";
import { authenticate } from "../middlewar/auth.middlewar.js";
import bcrypt from "bcryptjs"
const app = express();
app.use(express.json())
app.get("/api",(req,res)=>{
    res.status(200).json({
        message:"Welcome to authentication api"
    })
});
app.post("/api/register",async (req,res)=>{
    
    const {name,email,password} = req.body
    const user  = await Usermodel.create({
    name,
    email ,
    password:await bcrypt.hash(password,10)
 
    })
    //data base 
    const token = jwt.sign({
        id:user._id
    },
    process.env. JWT_SCERET
)
res.status(201).json({
    message:"user created succesfully",
    data:{
        users:{
        name,
        email,
        password,
       
        id:user._id
        },
     
        token
    }
})
})
app.get("/api/me",authenticate,async (req,res)=>{
   console.log(req.user)
   res.status(201).json({
    data:{
        user:req.user
    }
   })
})
app.post("/api/login", async(req,res)=>{
    const {email,password} = req.body
    const user = await Usermodel.findOne({
        email,
    })
    if (!user) {
    return res.status(400).json({
        message: "Invalid Email or password"
    })
}
    const isValidPassword = await bcrypt.compare(password,user.password)
    if(!isValidPassword){
        return res.status(400).json({
            message:"Invalid Email or password"
        })
    }
    const token = jwt.sign({
    id:user._id
},
process.env.JWT_SCERET
)
res.status(200).json({
    message:"user loggedIn Successfully",
    data:{
        user:{
          email:user.email,
          name:user.name
        }
    },
    token
})
})


export default app;