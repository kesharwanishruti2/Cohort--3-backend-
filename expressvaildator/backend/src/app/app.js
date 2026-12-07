import express from "express"
import router from "../router/user.router.js"
let app = express()
app.use(express.json())

app.use("/api/auth",router)



export default app