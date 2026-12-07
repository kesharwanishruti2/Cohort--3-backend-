import app from "./app/app.js"
import connetToDB from "./config/db.js"
await connetToDB()

app.listen(3000,()=>{
    console.log("servre is running on port 3000")
})