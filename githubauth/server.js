
import "dotenv/config"
import app from "./src/app/app.js"
import connectDB from "./src/config/db.js"
await connectDB()
app.listen(3000,()=>{
    console.log("serving is running on port 3000")
})