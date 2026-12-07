 import userModel from "../models/user.model.js";
 import bcrypt from "bcryptjs"
 import { generateToken,verifyAccessToken, verifyRefreshToken } from "../utils/auth.utils.js";
 import express from "express"

 const router = express.Router()
 router.post("/register",async(req,res)=>{
    const {email,password,name}=req.body
   const  isUSerExit = await userModel.findOne({email})
  if(isUSerExit){
    return res.status(400).json({
        message:"user already exists",
        error:{
            path:"email",
            message:"User already exist"
        }

    })
  }
  const user = await userModel.create({
    name,
    email,
    passwordHash:await bcrypt.hash(password,12)
  })
  console.log(user)
  const {accessToken,refreshToken } = generateToken({userId:user ._id})
  user.refreshToken = refreshToken
  await user.save()
  res.cookie("refreshToken",refreshToken,{
    httpOnly:true
  })
  res.status(201).json({
    message:"user register Successfully",
    data:{
        user:{
       name:user.name,
       email:user.email
        }
    },accessToken
  })
})
router.get("/me", async (req, res) => {

    const accessToken =
        req.headers.authorization?.split(" ")[1];

    if (!accessToken) {
        return res.status(401).json({
            message: "Unauthorized, access token not found"
        });
    }

    try {
        const decoded = verifyAccessToken(accessToken);
console.log("decoded:", decoded);
        const user = await userModel.findById(decoded.id);
  console.log(user)
        res.status(200).json({
            message: "user fetched successfully",
            data: {
                user: {
                    name: user.name,
                    email: user.email
                }
            }
        });

    } catch (err) {
            console.log("ERROR:", err.message);
        return res.status(401).json({
            message: "Unauthorized, Invalid or expired access token"
        });
    }
});
router.post("/refresh", async (req, res) => {

    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
        return res.status(401).json({
            message: "Unauthorized, refresh token not found"
        });
    }

    try {
            console.log("TRY START");

        const decoded = verifyRefreshToken(refreshToken);

  console.log("DECODED:", decoded);
        // const user = await userModel.findById(decoded.id);
        const userId = decoded.id ?? decoded.userId;
        const user = await userModel.findById(userId);
  console.log("USER:", user);
  console.log("USER:", user);
        if (!user) {
            return res.status(401).json({
                message: "Unauthorized, user not found"
            });
        }  if (!user) {
            return res.status(401).json({
                message: "Unauthorized, user not found"
            });
        }

        if (refreshToken !== user.refreshToken) {
            user.refreshToken = null;
            await user.save();

            return res.status(401).json({
                message: "Unauthorized, refresh token mismatch"
            });
        }

        const { accessToken, refreshToken: newRefreshToken } =
            generateToken({ userId: decoded.id });

        res.cookie("refreshToken", newRefreshToken, {
            httpOnly: true
        });

        user.refreshToken = newRefreshToken;
        await user.save();

        res.status(200).json({
            message: "Tokens refreshed successfully",
            accessToken
        });

    } catch (error) {
        return res.status(401).json({
            message: "Unauthorized, Invalid or expired refresh token"
        });
    }
});

 export default router