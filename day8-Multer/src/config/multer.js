const  multer = require("multer")
//for disk storage for local
// const storage = multer.diskStorage({

//     destination:(req,file,cb)=>{
//         cb(null,"uploads/");
//     },
//     filename:(req,file,cb)=>{
//         console.log("in filename->",file);
//         cb(null,Date.now() + file.originalname);
//     }
// });
// for server 
const storage = multer.memoryStorage()
const uploads = multer({storage:storage})
module.exports = uploads;