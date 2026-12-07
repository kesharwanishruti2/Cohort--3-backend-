import express from "express"
import router from "../router/auth.router.js"
import cookieParser from "cookie-parser"
import routerr from "../router/product.route.js"
let app = express()
app.use(express.json())
app.use(cookieParser())

app.use("/api/auth",router)
app.use("/api/products",routerr)

export default app