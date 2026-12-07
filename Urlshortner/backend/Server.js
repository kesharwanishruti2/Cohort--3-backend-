import app from "./src/app/app.js"
import connectDB from "./src/config/db.js"
await connectDB()
app.listen(3000,(req,res)=>{
    console.log("Server is Running on port 3000")
})