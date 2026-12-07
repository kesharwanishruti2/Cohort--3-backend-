const express = require("express");
const uploads = require("../config/multer");
const router = express.Router();

router.post("/",uploads.array("images"),(req,res)=>{
    try{
        let body = req.body;
        let file = req.file;
        console.log(body)
        console.log(file)
//jab multiple file hota hia tao huma aise use karana chaiye nahi taoa nahi 
    req.files.forEach((file) => {
        console.log(file.originalname);
        console.log(file.buffer);
    });
   res.status(200).json({
    message: "file received sucessfully",
    files : req.file
   });
    }
    catch(error){
return res.status(500).json({
    message:"Internal server error ",
})
    }
})

// for server


module.exports = router;