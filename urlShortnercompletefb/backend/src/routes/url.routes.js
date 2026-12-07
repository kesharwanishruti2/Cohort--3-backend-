import urlModel from "../model/url.model.js"
import express from "express"
import generatecode from "../utils/generateCode.js"

const router = express.Router()
router.post("/",async function (req,res){
    const {url} = req.body
    if(!url){
        return res.status(400).json({
            error:"please Enter a valid URL"
        })
    }

    if((url.startsWith("http://") == false) && (url.startsWith("https://") == false)){
        return res.status(400).json({
            error:"Please enter a valid URL starting with http:// or https://"
        })
    }  
    if(url.length>2048){
        return res.status(400).json({
            error:"	URL is too long"
        })
    } 
    const code = generatecode()
    const newUrl = await urlModel.create({
        originalUrl:url,
        shortCode:code
    })

    res.status(201).json({
        message:"URL Shortend successfully",
        data:{
            originalUrl:newUrl.originalUrl,
            shortCode:newUrl.shortCode,
        }

    })

})

router.get("/",async(req,res)=>{
const urls = await urlModel.find()
return res.status(200).json({
    message:"URLs fetched successfully",
    data:{
        urls
    }
})
})
router.delete("/:id",async function(req,res){
    const {id} = req.params
    const url = await urlModel.findById(id)
    if(!url){
        return res.status(400).json({
            message:"Url not found "
        })
    }
    await urlModel.findByIdAndDelete(id)
    return res.status(200).json({
        message:"url deleted successfully"
    })
})
export default router