import express from "express"

const app = express()
app.use(express.json())
app.get("/",(req,res)=>{
    console.log("ok got it ")
    res.send("server is working")
})

export default app