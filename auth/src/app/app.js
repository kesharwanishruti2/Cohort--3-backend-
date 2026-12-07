import express from "express"
import jwt from"jsonwebtoken" 
const app = express()
app.use(express.json())

app.get("/",(req,res)=>{
    res.status(200).json({
        message:"Welcome to the authentication Api"
    })
})

app.post("/register",(req,res)=>{
    const {email,name,password} = req.body;
    //data base connect karana hai
    const token = jwt.sign({
        email,name
    },
    "5357699b99f34c19f834927d4f6d39cfcd34cd8fe9290493ae4ba569f9392eb9f10f9d9e"
   
)
 res.status(201).json({
        message:"user created successfully",
        data:{
user:{
    email,name
},token
        }
    })
})
export default app