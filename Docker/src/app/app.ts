import express from "express"
import morgan from "morgan"

//morgan is a logger
const app = express();
app.use(morgan("dev"));

app.get("/",(req,res)=>{
 res.status(200).json({
    message:"Hello world!"
 });
})

export default app