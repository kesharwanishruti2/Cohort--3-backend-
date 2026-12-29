import express from "express" 
import morgan from "morgan"
const app = express()
app.use(morgan("dev"))

app.get("/",(req,res)=>{
    res.status(200).json({
        message:"Hello, World!"
    })
})

//ye humara container mai add nahi hoga

app.get("/api/health",(req,res)=>{
     res.status(200).json({
        status:"ok"
     })
})

// aka twist phele container bande karo or kill karo or then docker container stop Id aye ga  or phir dusre conatiner health vala aye jaye ga 

export default app
