import app from "./app/app.js"
import { connectDB } from "../src/config/db.js"
connectDB()
app.listen(3000,(req,res)=>{
    console.log("server is running on port 3000")
})