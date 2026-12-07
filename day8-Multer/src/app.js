let express = require("express")
const fileRoute = require("./routes/file.route")

let app = express();
app.get("/", (req,res)=>{
    res.send("backend running successfully"); 
})
app.use("/file",fileRoute);
app.use(express.json())
module.exports = app;