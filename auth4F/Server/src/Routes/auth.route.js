import express from "express"
import userModel from "../models/user.model.js"
import bcrypt from "bcryptjs"
import { generateToken ,verifyAccessToken,verifyRefreshToken} from "../utils/auth.js";


const router = express.Router();


router.post("/register", async (req,res)=>{
    const {name,email,password}= req.body
   const  UserExit = await userModel.findOne({email})
   if(UserExit){
    return res.status(400).json({
        message:"USer already message",
        error:{
         path:"email",
         message:"User already exits"
        }
    })
   }
   let user = await userModel.create({
    name,
    email,
    passwordHash:await bcrypt.hash(password,12)
   })
   const {accessToken ,refreshToken} = generateToken({userId:user ._id})
user.refreshToken = refreshToken
await user.save()
res.cookie("refreshToken",refreshToken,{httpOnly:true})
res.status(201).json({
    message:"user Registerd Sucessfully",
    data:{
user:{
    name: user.name,
    email:user.email

},accessToken
    }
})
})
router.get("/me",async (req,res)=>{
const accessToken = req.headers.authorization?.split(" ")[1]
if(!accessToken){
    return res.status(401).json({
        message:"unauthorized access token not found"
    })
   
}
 try{
        const de = verifyAccessToken(accessToken)
        console.log("de")
        const user = await userModel.findById(de.id)
        console.log(user)
        res.status(200).json({
        message:"user fetched sucessfully",
        data:{
            user:{
                name:user.name,
                email:user.email
            }
        }
        })
    }
    catch(err){
        res.status(401).json({
            message:"unauthorized , or Invalid access access Token"
        })
    }
})
router.post("/refresh",async(req,res)=>{
    const refreshToken = req.cookies.refreshToken
    console.log(refreshToken)
    if(!refreshToken){
        return res.status(401).json({
            message:"unauthorized refresh token not found"
        })

    }
    try {
   let de = verifyRefreshToken(refreshToken)
   console.log(de)
     const userId = de.id ?? de.userId;
   let user = await userModel.findById(userId)
   console.log(user)
     if (!user) {
            return res.status(401).json({
                message: "Unauthorized, user not found"
            });
        }
   if(refreshToken!== user.refreshToken){
    user.refreshToken = null
    await user.save()

    return res.status(401).json({
        message:"unauthorized access token"
    })
    
   }
   const {accessToken,refresToken:newRefreshToken} = generateToken({userID:user.id})
    res.cookie("refreshToken",newRefreshToken,{httpOnly:true})
    user.refreshToken = newRefreshToken
    await user.save()
      res.status(200).json({
            message: "Tokens refreshed successfully",
            accessToken
        })
    }catch(err){
  return res.status(401).json({
            message: "Unauthorized, Invalid or expired refresh token",
        })
    }
})
export default router