import express from "express"
const router = express.Router()
import productModel from "../models/product.model.js"


/** 
* @methods POST
* @route /api/payments/:ProductId/order
* @description create an order for the specificed product with razorpay 
**/
router.post("/:productId/order",async (req,res)=>{
    const {productId} = req.params;
    const product= await productModel.findById(productId);
    if(!product){
        return res.status(404).json({
            message:"Product"
        })
    }
})

export default router;