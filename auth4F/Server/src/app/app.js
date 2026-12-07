import express from "express"
import router from "../Routes/auth.route.js"
import cookieParser from "cookie-parser";

let app = express()
app.use(express.json())
app.use(cookieParser());
app.use("/api/authw",router)
export default app