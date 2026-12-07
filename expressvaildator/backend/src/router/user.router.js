import express from "express"
import { register } from "../controller/user.controller.js"
import { registerValidation } from "../Vailidator/validator.js" 
const router = express.Router()
router.post("/register",
    registerValidation
    ,register)

export default router