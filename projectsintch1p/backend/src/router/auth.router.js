import express from "express"
import { registerValidator,loginValidator } from "../Validator/validator.js"
import {register,login,refresh,getMe} from "../controllers/user.controller.js"
import { authenticate } from "../middlewar/auth.middlewar.js"
const router = express.Router()

/**
 * @POST /api/auth/register
 * @param req Express req
 * @param req.body = { email,name,password }
 * @response res.status = 201 (if successful)
 */
router.post("/register",registerValidator,register)
router.post("/login",login,loginValidator)
router.post("/refresh",refresh)

//get  jo bhi user currently logged in hai usko identitfy kara ga 
// jis bhi  user ne request kari hai usko identitfy karo or usko database mai read karo or or us detail ko response mai send kar deo

router.get("/me",authenticate,getMe)

export default router