import express, { json } from "express"
import { authenticate } from "../middlewar/auth.middlewar.js"
import { createProduct } from "../controllers/product.controller.js"
import multer from "multer"
import { createProductvalidator } from "../Validator/product.validator.js"

const upload = multer({storage:multer.memoryStorage(),
    limits:{
        files:5,
        filesize:1 * 1024 *1024
    }
})
const routerr = express.Router()


/**
 * @method POST
 * @route /api/products/
 * @description creates the product and save its data into the DB, images will be store on imagekit.
 * @access seller
 * req.body=>{title,description:price:{amount,currency},sizes:[{size,stock},{si–ze,stock}]}
 */
 routerr.post("/",
    //__________________________check the user is authenticated _________________________________
    authenticate,
    //__________________________check the role is seller or not 
    (req,res,next)=>{
    if(req.user.role!== "seller"){
        return res.status(403).json({
            message:"User is no authorized to create products"
        })
    }
    next()
 },
 upload.array("images"),(req,res)=>{
    req.body.price =  json.parse(req.body.price)
    req.body.size =  json.parse(req.body.size)  
 },createProductvalidator,createProduct)


export default routerr