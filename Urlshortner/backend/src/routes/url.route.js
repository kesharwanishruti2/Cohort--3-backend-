import express from "express"
import generateCode from "../utils/generatecode.js"
import urlModel from "../model/url.model.js"


const router = express.Router();
router.post("/",async function (req,res){
    const {url} = req.body
    if(!url){
        return res.status(400).json({
            error:"please enter a URL"
        })
    }
    if((url.startsWith("http://")== false)&& (url.startsWith("https://")==false)){
        return res.status(400).json({error:"please Enter a valid url starting with http:// or https:"})
    }
    if(url.length>2048){
        return res.status(400).json({error:"URL is too Long"})
    }
    const code = generateCode()
    const newUrl = await urlModel.create({
        originalUrl:url,
        shortCode:code,
    })
    
   return res.status(201).json({
    message: "URL shortened successfully",
    data: {
        originalUrl: newUrl.originalUrl,
        shortCode: newUrl.shortCode,
    }
})

})
router.get("/",async(req,res)=>{
const urls = await urlModel.find()
return res.status(200).json({
    message:"URLS fetched successfully ",
    data:{
        urls
    }
})
})

export default router
